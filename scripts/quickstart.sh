#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-thumbnail-maker"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. When a creator has a video topic or working title and needs 2-3 high-CTR thumbnail concepts"
  printf '%s\n' "2. Khi nhà sáng tạo nội dung có chủ đề hoặc tiêu đề video và cần 2-3 ý tưởng thumbnail có tỷ lệ nhấp (CTR) cao"
  printf '%s\n' "3. When optimizing an existing cluttered thumbnail that fails to stand out on mobile feeds"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
