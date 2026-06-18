import type { RawPageConfig } from "./page-summary.js";

export type PageProductInfo = {
  businessID: string;
  productID: string;
  variantID: string;
  shopifyProductID: number;
  shopifyVariantID: number;
};

type PurchasePageResponse = {
  code: number;
  msg: string;
  data: RawPageConfig;
};

/**
 * 拉取运营后台购买页完整配置（原始 JSON，体积较大）。
 * 日常排查请优先使用 summarizePageConfig 或 check_product_page。
 */
export const fetchPageConfig = async (handle: string): Promise<RawPageConfig> => {
  const response = await fetch(
    `https://api.bluettipower.com/mallapi/purchasePage/detail/${handle}`
  );

  if (!response.ok) {
    throw new Error(`Purchase page API error: HTTP ${response.status}`);
  }

  const body = (await response.json()) as PurchasePageResponse;

  if (body.code !== 0 || !body.data) {
    throw new Error(body.msg || "Purchase page not found");
  }

  return body.data;
};

/** 按 shopifyProductID 去重，避免同一 Shopify 产品重复请求 */
export const getUniqueShopifyProducts = (
  productInfos: PageProductInfo[]
): PageProductInfo[] => {
  const seen = new Set<number>();

  return productInfos.filter((item) => {
    if (!item.shopifyProductID || seen.has(item.shopifyProductID)) {
      return false;
    }

    seen.add(item.shopifyProductID);
    return true;
  });
};

export const toPageProductInfos = (
  productInfos: Array<Record<string, unknown>>
): PageProductInfo[] =>
  productInfos.map((item) => ({
    businessID: String(item.businessID ?? ""),
    productID: String(item.productID ?? ""),
    variantID: String(item.variantID ?? ""),
    shopifyProductID: Number(item.shopifyProductID ?? 0),
    shopifyVariantID: Number(item.shopifyVariantID ?? 0),
  }));
