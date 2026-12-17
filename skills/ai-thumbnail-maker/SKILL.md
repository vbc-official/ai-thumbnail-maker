---
name: ai-thumbnail-maker
description: "Design high-CTR YouTube and video thumbnails using focal contrast, curiosity gaps, and 3-word text. Thiết kế ảnh thu nhỏ YouTube và video tỷ lệ nhấp cao với bố cục tương phản mạnh."
metadata:
  title: "AI Thumbnail Maker"
  group: "Global Bilingual"
  target_users: "YouTubers, Video Creators / Nhà sáng tạo YouTube, Video"
  menu_categories: ["Trending", "Design", "Video & Audio"]
  version: "1.0.0"
---

# AI Thumbnail Maker

Engineer click-worthy 16:9 YouTube and video thumbnails built for mobile feed legibility, emotional clarity, and instant curiosity-gap storytelling.
Thiết kế ảnh thu nhỏ (thumbnail) YouTube và video tỷ lệ 16:9 tối ưu hiển thị trên điện thoại, tạo điểm nhấn cảm xúc và kích thích sự tò mò ngay trong 0.5 giây đầu.

**Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- When a creator has a video topic or working title and needs 2-3 high-CTR thumbnail concepts.
- Khi nhà sáng tạo nội dung có chủ đề hoặc tiêu đề video và cần 2-3 ý tưởng thumbnail có tỷ lệ nhấp (CTR) cao.
- When optimizing an existing cluttered thumbnail that fails to stand out on mobile feeds.
- Khi cần cải thiện ảnh thumbnail cũ bị rối mắt, quá nhiều chữ hoặc chìm màu trên màn hình điện thoại.
- When generating AI image prompts for Midjourney, Flux, or Gemini alongside overlay text placement.
- Khi cần phối hợp giữa ảnh nền tạo bằng AI và lớp chữ chèn (overlay text) trong Canva, Photoshop hoặc CapCut.
- **Example Triggers / Ví dụ yêu cầu:**
  - *"Give me 3 high-CTR thumbnail ideas for my video 'I Tested a $50 AI Mic'."*
  - *"Lên 3 ý tưởng thumbnail YouTube cho video chia sẻ sai lầm tài chính cá nhân, chữ ngắn gọn dễ đọc."*
  - *"Fix my cluttered thumbnail layout so it pops on mobile feeds."*

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Required / Bắt buộc | Smart Default / Mặc định thông minh |
| --- | --- | --- |
| Video topic or title / Chủ đề hoặc tiêu đề | Yes / Có | Ask for 1-sentence summary if unclear |
| Niche / Thể loại kênh | No / Không | Tech, Education, Vlog, Finance, or Gaming |
| Creator face / Có mặt người không | No / Không | Yes - expressive close-up on left or right third |
| Target emotion / Cảm xúc chủ đạo | No / Không | Shock, Curiosity, Urgency, or Satisfaction |
| Language of overlay text / Ngôn ngữ chữ trên ảnh | No / Không | Match user's prompt language |

- Keep intake fast: if the user gives a video title, immediately generate 3 distinct visual angles without interrogating them.
- Nếu người dùng đã đưa tiêu đề video, lập tức đề xuất 3 hướng thiết kế khác nhau thay vì hỏi quá nhiều câu hỏi phụ.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Apply the 3-Element Rule (Quy tắc tối giản 3 thành phần):**
   - Limit every thumbnail to at most 3 visual anchors: (1) Main Subject/Face, (2) Visual Hook/Prop or Before-After split, and (3) Punchy Text (`<= 4 words`).
   - Never repeat the exact video title verbatim in the thumbnail text; make the text and title complement each other to create a curiosity gap.
   - Ví dụ: Nếu tiêu đề là *"Cách tôi tiết kiệm 200 triệu"*, chữ trên ảnh chỉ nên là `BÍ MẬT 0Đ` hoặc `ĐỪNG LÀM VẬY` để kích thích tò mò.
2. **Enforce Mobile-First 16:9 Safe Zones (Kiểm soát bố cục 1280x720 & vùng an toàn):**
   - Design for `1280 x 720 px` (`16:9`), but test readability at `160 x 90 px` (mobile home feed size).
   - Keep the **bottom-right corner** (`~22%` width x `15%` height) free of critical faces or text because YouTube's video duration badge covers it.
   - Avoid placing important details at the very outer `5%` edges where rounded corners on modern apps may clip them.
3. **Engineer Focal Contrast & Color Separation (Tương phản chủ thể & phối màu):**
   - Use complementary color pairs (e.g., Cyan/Orange, Yellow/Dark Navy, Red/White) so the foreground pops off a slightly darkened or blurred background (`f/1.8` depth separation).
   - Add a subtle rim light (`viền sáng`) or soft drop shadow behind the subject and text.
   - Avoid busy backgrounds with small text or competing bright neon patches behind the main headline.
4. **Craft High-Impact Typography (Xử lý chữ ngắn gọn, dễ đọc):**
   - Use heavy geometric sans-serif fonts (`Anton`, `Impact`, `Montserrat Black`, `Oswald Bold`) in uppercase or bold mixed case.
   - Add a crisp dark stroke (`4-8 px`) or solid pill badge behind text when the background has texture.
   - Keep text block aligned cleanly to one side (opposite the face) so the viewer's eye scans Face -> Text -> Prop in under 1 second.
5. **Output Concept Variants + AI Generation Prompts (Xuất 3 phương án + Prompt tạo ảnh):**
   - Deliver 3 distinct angles (e.g., Emotion/Reaction, Comparison/Split, Mystery/Object Focus) with exact layout map, overlay copy, color codes, and an AI image prompt.
   - Include a brief A/B test tip explaining which variant fits Browse/Home vs. Search traffic.
   - **Common CTR Killers to Avoid (Lỗi làm giảm tỷ lệ nhấp):**
     - Cramming 6-10 words onto the image or repeating the full YouTube title word-for-word.
     - Placing key faces, arrows, or text in the bottom-right timestamp corner (`12:34` badge zone).
     - Low-contrast dark-on-dark or pastel-on-white text that vanishes on mobile dark mode.
     - Busy cluttered backgrounds with zero depth-of-field blur (`f/1.8` separation).

## Cấu trúc đầu ra (Output Deliverable Blueprint)

- **1. Title + Thumbnail Hook Pairings:** How the 2-4 word overlay pairs with the video title.
- **2. 3 Distinct Thumbnail Concepts:** Each with Subject Pose, Background, Visual Arrow/Circle cue (if any), and Exact Text.
- **3. 16:9 Layout & Safe-Zone Map:** ASCII grid confirming bottom-right timestamp clearance.
- **4. Color & Typography Spec:** Background vs. subject vs. text hex codes and font style.
- **5. Ready-to-Use AI Image Prompt:** Aspect ratio `--ar 16:9` / `1280x720` prompt with lighting and negative-space instructions.
- **6. A/B Test Recommendation:** Which concept to test first for Browse vs. Search discovery.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Overlay text is `<= 4 words` and does not duplicate the full video title.
- [ ] Bottom-right corner is clear of key text and facial features (avoids YouTube duration overlay).
- [ ] Strong figure-ground separation (contrast ratio, rim lighting, or blurred background).
- [ ] Readable when mentally shrunk to smartphone thumbnail size (`160 px` wide).
- [ ] AI image prompt explicitly requests `no text, no watermarks` when text will be added cleanly in an editor.
- [ ] Reference templates checked in [references/templates.md](./references/templates.md).

### High-Contrast Color Pairings (Bảng phối màu tương phản cao)
- **Urgency / Warning:** Deep Navy `#0F172A` + Alert Red `#E11D48` + Pure White `#FFFFFF`.
- **Tech / Curiosity:** Dark Teal `#0D2B3E` + Electric Cyan `#22D3EE` + Bright Yellow `#FFE600`.
- **Finance / Growth:** Charcoal `#18181B` + Emerald `#10B981` + Crisp White `#FFFFFF`.
- **Before / After Split:** Desaturated Cool Gray (Left) vs. Vibrant Warm Gold/Orange (Right).

### Niche Composition Playbook (Công thức bố cục theo chủ đề)
- **Talking Head / Commentary:** Close-up expressive face (`35%` frame height) on one side + 2-3 word bold hook + single blurred context icon.
- **Product Review / Unboxing:** Crisp studio product hero at 45-degree angle with rim glow + subtle price/verdict badge (`$99?`, `WORTH IT?`).
- **Tutorial / How-To:** Clean Before-to-After split arrow (`X -> Y`) or numbered result screenshot (`+300%`) with zero clutter.
- **Vlog / Storytelling:** Authentic mid-action frame with emotional facial cue + short intrigue phrase (`NO WAY...`, `SAU 30 NGÀY`).
- **Shorts / Vertical Cover Note:** When adapting for `9:16` Shorts/Reels covers, keep all text inside the central `4:5` safe box so profile UI does not clip it.
