import { readFileSync } from "node:fs";

async function main() {
  const env = readFileSync(".env", "utf8");
  const token = env.match(/SHOPIFY_ACCESS_TOKEN=(.+)/)?.[1]?.trim();

  if (!token) {
    console.log("FAIL: .env 中未找到 SHOPIFY_ACCESS_TOKEN");
    process.exit(1);
  }

  if (!token.startsWith("shpat_")) {
    console.log("FAIL: Token 格式错误，应以 shpat_ 开头");
    process.exit(1);
  }

  console.log("OK: Token 格式正确");

  const response = await fetch(
    "https://bluetti-jp.myshopify.com/admin/api/2025-01/products/14992427417967.json",
    { headers: { "X-Shopify-Access-Token": token } }
  );
  const body = await response.json();

  if (!response.ok) {
    console.log("FAIL: Shopify API", response.status, body.errors ?? body);
    process.exit(1);
  }

  console.log("OK: Shopify API 可用");
  console.log("product:", body.product?.title);
  console.log("status:", body.product?.status);
}

main().catch(console.error);
