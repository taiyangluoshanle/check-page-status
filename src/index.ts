import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { diagnoseProductPage } from "./diagnose.js";
import {
  getPayloadSize,
  summarizePageConfig,
} from "./page-summary.js";
import {
  fetchPageConfig,
  getUniqueShopifyProducts,
  toPageProductInfos,
} from "./purchase-page.js";
import {
  fetchShopifyProductsSafe,
  pickVariant,
  summarizeShopifyProduct,
} from "./shopify.js";
import { parsePageHandle } from "./url.js";
import { loadEnvFile } from "./env.js";

// MCP 进程启动时加载 .env（Cursor MCP env 配置优先级更高）
loadEnvFile();

const server = new McpServer(
  {
    name: "product-debugger",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const toolTextResult = (data: unknown) => ({
  content: [
    {
      type: "text" as const,
      text: JSON.stringify(data, null, 2),
    },
  ],
});

/**
 * Tool 1：获取页面配置
 * - summary（默认）：去掉 HTML / 图片等大字段，适合排查
 * - full：完整原始 JSON，体积可能 >100KB
 */
server.registerTool(
  "get_page_config",
  {
    description:
      "Get purchase page config. Default summary mode strips large HTML/media fields.",
    inputSchema: {
      url: z
        .string()
        .describe("Page handle or full product URL"),
      mode: z
        .enum(["summary", "full"])
        .optional()
        .describe("summary=精简排查视图(默认), full=完整原始配置"),
    },
  },
  async ({ url, mode = "summary" }) => {
    const handle = parsePageHandle(url);
    const raw = await fetchPageConfig(handle);

    if (mode === "full") {
      return toolTextResult({
        handle,
        mode,
        payloadBytes: getPayloadSize(raw),
        data: raw,
      });
    }

    const summary = summarizePageConfig(raw);

    return toolTextResult({
      handle,
      mode,
      payloadBytes: getPayloadSize(summary),
      fullPayloadBytes: getPayloadSize(raw),
      data: summary,
    });
  }
);

/**
 * Tool 2：查看页面绑定的 Shopify 产品详情
 * 适合 Step2 单独深挖某个页面的所有 SKU
 */
server.registerTool(
  "get_shopify_product",
  {
    description: "Get Shopify product details bound to a purchase page",
    inputSchema: {
      url: z.string().describe("Page handle or full product URL"),
    },
  },
  async ({ url }) => {
    const handle = parsePageHandle(url);
    const pageConfig = await fetchPageConfig(handle);
    const pageProducts = getUniqueShopifyProducts(
      toPageProductInfos(
        Array.isArray(pageConfig.productInfos) ? pageConfig.productInfos : []
      )
    );

    if (pageProducts.length === 0) {
      return toolTextResult({
        pageHandle: handle,
        shop: pageConfig.shop,
        products: [],
        message: "页面未绑定 Shopify 产品",
      });
    }

    const { successes, failures } = await fetchShopifyProductsSafe(
      String(pageConfig.shop ?? ""),
      pageProducts.map((item) => item.shopifyProductID)
    );

    const products = pageProducts.map((pageProduct) => {
      const shopifyProduct = successes.find(
        (product) => product.id === pageProduct.shopifyProductID
      );

      if (!shopifyProduct) {
        const fetchError = failures.find(
          (item) => item.productId === pageProduct.shopifyProductID
        );

        return {
          pageProduct: {
            businessID: pageProduct.businessID,
            productID: pageProduct.productID,
            variantID: pageProduct.variantID,
            shopifyProductID: pageProduct.shopifyProductID,
          },
          shopify: null,
          error: fetchError?.error ?? "Shopify product not found",
        };
      }

      const matchedVariant = pickVariant(shopifyProduct, pageProduct.variantID);

      return {
        pageProduct: {
          businessID: pageProduct.businessID,
          productID: pageProduct.productID,
          variantID: pageProduct.variantID,
          shopifyProductID: pageProduct.shopifyProductID,
        },
        shopify: summarizeShopifyProduct(shopifyProduct),
        matchedVariant: matchedVariant
          ? {
              id: matchedVariant.id,
              title: matchedVariant.title,
              sku: matchedVariant.sku,
              price: matchedVariant.price,
              compareAtPrice: matchedVariant.compare_at_price,
              inventoryQuantity: matchedVariant.inventory_quantity,
              available: matchedVariant.available,
            }
          : null,
      };
    });

    return toolTextResult({
      pageHandle: handle,
      shop: pageConfig.shop,
      pageTitle: pageConfig.title,
      productCount: products.length,
      shopifyFailures: failures,
      products,
    });
  }
);

/**
 * Tool 3（推荐入口）：按排查流程串联 Step1 + Step2
 * Step1 页面配置 → Step2 Shopify 产品；Step1 失败则跳过 Step2
 */
server.registerTool(
  "check_product_page",
  {
    description:
      "Diagnose product page display issues: page config (Step1) then Shopify products (Step2)",
    inputSchema: {
      url: z
        .string()
        .describe("Page handle or full product URL"),
    },
  },
  async ({ url }) => {
    const result = await diagnoseProductPage(url);
    return toolTextResult(result);
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Server error:", error);
  process.exit(1);
});
