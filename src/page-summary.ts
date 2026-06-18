import { getPageStatusInfo } from "./constants.js";

export type RawPageConfig = Record<string, unknown> & {
  handle?: string;
  shop?: string;
  title?: string;
  status?: number;
  language?: string;
  stencilType?: number;
  businessID?: string;
  isOpenProductInfos?: boolean;
  productInfos?: Array<Record<string, unknown>>;
  seoInfo?: Record<string, unknown>;
  isOpenPageOverview?: boolean;
  isOpenProductContain?: boolean;
  isOpenAccessories?: boolean;
  isOpenCombo?: boolean;
  isOpenClassification?: boolean;
  topNavigationInfo?: Record<string, unknown>;
};

export type PageProductSummary = {
  businessID: string;
  productID: string;
  variantID: string;
  shopifyProductID: number;
  shopifyVariantID: number;
};

export type PageConfigSummary = {
  handle: string;
  shop: string;
  title: string;
  language: string;
  stencilType: number;
  businessID: string;
  /** 运营后台页面状态及是否可展示 */
  pageStatus: ReturnType<typeof getPageStatusInfo>;
  productCount: number;
  products: PageProductSummary[];
  moduleFlags: {
    isOpenProductInfos: boolean;
    isOpenPageOverview: boolean;
    isOpenProductContain: boolean;
    isOpenAccessories: boolean;
    isOpenCombo: boolean;
    isOpenClassification: boolean;
    topNavigationOpen: boolean;
  };
  seo: {
    isOpen: boolean;
    title: string;
    keyword: string;
  };
};

const toProductSummary = (item: Record<string, unknown>): PageProductSummary => ({
  businessID: String(item.businessID ?? ""),
  productID: String(item.productID ?? ""),
  variantID: String(item.variantID ?? ""),
  shopifyProductID: Number(item.shopifyProductID ?? 0),
  shopifyVariantID: Number(item.shopifyVariantID ?? 0),
});

/**
 * 精简页面配置，去掉 HTML 富文本、图片列表等大字段。
 * 排查「页面状态 / 产品绑定 / 模块开关」时默认用这个视图。
 */
export const summarizePageConfig = (raw: RawPageConfig): PageConfigSummary => {
  const productInfos = Array.isArray(raw.productInfos) ? raw.productInfos : [];
  const seoInfo = (raw.seoInfo ?? {}) as Record<string, unknown>;
  const topNavigationInfo = (raw.topNavigationInfo ?? {}) as Record<string, unknown>;

  return {
    handle: String(raw.handle ?? ""),
    shop: String(raw.shop ?? ""),
    title: String(raw.title ?? ""),
    language: String(raw.language ?? ""),
    stencilType: Number(raw.stencilType ?? 0),
    businessID: String(raw.businessID ?? ""),
    pageStatus: getPageStatusInfo(Number(raw.status ?? 0)),
    productCount: productInfos.length,
    products: productInfos.map(toProductSummary),
    moduleFlags: {
      isOpenProductInfos: Boolean(raw.isOpenProductInfos),
      isOpenPageOverview: Boolean(raw.isOpenPageOverview),
      isOpenProductContain: Boolean(raw.isOpenProductContain),
      isOpenAccessories: Boolean(raw.isOpenAccessories),
      isOpenCombo: Boolean(raw.isOpenCombo),
      isOpenClassification: Boolean(raw.isOpenClassification),
      topNavigationOpen: Boolean(topNavigationInfo.isOpen),
    },
    seo: {
      isOpen: Boolean(seoInfo.isOpen),
      title: String(seoInfo.title ?? ""),
      keyword: String(seoInfo.keyword ?? ""),
    },
  };
};

/** 统计完整配置的 JSON 体积，便于对比 summary / full 模式 */
export const getPayloadSize = (data: unknown): number =>
  Buffer.byteLength(JSON.stringify(data), "utf8");
