# dechive.app

Dechive AI Center의 국내 손님 창구. AI를 잘 쓰는 법을 보여 주고, 필요하면 맡긴다.
GitHub Pages로 배포한다(`main` 브랜치, `CNAME` = dechive.app).

## 자리
| 주소 | 무엇 | 만드는 곳 |
|---|---|---|
| `/` | 첫 화면. 자료실 · 작업 · 상담신청 · 구독하기로 안내 | 손으로 고침: `index.html`, `assets/landing.css`, `assets/landing.js` |
| `/library/` | 자료실. 보고 따라 하는 AI 실전(직접 해 봤어요 `tried/`, 스킬 사전, 모션 예제 `make/`, 용어 `words/`, 목소리 `voice/` 등) | 생성기(아래) |
| `/work/` | 작업. 홈페이지 제작 · 업무 자동화 · 수업 · 1:1 레슨 | 손으로 고침: `work/index.html` |
| `/card/` | 명함 QR 도착지. **주소를 절대 바꾸지 않는다** | 손으로 고침: `card/index.html`, `card/dechive.vcf` |
| `/privacy/` | 개인정보처리방침 | 손으로 고침 |

## 첫 화면
- 문구: `생각의` + 타이핑 `재설계`, 아래 `AI시대에 익숙한 판단을 멈추고, 다르게 보는 힘을 만듭니다.` 동작 줄이기 설정에서는 타이핑 없이 바로 보인다.
- 배경: `assets/hero-thought.avif`(대체 `hero-thought.jpg`). `object-fit: cover`로 비율을 지키고, 모바일은 따로 자른다.
- 상담신청: 구글 폼을 창 안에 띄운다(`landing.js`의 `CONSULT_URL`).
- 구독하기: letter.dechive.app 구독 페이지를 창 안에 띄운다(`NEWSLETTER_URL`). 레터와 구독을 하나로 관리한다.

## 자료실 페이지는 생성기가 만든다
- 생성기는 비공개 저장소 `library-tools`(바탕화면 `Dechive-app/library-tools/tools/build_*.py`)에 있다.
- 원본(용어 · 스킬 데이터 · 실험 결과 · 샘플)은 옵시디언 `플랫폼/dechive.app/자료실/`에만 둔다. 이 저장소에는 만든 결과만 들어온다.
- `library/` 아래 HTML은 손으로 고치지 말고 생성기를 고쳐 다시 만든다.

## 모든 페이지에 공통
- 방문 통계: GA4(`G-9FX336WTN4`, `assets/ga.js`) 하나.
- 푸터: `Dechive AI Center · 사업자등록번호 170-09-03667`(`assets/site-footer.css`).

## 검색
- `sitemap.xml`: 첫 화면 · 작업 · 개인정보처리방침 · 자료실 페이지. 새 페이지를 만들면 여기에도 넣는다.
- `/card/`와 `404.html`은 `noindex`.
- `robots.txt`는 모두 허용하고 sitemap을 알려 준다.
- 확인용 파일(지우지 않는다): `naver….html`(네이버 서치어드바이저), `8e4e….txt`(IndexNow 키), `ads.txt`(구글 애드센스).
