# AI Thumbnail Maker

> **EN:** Design high-CTR YouTube and video thumbnails using focal contrast, curiosity gaps, and 3-word text | **VI:** Thiết kế ảnh thu nhỏ YouTube và video tỷ lệ nhấp cao với bố cục tương phản mạnh
> **Target Users / Đối tượng:** YouTubers, Video Creators / Nhà sáng tạo YouTube, Video | **Group:** Global Bilingual | **Categories:** `Trending, Design, Video & Audio`

Design high-CTR YouTube and video thumbnails using focal contrast, curiosity gaps, and 3-word text. Thiết kế ảnh thu nhỏ YouTube và video tỷ lệ nhấp cao với bố cục tương phản mạnh.

---

## When to Use / Khi nào sử dụng

- When a creator has a video topic or working title and needs 2-3 high-CTR thumbnail concepts.
- Khi nhà sáng tạo nội dung có chủ đề hoặc tiêu đề video và cần 2-3 ý tưởng thumbnail có tỷ lệ nhấp (CTR) cao.
- When optimizing an existing cluttered thumbnail that fails to stand out on mobile feeds.
- Khi cần cải thiện ảnh thumbnail cũ bị rối mắt, quá nhiều chữ hoặc chìm màu trên màn hình điện thoại.
- When generating AI image prompts for Midjourney, Flux, or Gemini alongside overlay text placement.

## Workflow / Quy trình thực hiện

1. **Apply the 3-Element Rule (Quy tắc tối giản 3 thành phần):**
2. **Enforce Mobile-First 16:9 Safe Zones (Kiểm soát bố cục 1280x720 & vùng an toàn):**
3. **Engineer Focal Contrast & Color Separation (Tương phản chủ thể & phối màu):**
4. **Craft High-Impact Typography (Xử lý chữ ngắn gọn, dễ đọc):**
5. **Output Concept Variants + AI Generation Prompts (Xuất 3 phương án + Prompt tạo ảnh):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-thumbnail-maker/SKILL.md](./skills/ai-thumbnail-maker/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-thumbnail-maker/references/templates.md](./skills/ai-thumbnail-maker/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-thumbnail-maker.git
```

### Antigravity (Plugin)
Copy `ai-thumbnail-maker/` into your plugins directory / Chép thư mục `ai-thumbnail-maker/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-thumbnail-maker\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-thumbnail-maker/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-thumbnail-maker/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-thumbnail-maker/SKILL.md` and bilingual templates in `skills/ai-thumbnail-maker/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When a creator has a video topic or working title and needs 2-3 high-CTR thumbnail concepts"*
- *"Khi nhà sáng tạo nội dung có chủ đề hoặc tiêu đề video và cần 2-3 ý tưởng thumbnail có tỷ lệ nhấp (CTR) cao"*
- *"When optimizing an existing cluttered thumbnail that fails to stand out on mobile feeds"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
