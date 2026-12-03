#!/usr/bin/env bash
# DECHIVE 자료실 · 맥에서 무료 AI 목소리 비교하기
# 같은 문장을 Kokoro 목소리 여러 개로 만들어 voices/ 폴더에 저장합니다.
# 사용법: ./voice-compare.sh "읽힐 영어 문장"
# 필요: Apple Silicon 맥, 가이드의 1~2단계(가상환경 + 설치)를 마친 상태
set -euo pipefail

TEXT="${1:-Good morning. This is a test of my new voice.}"
MODEL="mlx-community/Kokoro-82M-bf16"
VOICES=(af_heart af_bella am_michael bf_emma bm_george)

mkdir -p voices
cd voices
for v in "${VOICES[@]}"; do
  echo "→ $v"
  python -m mlx_audio.tts.generate \
    --model "$MODEL" \
    --text "$TEXT" \
    --voice "$v" \
    --lang_code "${v:0:1}" \
    --file_prefix "$v" >/dev/null 2>&1
done
echo "완료: $(pwd) 에서 들어보세요."
open .
