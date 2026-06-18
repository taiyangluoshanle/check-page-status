/**
 * 运营后台购买页 status 枚举（与 mallapi 返回一致）。
 * 若后台枚举有调整，只需改这里。
 */
export const PAGE_STATUS = {
  1: { label: "draft", description: "草稿" },
  2: { label: "pending", description: "待发布" },
  3: { label: "published", description: "已发布" },
  4: { label: "offline", description: "已下线" },
} as const;

/** 视为「页面可正常展示」的状态 */
export const PAGE_OK_STATUSES = new Set<number>([3]);

export const getPageStatusInfo = (status: number) => {
  const info = PAGE_STATUS[status as keyof typeof PAGE_STATUS];

  return {
    value: status,
    label: info?.label ?? "unknown",
    description: info?.description ?? "未知状态",
    isOk: PAGE_OK_STATUSES.has(status),
  };
};

/** Shopify 产品 status 只有 active 才视为可售 */
export const SHOPIFY_OK_STATUSES = new Set<string>(["active"]);

export type DiagnosisStatus = "pass" | "fail" | "skip";

export type DiagnosisStep = {
  /** 步骤编号，对应排查流程 Step1 / Step2 */
  step: number;
  name: string;
  status: DiagnosisStatus;
  summary: string;
  issues: string[];
  details?: unknown;
};
