const DEFAULT_API_VERSION = "2025-01";

type ShopifyClientConfig = {
  store: string;
  accessToken: string;
  apiVersion?: string;
};

type ShopifyProductVariant = {
  id: number;
  title: string;
  sku: string;
  price: string;
  compare_at_price: string | null;
  inventory_quantity: number;
  available: boolean;
  option1: string | null;
  option2: string | null;
  option3: string | null;
};

export type ShopifyProduct = {
  id: number;
  title: string;
  handle: string;
  status: string;
  vendor: string;
  product_type: string;
  tags: string;
  created_at: string;
  updated_at: string;
  published_at: string | null;
  variants: ShopifyProductVariant[];
  image?: {
    src: string;
    alt: string | null;
  };
};

type ShopifyProductResponse = {
  product: ShopifyProduct;
};

type ShopifyErrorResponse = {
  errors?: string | Record<string, string[]>;
};

export type ShopifyFetchFailure = {
  productId: number;
  error: string;
};

export const getShopifyAccessToken = (): string => {
  const token = process.env.SHOPIFY_ACCESS_TOKEN?.trim();

  if (!token) {
    throw new Error(
      "Missing SHOPIFY_ACCESS_TOKEN. 请在 .env 或 MCP env 中配置。"
    );
  }

  if (!token.startsWith("shpat_")) {
    throw new Error(
      "SHOPIFY_ACCESS_TOKEN 格式错误，Admin API Token 应以 shpat_ 开头。"
    );
  }

  return token;
};

const shopifyAdminFetch = async <T>(
  config: ShopifyClientConfig,
  path: string
): Promise<T> => {
  const apiVersion = config.apiVersion ?? DEFAULT_API_VERSION;
  const url = `https://${config.store}.myshopify.com/admin/api/${apiVersion}${path}`;

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Access-Token": config.accessToken,
    },
  });

  const body = (await response.json()) as T & ShopifyErrorResponse;

  if (!response.ok) {
    const message =
      typeof body.errors === "string"
        ? body.errors
        : JSON.stringify(body.errors ?? body);

    throw new Error(`Shopify Admin API error (${response.status}): ${message}`);
  }

  return body;
};

export const fetchShopifyProduct = async (
  config: ShopifyClientConfig,
  productId: number
): Promise<ShopifyProduct> => {
  const body = await shopifyAdminFetch<ShopifyProductResponse>(
    config,
    `/products/${productId}.json`
  );

  return body.product;
};

/**
 * 批量拉取 Shopify 产品，单个失败不会拖垮整页诊断。
 * 返回 successes / failures 便于 check_product_page 汇总问题。
 */
export const fetchShopifyProductsSafe = async (
  store: string,
  productIds: number[]
): Promise<{
  successes: ShopifyProduct[];
  failures: ShopifyFetchFailure[];
}> => {
  let accessToken: string;

  try {
    accessToken = getShopifyAccessToken();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    return {
      successes: [],
      failures: productIds.map((productId) => ({
        productId,
        error: message,
      })),
    };
  }

  const config: ShopifyClientConfig = { store, accessToken };
  const results = await Promise.allSettled(
    productIds.map((productId) => fetchShopifyProduct(config, productId))
  );

  const successes: ShopifyProduct[] = [];
  const failures: ShopifyFetchFailure[] = [];

  results.forEach((result, index) => {
    const productId = productIds[index];

    if (result.status === "fulfilled") {
      successes.push(result.value);
      return;
    }

    failures.push({
      productId,
      error: result.reason instanceof Error ? result.reason.message : String(result.reason),
    });
  });

  return { successes, failures };
};

/** @deprecated 请优先使用 fetchShopifyProductsSafe */
export const fetchShopifyProducts = async (
  store: string,
  productIds: number[]
): Promise<ShopifyProduct[]> => {
  const { successes, failures } = await fetchShopifyProductsSafe(store, productIds);

  if (failures.length > 0) {
    throw new Error(failures.map((item) => item.error).join("; "));
  }

  return successes;
};

export const pickVariant = (
  product: ShopifyProduct,
  variantId: string
): ShopifyProductVariant | undefined => {
  const numericVariantId = Number(variantId);

  return product.variants.find((variant) => variant.id === numericVariantId);
};

/** 去掉 Shopify 原始响应里排查不需要的冗余字段 */
export const summarizeShopifyProduct = (product: ShopifyProduct) => ({
  id: product.id,
  title: product.title,
  handle: product.handle,
  status: product.status,
  vendor: product.vendor,
  productType: product.product_type,
  tags: product.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
  image: product.image?.src ?? null,
  variants: product.variants.map((variant) => ({
    id: variant.id,
    title: variant.title,
    sku: variant.sku,
    price: variant.price,
    compareAtPrice: variant.compare_at_price,
    inventoryQuantity: variant.inventory_quantity,
    available: variant.available,
    options: [variant.option1, variant.option2, variant.option3].filter(Boolean),
  })),
});
