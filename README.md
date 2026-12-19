# 뮤트 스튜디오 (Mute Studio)

무료 사진 노란기 제거 · 무채색 스튜디오 보정 웹 앱 — **100% 브라우저(클라이언트) 내 처리**, 서버 업로드 없음.

- 라이브: https://mute-studio.vercel.app
- 저장소: https://github.com/cazis703/mute-studio
- 광고: Google AdSense / Kakao AdFit 게재 준비 완료 (슬롯 2곳 + `ads.txt` 템플릿)

## 구조

```
index.html     단일 페이지 앱 (스타일 + 캔버스 보정 로직 + 안내 콘텐츠)
og-image.png   1200×630 Open Graph / Twitter 카드 이미지
robots.txt     검색 크롤러 허용 + sitemap 위치
sitemap.xml    사이트맵
ads.txt        AdSense 게시자 ID 템플릿 (승인 후 한 줄만 채우면 됨)
```

## 기능

- 🧺 **사진 빨래**: 노란기 빼기(탈색 강도), 배경 밝기, 블랙 깊이·대비, 선명도, 수평 미세 조정 + 프리셋 4종(뮤트 그레이 · 시어리 화이트 · 쨍한 클리어 · 세탁 전 원본)
- 🎨 **배경 바꾸기**: 무신사 그레이 · 시어리 화이트 · 매트 블랙 · 웜 아이보리 · 배경 사진 + 배경 교체 범위 슬라이더
- 원본 꾹 비교 / 반반 비교(드래그), PC 드래그 앤 드롭 업로드
- 저장: 긴 변 최대 1400px, JPG(품질 0.94), 워터마크 없음

## 광고 코드 넣는 법

`index.html` 안에 `<!-- [광고 슬롯 1 · 상단 배너] -->`, `<!-- [광고 슬롯 2 · 본문 중간] -->` 주석이 있습니다.
각 주석 바로 아래 `.ad-placeholder` div를 지우고 광고 코드를 붙여넣으면 됩니다.

### Google AdSense
1. AdSense 승인 후 `index.html` `<head>`에 사이트 확인 스니펫 추가:
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
   ```
2. 광고 슬롯에 `<ins class="adsbygoogle">` 단위 코드 삽입 (주석 예시 참고).
3. `ads.txt`의 주석 처리된 줄을 본인 pub-ID로 채우고 `#` 제거:
   ```
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```

### Kakao AdFit
1. https://adfit.kakao.com 에서 광고 단위 생성 (DAN-XXXXXXXX).
2. 슬롯에 `<ins class="kakao_ad_area">` + `ba.min.js` 스크립트 삽입 (주석 예시 참고).
3. `ads.txt`는 따로 필요 없습니다.

## 수정 → 배포

`main` 브랜치에 `git push` 하면 Vercel이 자동으로 재배포합니다 (약 5초).

```bash
git add -A && git commit -m "..." && git push
```

## 참고

- 기준 원본은 피클 미니앱 `miniapps/mute-studio/index.html` (2탭 버전)이며, 독립 웹 배포를 위해
  미니앱 전용 `prompt:` 링크·`data-wide` 속성·미사용 prop 코드를 제거하고 SEO/OG 메타, 광고 슬롯,
  안내·FAQ·개인정보 섹션을 추가했습니다.
- 유입 통계가 필요하면 Vercel 프로젝트 → Analytics 활성화 또는 별도 스크립트를 추가하세요.
