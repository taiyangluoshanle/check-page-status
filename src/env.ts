import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * 启动时加载项目根目录 `.env`。
 * 已存在于 process.env 的变量不会被覆盖（MCP 配置里的 env 优先级更高）。
 */
export const loadEnvFile = (): void => {
  const envPath = resolve(process.cwd(), ".env");

  if (!existsSync(envPath)) {
    return;
  }

  const content = readFileSync(envPath, "utf8");

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");

    if (separatorIndex <= 0) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
};
