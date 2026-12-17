#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
