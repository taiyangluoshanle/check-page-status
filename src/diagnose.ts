import {
  SHOPIFY_OK_STATUSES,
  type DiagnosisStatus,
  type DiagnosisStep,
} from "./constants.js";
import {
  fetchPageConfig,
  getUniqueShopifyProducts,
  toPageProductInfos,
} from "./purchase-page.js";
import { summarizePageConfig } from "./page-summary.js";
import {
  fetchShopifyProductsSafe,
  pickVariant,
  summarizeShopifyProduct,
} from "./shopify.js";
import { parsePageHandle } from "./url.js";

export type ProductPageDiagnosis = {
  handle: string;
  shop: string;
  overall: DiagnosisStatus;
  recommendation: string;
  steps: DiagnosisStep[];
};

const buildRecommendation = (
  step1: DiagnosisStep,
  step2: DiagnosisStep
): string => {
  if (step1.status === "fail") {
    return "页面配置异常，请先在运营后台修正页面状态或产品绑定，无需查代码。";
  }

  if (step2.status === "fail") {
    return "Shopify 产品状态异常，请先在 Shopify 后台或运营后台修正产品/变体，无需查代码。";
  }

  if (step2.status === "skip") {
    return "页面配置正常，但未能完成 Shopify 校验（请检查 SHOPIFY_ACCESS_TOKEN），或手动调用 get_shopify_product。";
  }

  return "页面配置与 Shopify 产品状态均正常。若前台仍异常，下一步应排查前端代码（Step3 暂未接入 MCP）。";
};

/**
 * 按排查流程执行 Step1（页面）+ Step2（Shopify 产品）诊断。
 * Step1 失败时不会继续请求 Shopify，避免无效调用。
 */
export const diagnoseProductPage = async (
  urlOrHandle: string
): Promise<ProductPageDiagnosis> => {
  const handle = parsePageHandle(urlOrHandle);
  const rawConfig = await fetchPageConfig(handle);
  const pageSummary = summarizePageConfig(rawConfig);
  const pageProducts = getUniqueShopifyProducts(
    toPageProductInfos(
      Array.isArray(rawConfig.productInfos) ? rawConfig.productInfos : []
    )
  );

  const step1Issues: string[] = [];

  if (!pageSummary.pageStatus.isOk) {
    step1Issues.push(
      `页面状态异常：${pageSummary.pageStatus.description} (${pageSummary.pageStatus.label})`
    );
  }

  if (!pageSummary.moduleFlags.isOpenProductInfos) {
    step1Issues.push("产品信息模块 isOpenProductInfos 已关闭");
  }

  if (pageProducts.length === 0) {
    step1Issues.push("页面未绑定任何 Shopify 产品 (shopifyProductID 为空)");
  }

  for (const product of pageProducts) {
    if (!product.shopifyProductID) {
      step1Issues.push(`产品 ${product.businessID} 缺少 shopifyProductID`);
    }

    if (!product.variantID) {
      step1Issues.push(`产品 ${product.businessID} 缺少 variantID`);
    }
  }

  const step1: DiagnosisStep = {
    step: 1,
    name: "页面配置检查",
    status: step1Issues.length === 0 ? "pass" : "fail",
    summary:
      step1Issues.length === 0
        ? `页面状态正常（${pageSummary.pageStatus.description}），已绑定 ${pageProducts.length} 个 Shopify 产品`
        : `发现 ${step1Issues.length} 个页面配置问题`,
    issues: step1Issues,
    details: pageSummary,
  };

  if (step1.status === "fail") {
    return {
      handle,
      shop: pageSummary.shop,
      overall: "fail",
      recommendation: buildRecommendation(step1, {
        step: 2,
        name: "Shopify 产品检查",
        status: "skip",
        summary: "因 Step1 未通过，已跳过",
        issues: [],
      }),
      steps: [step1],
    };
  }

  const { successes, failures } = await fetchShopifyProductsSafe(
    pageSummary.shop,
    pageProducts.map((item) => item.shopifyProductID)
  );

  const step2Issues: string[] = [...failures.map((item) => item.error)];

  const productChecks = pageProducts.map((pageProduct) => {
    const shopifyProduct = successes.find(
      (product) => product.id === pageProduct.shopifyProductID
    );

    if (!shopifyProduct) {
      return {
        businessID: pageProduct.businessID,
        shopifyProductID: pageProduct.shopifyProductID,
        variantID: pageProduct.variantID,
        ok: false,
        issues: ["Shopify 产品未找到或请求失败"],
      };
    }

    const productIssues: string[] = [];
    const summary = summarizeShopifyProduct(shopifyProduct);

    if (!SHOPIFY_OK_STATUSES.has(summary.status)) {
      productIssues.push(`Shopify 产品状态为 ${summary.status}，期望 active`);
    }

    const matchedVariant = pickVariant(shopifyProduct, pageProduct.variantID);

    if (!matchedVariant) {
      productIssues.push(
        `页面绑定的 variantID ${pageProduct.variantID} 在 Shopify 产品中不存在`
      );
    } else if (!matchedVariant.available) {
      productIssues.push(`变体 ${matchedVariant.title} 当前不可售 (available=false)`);
    }

    if (productIssues.length > 0) {
      step2Issues.push(`${pageProduct.businessID}: ${productIssues.join("; ")}`);
    }

    return {
      businessID: pageProduct.businessID,
      shopifyProductID: pageProduct.shopifyProductID,
      variantID: pageProduct.variantID,
      ok: productIssues.length === 0,
      shopify: summary,
      matchedVariant: matchedVariant
        ? {
            id: matchedVariant.id,
            title: matchedVariant.title,
            sku: matchedVariant.sku,
            price: matchedVariant.price,
            available: matchedVariant.available,
            inventoryQuantity: matchedVariant.inventory_quantity,
          }
        : null,
      issues: productIssues,
    };
  });

  const step2Status: DiagnosisStatus =
    failures.length > 0 && successes.length === 0
      ? "skip"
      : step2Issues.length === 0
        ? "pass"
        : "fail";

  const step2: DiagnosisStep = {
    step: 2,
    name: "Shopify 产品检查",
    status: step2Status,
    summary:
      step2Status === "skip"
        ? "Shopify API 不可用，请检查 SHOPIFY_ACCESS_TOKEN"
        : step2Issues.length === 0
          ? `全部 ${productChecks.length} 个产品/变体状态正常`
          : `发现 ${step2Issues.length} 个产品问题`,
    issues: step2Issues,
    details: { products: productChecks },
  };

  // 能执行到这里时 Step1 一定已通过
  const overall: DiagnosisStatus =
    step2.status === "pass" ? "pass" : step2.status === "skip" ? "skip" : "fail";

  return {
    handle,
    shop: pageSummary.shop,
    overall,
    recommendation: buildRecommendation(step1, step2),
    steps: [step1, step2],
  };
};
