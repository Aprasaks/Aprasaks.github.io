#!/bin/zsh
# AI 직원 출근 버튼 — 이 폴더에서 Claude Code를 한 번 돌리고, 결과를 logs/에 남긴다.
# 출처: DECHIVE 자료실 No.02 (dechive.app/library/ai-staff/)
cd "$(dirname "$0")"
mkdir -p logs
# claude가 있는 폴더를 PATH에 넣는다. 못 찾으면 터미널에서 `which claude`로 나온 폴더를 아래 줄 맨 앞에 추가하세요.
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
claude -p "BRIEF.md를 읽고 그대로 끝까지 해. 끝나면 한 줄로 결과를 말해." \
  --permission-mode acceptEdits \
  --allowedTools "Read,Glob,Bash(python3:*),Bash(ls:*),Bash(date:*)" \
  --disallowedTools "WebFetch,WebSearch,Bash(rm:*)" \
  --max-turns 30 \
  < /dev/null > "logs/$(date +%Y%m%d-%H%M%S).log" 2>&1
echo "끝. 결과는 out/, 기록은 logs/ 를 보세요."
