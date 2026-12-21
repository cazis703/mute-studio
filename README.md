# 뮤트 스튜디오 (Mute Studio) — 톤 룩북

무료 사진 노란기 제거 · 1클릭 그레이·블랙 톤 룩북 — **100% 브라우저(클라이언트) 내 처리**, 서버 업로드 없음.

- 라이브: https://mute-studio.vercel.app
- 저장소: https://github.com/cazis703/mute-studio
- 광고: Google AdSense / Kakao AdFit 게재 준비 완료 (슬롯 2곳 + `ads.txt` 템플릿)

## 구조

```
index.html     단일 페이지 앱 (스타일 + 캔버스 톤 파이프라인 + 룩북 + 안내 콘텐츠)
sample.jpg     기본 예시 사진 (1200×800 — 따뜻한 조명의 매트 블랙 오브제, 노란기 제거 전후 비교용)
og-image.png   1200×630 Open Graph / Twitter 카드 이미지
robots.txt     검색 크롤러 허용 + sitemap 위치
sitemap.xml    사이트맵
ads.txt        AdSense 게시자 ID 템플릿 (승인 후 한 줄만 채우면 됨)
```

## 기능 (톤 룩북)

- **기본 예시 사진**: 페이지를 열면 바로 예시 사진(sample.jpg)에 톤이 입혀진 상태로 시작합니다.
  (이미지를 불러오지 못하면 캔버스에 그린 대체 예시로 자동 전환)
- **톤 룩북 12종**: 이름을 가진 그레이·블랙 톤 12가지가 **실제 이미지 썸네일 카드**로 보입니다.
  - 그레이 톤(6): 뮤트 스톤(Mute Stone) · 어반 쿨 그레이(Cool Ash) · 도쿄 콘크리트(Concrete) ·
    실버 포그(Silver Fog) · 스모크 슬레이트(Smoke Slate) · 린넨 뉴트럴(Linen Neutral)
  - 블랙 · 모노(6): 딥 매트 블랙(Deep Matte) · 옵시디언 크롬(Obsidian) · 차콜 에스프레소(Charcoal) ·
    모노 필름(Mono Film) · 크리스프 클리어(Crisp Clear) · 벨벳 로우키(Velvet Low-Key)
- **내 사진으로 바뀌는 카드**: 사진을 올리면 12개 카드의 썸네일이 240×180 오프스크린 캔버스로
  다시 렌더링되어 모두 내 사진으로 바뀝니다. 카드를 누르면 메인 화면에 그 톤이 즉시 적용됩니다.
- **분류 필터**: 전체 / 그레이 톤 / 블랙 · 모노
- **전후 비교**: 반반 비교(가운데 세로선 + 좌우 화살표가 있는 원형 드래그 레버, `ew-resize`,
  터치 드래그, BEFORE / AFTER 모노스페이스 라벨) · 원본 꾹 비교 · 반반 비교 버튼은
  `ON`/`OFF` 라벨이 스위치 트랙 안에 들어간 일체형 스위치(켜면 `ON ●`, 끄면 `● OFF`, 노브가 좌우로 슬라이드)로 켜고 끔이 바로 보입니다.
- **PC 워크스페이스 (≥900px)**: 왼쪽은 높이가 고정된(`clamp(460px, 58dvh, 580px)`) 미리보기 스테이지
  (`contain` 맞춤 — 세로/가로 컷을 바꿔도 레이아웃이 1px도 움직이지 않음, sticky), 오른쪽은
  **배치 바(컷 썸네일 스트립 + 전체 ZIP + 전체 비우기) → 톤 룩북 12카드 → 선택한 톤 설명 + 세부 수치 미세 조정**
  순서의 고정 워크스페이스입니다(≥1200px에서는 톤 룩북과 톤 설명 패널이 2컬럼, 패널은 sticky).
  모바일(≤899px)은 스테이지 → 배치 바(2장 이상) → 톤 룩북 → 톤 설명·비네트·세부 수치 순서로 쌓입니다.
- **선택한 톤 설명**: 톤 카드를 누르면 오른쪽 패널 맨 위에 톤 이름(한글/영문) · 번호 · 그룹과
  한 줄 설명(예: 뮤트 스톤 → "노란기 95% 제거한 정석 무채색 스튜디오")이 즉시 바뀝니다.
- **세부 수치 미세 조정**: 톤 설명 아래에 탈색 강도 · 밝기 · 대비 · 선명도 · 수평 슬라이더가
  들어 있고, PC(≥1200px)에서는 기본 펼침, 모바일에서는 접힌 `<details>`로 시작합니다.
- **비네트(Vignette)**: 톤 설명 아래 0~100% 강도 슬라이더. 톤 카드를 누르면
  그 톤의 기본 비네트 값으로 맞춰지고, 실시간 미리보기(반반·원본 꾹 비교)와 저장·ZIP 모두에
  같은 값이 적용됩니다.
- **다크 / 라이트 테마**: 헤더의 `다크`/`라이트` 토글(`html[data-theme="light"]` CSS 변수)로
  전체 화면 테마를 바꾸며, 선택은 `localStorage.mute_studio_theme`에 기억됩니다(기본 다크).
- **개인정보 안내**: 헤더 아래 상시 경고 배너(오른쪽 끝 `안내` 버튼으로 언제든 다시 열기) +
  첫 방문 안내 팝업("안녕하세요, 뮤트 스튜디오입니다." 인사·소개 + 주의사항 2가지, `다시 보지 않기` 체크 /
  `확인`, `localStorage.mute_studio_intro_hide` · `sessionStorage.mute_studio_intro_seen`).
  `확인`을 누르면 카드가 상단 `안내` 버튼으로 축소 이동(약 420ms)한 뒤 그 아래에
  "이 안내를 여기서 다시 볼 수 있어요" 툴팁이 떠서 약 3.5초 후 페이드아웃(클릭 시 즉시 닫힘)됩니다.
- **광고 슬롯**: 코드는 그대로 두고 `.ad-slot`에 `hidden` 속성으로 잠시 숨김 처리했습니다
  (다시 켜려면 `hidden`만 제거).
- **여러 컷 일괄 보정 & ZIP**: `<input id="fileInput" multiple>`와 드래그앤드롭으로 여러 장을
  한 번에 올립니다(최대 50장). 2장 이상이면 PC에서는 오른쪽 워크스페이스 맨 위, 모바일에서는
  미리보기 아래에 모노크롬 썸네일 스트립(컷 전환 · 빼기 · 사진 추가 · 전체 비우기)이 나타나고, 고른 톤과 비네트가 모든 컷에 함께 적용됩니다.
  스트립과 페이지의 스크롤바는 6px 둥근 모노크롬 커스텀 스타일(다크 `rgba(255,255,255,0.22)` · 라이트 `rgba(0,0,0,0.2)`, 화살표 없음, `scrollbar-width: thin` 폴백).
  `현재 컷 저장`(JPG)과 `전체 ZIP 다운로드 (N장)`을 제공하며, ZIP은 외부 라이브러리 없이
  내장 ZIP 생성기(Store + CRC32, UTF-8 파일명)로 만들어 오프라인·인앱에서도 동작합니다.
- **저장**: 긴 변 최대 1400px, JPG(품질 0.94), 워터마크 없음. 파일명 `mute-studio-<tone>-<timestamp>.jpg`
  (여러 컷일 때 현재 컷은 `mute-studio-<tone>-01.jpg`, ZIP은 `mute-studio-<tone>-Ncut.zip`)
- UI 전체가 이모지 없는 모노크롬 에디토리얼 스타일입니다 (헤어라인 구분선, 모노스페이스 라벨, 1.5px 스트로크 SVG 아이콘).

## 미니앱 판본

`miniapps/mute-studio/index.html` 은 이 파일에서 웹 전용 블록(`<!-- [WEB ONLY START] -->` … `<!-- [WEB ONLY END] -->`,
`/* [WEB ONLY CSS START] */` … `/* [WEB ONLY CSS END] */`)을 제거하고 `data-wide` 와
`IS_MINI_APP = true`(동기 `toDataURL` 저장)를 적용한 판본입니다. `sample.jpg` 도 같은 폴더에 둡니다.

> `work/mute-studio-web/index.html` 을 고친 뒤에는 미니앱 판본도 같은 규칙으로 다시 만들어 주세요.

## 광고 코드 넣는 법

`index.html` 안에 `<!-- [광고 슬롯 1 · 상단 배너] -->`, `<!-- [광고 슬롯 2 · 본문 중간] -->` 주석이 있습니다.
각 주석 바로 아래 `.ad-placeholder` div를 지우고 광고 코드를 붙여넣으면 됩니다.
현재 두 `.ad-slot`에는 `hidden` 속성이 붙어 있어 화면에 보이지 않습니다 — 광고 코드를 넣을 때 `hidden`을 지우면 바로 다시 보입니다.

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

- 기준 원본은 피클 미니앱 `miniapps/mute-studio/index.html` 과 같은 소스(`work/mute-studio-web/index.html`)입니다.
- 유입 통계가 필요하면 Vercel 프로젝트 → Analytics 활성화 또는 별도 스크립트를 추가하세요.
