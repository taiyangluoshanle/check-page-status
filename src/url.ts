/**
 * 从完整 URL 或 handle 中提取购买页 handle。
 *
 * 支持：
 * - bluetti-aora-100-mini-portable-power-station
 * - /products/bluetti-aora-100-mini-portable-power-station
 * - https://www.bluetti.jp/products/bluetti-aora-100-mini-portable-power-station
 */
export const parsePageHandle = (input: string): string => {
  const trimmed = input.trim();

  if (!trimmed) {
    throw new Error("URL / handle 不能为空");
  }

  try {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      const pathname = new URL(trimmed).pathname;
      const match = pathname.match(/\/products\/([^/?#]+)/i);

      if (match?.[1]) {
        return decodeURIComponent(match[1]);
      }
    }
  } catch {
    // 不是合法 URL，继续按 handle 处理
  }

  const pathLike = trimmed.replace(/^\/+|\/+$/g, "");
  const productsMatch = pathLike.match(/^products\/([^/?#]+)/i);

  if (productsMatch?.[1]) {
    return decodeURIComponent(productsMatch[1]);
  }

  return pathLike.split("/").filter(Boolean).pop() ?? trimmed;
};

// aaa=shpat_
// 0e07219c8a94e656b3b17635bd002765
