import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-thumbnail-maker",
  "title": "AI Thumbnail Maker - Design high-CTR YouTube and video thumbnails using focal contrast, curiosity gaps, and 3-word text | Thiết kế ảnh thu nhỏ YouTube và video tỷ lệ nhấp cao với bố cục tương phản mạnh",
  "description": "Design high-CTR YouTube and video thumbnails using focal contrast, curiosity gaps, and 3-word text. Thiết kế ảnh thu nhỏ YouTube và video tỷ lệ nhấp cao với bố cục tương phản mạnh. Target: YouTubers, Video Creators / Nhà sáng tạo YouTube, Video.",
  "prompts": [
    "When a creator has a video topic or working title and needs 2-3 high-CTR thumbnail concepts",
    "Khi nhà sáng tạo nội dung có chủ đề hoặc tiêu đề video và cần 2-3 ý tưởng thumbnail có tỷ lệ nhấp (CTR) cao",
    "When optimizing an existing cluttered thumbnail that fails to stand out on mobile feeds"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
