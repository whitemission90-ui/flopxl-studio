# FLOPXL STUDIO — Portfolio (GitHub Pages)

브랜드·상세페이지·영상 스튜디오 **FLOPXL STUDIO (플로픽셀 스튜디오)** 의 고급 포트폴리오 사이트입니다.
모든 작품은 스튜디오가 직접 기획·제작한 **Concept Showcase (2026)** 이며 실제 고객 의뢰 사례가 아닙니다.

- Live: https://whitemission90-ui.github.io/flopxl-studio/
- 문의: intimate@naver.com

## 구조

```
index.html            단일 페이지 (Hero · Works · Studio · Services · Process · FAQ · Contact)
assets/css/style.css  에디토리얼 디자인 시스템 (다크/오프화이트, Instrument Serif + Noto Serif KR + Pretendard + Space Grotesk)
assets/js/data.js     작품 8점 케이스 스터디 데이터 (문제→전략→솔루션→기대효과, 상세페이지 섹션 목 데이터, 필름 컷리스트)
assets/js/main.js     그리드 렌더 · 필터 · 케이스 모달 · 스크롤 리빌 · 메뉴 · 이메일 복사
assets/work/*.webp    작품 이미지 22컷 (원본 PNG는 상위 폴더 assets-originals/)
og/og-cover.jpg       OG 이미지 1200×630
favicon.svg · robots.txt · sitemap.xml · 404.html · .nojekyll
```

## 로컬 확인

```bash
cd money-making/agency-portfolio/site && python3 -m http.server 8787
# http://localhost:8787
```

## 수정 포인트

- 가격표: `index.html` → `.svc-list` 섹션
- FAQ: `index.html` → `.faq-list`
- 작품 문구·이미지: `assets/js/data.js`
- 연락처: `index.html` 의 `intimate@naver.com` (mailto·복사 버튼 `data-email` 포함)
