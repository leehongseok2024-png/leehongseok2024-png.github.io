# 바른청년 출장세차 픽업세차 디테일링 — 홈페이지

안산·화성 중심의 출장세차·픽업 디테일링 브랜드 사이트입니다.
빌드 과정 없는 정적 사이트로, 폴더를 그대로 올리면 배포됩니다.

```
site/bareun-detailing/
├─ index.html      # 모든 섹션 마크업
├─ styles.css      # 디자인 토큰·레이아웃·반응형
├─ app.js          # 전화번호 설정, 탭, 견적 계산기, FAQ·라이트박스
├─ assets/         # 최적화 이미지 (로고·히어로·비딩·컨택트·가격표·OG·파비콘)
├─ 404.html
├─ robots.txt
└─ sitemap.xml
```

## 디자인 톤 (2026-12-10 리뉴얼)

- **웜 아이보리 `#F5F1E8` / `#FBF8F2` / `#EDE7DA`** 배경 + **차콜 블랙 `#17171A`** 타이포·포인트 블록
- 브러시드 실버·스틸 계열 1px 헤어라인(`rgba(23,23,26,.12~.36)`)
- 제목은 **Noto Serif KR**(명조), 본문은 **Noto Sans KR**, 숫자·라벨은 **Inter**
- 다크 블록(문제 제기 섹션·프리미엄 카드·계산기 헤더·비교표 헤더·컨택트 밴드)으로 아이보리 지면에 리듬을 줌

## 전화번호 한 곳에서 켜기

`app.js` 맨 위 `CONTACT.phone` 한 곳만 바꾸면 사이트의 모든 전화 표기와 버튼이 함께 바뀝니다.

```js
var CONTACT = {
  phone: '010-2465-4333',   // 대표 상담 번호
  email: 'bareun.detailing@gmail.com',
  emptyLabel: '상담 번호 오픈 준비 중'
};
```

- 현재 값: `010-2465-4333` — 헤더·가이드 카드·FAQ·컨택트 밴드·푸터·모바일 하단 바에 표기되고, 모든 전화 버튼이 `tel:01024654333` 링크로 연결됩니다.

- 값이 비어 있으면: 모든 `[data-phone-display]`가 "상담 번호 오픈 준비 중"(모바일 하단 바는 "번호 준비 중")으로 표시되고, 클릭 시 이메일 안내 토스트가 뜹니다.
- 값이 있으면: 표기가 `010-1234-5678` 형식으로 바뀌고, 모든 `[data-phone-action]`이 `tel:01012345678` 링크로 활성화됩니다(`aria-disabled="false"`).
- 새 전화 표기를 추가하려면 `<span data-phone-display>`, 새 전화 버튼을 추가하려면 `<a data-phone-action>`만 붙이면 됩니다.

## 가격·견적 계산기

`app.js`의 `BASE`(출장세차 베이직), `PICKUP`(픽업 디테일링세차), `PREMIUM_ADD`(+30,000원)가 `downloads/bareun-price-menu-v4.png` 가격표와 일치합니다.
가격을 바꿀 때는 이 세 상수와 `index.html`의 가격표(`.price-list`, `.table`, 비교표 `.compare`)를 함께 수정하세요.

- 출장세차 베이직 55,000 / 70,000 / 100,000 · 프리미엄(+30,000) 85,000 / 100,000 / 130,000
- 옵션 전면유막제거+발수코팅 50,000 / 타르 30,000 / 버그 30,000
- 픽업 디테일링세차 150,000 / 200,000 / 250,000

## 이미지 교체

`assets/`의 파일을 같은 이름으로 바꾸면 됩니다.

| 파일 | 용도 | 원본 |
|---|---|---|
| logo-mark.jpg (720×720) | 헤더·푸터 엠블럼 | bareun-character-logo-bamtol.png |
| logo-full.jpg | 보관용 전체 로고 | bareun-character-logo-bamtol.png |
| hero-panel.jpg (1024×1280) | 히어로 세로 패널 | 생성 이미지 (아이보리 스튜디오 그래파이트 세단) |
| beading.jpg (1400×933) | 비딩 매크로 | 생성 이미지 |
| contact-band.jpg (1600×804) | 컨택트 밴드 배경 | 생성 이미지 (차콜 스튜디오) |
| price-menu.jpg (1024×1536) | 가격표 원본 이미지 | `work/bareun-price-sheet.html`을 렌더링해 제작 |
| og.jpg (1200×630) | SNS 공유 이미지 | 생성 이미지 크롭 |
| favicon.png / apple-touch-icon.png | 파비콘 | bareun-character-logo-bamtol.png |

히어로·비딩·컨택트 배경은 `images` 명령으로 만든 브랜드 연출 컷입니다(실제 시공 사진 아님). 실제 시공 사진으로 바꿀 때는 같은 파일명으로 교체하면 됩니다.

## 실시공(포트폴리오) 섹션

`index.html`의 `#work` 섹션(04 WORK)에 실제 시공 사례가 들어 있습니다. 사진은 `downloads/`의 업로드용 원본에서 리사이즈해 `assets/work-*.jpg`로 넣었습니다.

| 파일 | 용도 | 원본 |
|---|---|---|
| work-carnival-main.jpg (1600×1200) | CASE 01 대표 | `downloads/bareun-carnival-blog-20261211/업로드용/20_완료_전측면_좌45도.jpg` |
| work-carnival-b1/a1.jpg | CASE 01 전면 전·후 | 01_작업전_전면 / 21_완료_정면 |
| work-carnival-b2/a2.jpg | CASE 01 2열 전·후 | 14_작업전_실내2열_레일바닥 / 35_완료_실내2열_시트 |
| work-carnival-p1.jpg | CASE 01 작업 과정 | 16_작업과정_브러쉬_세미실내클리닝_시트 (4:3 크롭) |
| work-model3-main.jpg (1600×1200) | CASE 02 대표 | `downloads/bareun-model3-blog-20261210/업로드용/10_완료_좌측전측면45도.jpg` |
| work-model3-b1/a1/a2/a3.jpg | CASE 02 전·후 | 01_작업전_전면 / 11_완료_보닛_전면유리 / 17_완료_실내1열_운전석 / 13_완료_후면 |

- 썸네일을 누르면 `#workDialog` 라이트박스로 크게 볼 수 있습니다(`data-work`, `data-cap` 속성).
- 사례를 추가할 때는 `<article class="case">` 하나를 `.work-list` 안에 복사하고, `CASE 0N`·지역·차량명·구성을 바꾸면 됩니다. 짝수 번째 사례는 자동으로 사진이 오른쪽으로 갑니다.
- 번호판은 반드시 `바른청년 출장세차 · 픽업세차 · 디테일링` 상호 가림막 처리된 사진만 넣습니다(모자이크·블러 금지, `곰출장세차` 상호 노출 금지).

## 표기 원칙

- **고압수세차**, **비딩(beading)** 표기를 그대로 씁니다.
- 서비스 지역: 안산·화성 중심, 서울·경기도 전지역 문의
- 상담 번호: `010-2465-4333` (곰출장세차 번호는 사용하지 않음)
- 가격: 표시 금액 안에서 확정, 현장 추가금 없음

## 배포

정적 파일이므로 Vercel·Netlify·Cloudflare Pages·GitHub Pages 어디든 폴더 루트를 그대로 올리면 됩니다.

**현재 라이브**: GitHub Pages — https://leehongseok2024-png.github.io/bareun-detailing/
저장 위치: https://github.com/leehongseok2024-png/leehongseok2024-png.github.io 의 `bareun-detailing/` 폴더 (사용자 사이트 저장소, `main`)
- 이 폴더(`site/bareun-detailing/`)가 원본이고, 배포는 `sh work/deploy-bareun-site.sh "커밋 메시지"`로 원본을 그 폴더에 복사해 푸시합니다. 푸시 후 1~2분 안에 라이브에 반영됩니다.
- 곰출장세차는 같은 저장소의 `/gom-carwash/`, 루트는 곰 사이트로 넘기는 안내 페이지입니다.

- 서브패스 배포이므로 모든 에셋·링크는 상대경로(`assets/...`, `styles.css`)입니다. `/assets/...` 같은 루트 절대경로를 쓰지 마세요.
- `404.html`은 `<base href="/bareun-detailing/">`로 기준 경로를 고정해 두었습니다. 저장소 이름이나 도메인이 바뀌면 이 값과 아래 주소들을 함께 수정하세요.
- 실제 도메인을 연결하면 `index.html`의 `canonical`·`og:url`·`og:image`·JSON-LD `url`/`image`, `robots.txt`의 `Sitemap`, `sitemap.xml`의 `loc`를 그 도메인으로 바꿔 주세요.
