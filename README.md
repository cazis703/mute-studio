# 뮤트 스튜디오 (Mute Studio) — 톤 룩북

무료 사진 노란기 제거 · 1클릭 그레이·블랙 톤 룩북 — **100% 브라우저(클라이언트) 내 처리**, 서버 업로드 없음.

- 라이브: https://mute-studio.vercel.app
- 저장소: https://github.com/cazis703/mute-studio
- 광고: Google AdSense / Kakao AdFit 게재 준비 완료 (슬롯 2곳 + `ads.txt` 템플릿)

## 구조

```
index.html           단일 페이지 앱 (스타일 + 캔버스 톤 파이프라인 + 룩북 + 실시간 카메라 + 안내 콘텐츠)
manifest.json        PWA 매니페스트 (standalone · #111111 · icon-192/512)
sw.js                app-shell Service Worker (network-first → offline cache fallback)
icon-192.png         PWA 아이콘 192×192 (무채색 미니멀 카메라)
icon-512.png         PWA 아이콘 512×512
apple-touch-icon.png iOS 홈 화면 아이콘 180×180
sample.jpg           기본 예시 사진 (1200×800 — 따뜻한 조명의 매트 블랙 오브제, 노란기 제거 전후 비교용)
og-image.png         1200×630 Open Graph / Twitter 카드 이미지
robots.txt           검색 크롤러 허용 + sitemap 위치
sitemap.xml          사이트맵
ads.txt              AdSense 게시자 ID 템플릿 (승인 후 한 줄만 채우면 됨)
```

## PWA (홈 화면에 앱처럼 설치)

- `<head>`에 `manifest.json`, `apple-touch-icon`, `apple-mobile-web-app-capable`,
  `apple-mobile-web-app-status-bar-style: black-translucent`, `apple-mobile-web-app-title: 뮤트스튜디오`, `theme-color`를 넣었습니다.
- `sw.js`는 **앱 셸**(`/`, `/index.html`, `/manifest.json`, 아이콘 3종, `/sample.jpg`)만 캐시하는 가벼운
  Service Worker입니다. 네트워크 우선(network-first)이라 새 배포가 바로 반영되고, 오프라인일 때만 캐시로 폴백합니다.
  캐시는 `sw.js`의 `CACHE_VERSION`을 올리면 다음 배포에서 자동으로 비워집니다.
- 등록 스크립트는 `<!-- [WEB ONLY START] -->` 블록 안에 있어(https·localhost에서만) 미니앱 판본에는 들어가지 않습니다.
- 설치는 아이폰 Safari → 공유 → **홈 화면에 추가**, 안드로이드 Chrome → 메뉴 → **홈 화면에 추가**(또는 설치).

## 실시간 흑백 카메라 모드 (`[편집]` / `[카메라]` 탭)

- 헤더 가운데의 모노톤 세그먼트 탭으로 편집 화면과 카메라 화면을 오갑니다.
- 카메라 화면에 들어가면 `getUserMedia({ video: { facingMode, width/height ideal 1920 }, audio: false })`로
  카메라를 열어 **저해상도 캔버스(긴 변 480px, ~30fps)** 로 실시간 미리보기를 그립니다. 선택한 12종 톤의
  실제 보정 파이프라인을 그대로 쓰되(샤프닝만 미리보기에서 생략), **셔터를 누르면 비디오 원본 프레임을
  고해상도로 잘라(비율 중앙 크롭) 톤·그레인·비네트·타임스탬프를 합성한 JPEG(품질 0.94)** 을 만듭니다.
- **비율**: `1:1` · `4:5` · `3:4` · `16:9` (인스타 피드용 중앙 크롭 미리보기).
- **뷰파인더 HUD**: 상단에 옅은 모노톤 스튜디오 라벨(`● MONO | 선택한 톤`)과 비율·카메라 방향(`1:1 · 후면`)만
  은은하게. 상태 점은 카메라가 살아 있을 때만 숨 쉬듯 밝아집니다(`.cam-live`).
- **톤 목록**: 카메라 탭의 12톤은 작은 원형 프리뷰 스와치(톤 카드 썸네일의 중앙 정사각 크롭) + 이름 + 한 줄 설명의
  한 줄짜리 리스트이고, 지금 고른 톤만 깔끔한 반전 바(`var(--paper)`)로 강조됩니다.
- **옵션**: 비네트 0~100%, 필름 그레인 OFF/약/강, 타임스탬프(아래), 전면↔후면 전환(전면은 뷰파인더 미러링,
  저장본도 미리보기와 똑같이 좌우반전해 저장).
- **셔터**: 짧은 플래시 효과 뒤 촬영 → 프리뷰 시트의 `다시 찍기` / `편집기로 열기`(촬영 원본+선택 톤을 편집
  화면으로 이동) / `사진 저장`(`navigator.canShare({ files })` 지원 시 iOS 공유 시트 → '이미지 저장', 미지원 시
  `<a download>` JPEG 다운로드).
- **폴백**: 카메라 권한 거부·미지원 브라우저·인앱 WebView(피클 미니앱 포함)에서는 깔끔한 안내와 함께
  `<input type="file" accept="image/*" capture="environment">` **기본 카메라로 촬영** 버튼을 보여 주고,
  촬영한 사진을 선택한 톤으로 편집 화면에 바로 불러옵니다. `다시 시도` 버튼도 함께 제공됩니다.
- `[편집]`으로 돌아가거나 `pagehide`/`beforeunload` 시 `stream.getTracks().forEach(t => t.stop())`로
  카메라 트랙을 반드시 정지합니다.

## 옛날 카메라 타임스탬프 (편집 · 카메라 공용)

- **포맷**: `OFF` / `날짜만`(`'26 12 22`) / `날짜 + 시간`(`'26 12 22  19:44`, 24시간제 HH:mm).
- **스타일**: `필름 오렌지`(따뜻한 앰버 쿼츠 LED 글로우, 기본) · `빈티지 옐로우`(은은한 호박색) · `모노 화이트`(무채색 미니멀).
- **위치**: 우하단(기본) · 좌하단 · 우상단 · 좌상단 / **크기**: 사진 짧은 변(`min(w,h)`) 대비 글자 높이 —
  `작게` 1.95% · `보통` 2.6%(800px 기준 약 21px) · `크게` 3.6%.
- **렌더러**: 외부 폰트 없이 캔버스에 직접 그리는 정통 벡터 **7세그먼트(7-segment) 쿼츠** — 양끝이 뾰족한 6각형
  마디(`tsBar`)가 미세한 틈(gap)으로 분리되고, 마디 두께는 글자 높이의 약 0.108로 가늘고 날렵합니다.
  위쪽이 오른쪽으로 살짝 기운 기울기(tan 0.06, 약 3.4°). 지원 문자: 숫자 `0~9`, `'`, `:`, 공백.
  경로(`Path2D`)는 문자열별로 캐시해 뷰파인더 30fps에서도 가볍습니다.
- **발광(halation) 3패스**: 넓은 번짐(`shadowBlur` 1.05H) → 중간 앰버 → 밝은 코어(두께 0.66배) + 밝은 배경 대비용
  옅은 어두운 그림자 1패스. 스타일별 색은 `TS_STYLES`의 `passes` 배열(필름 오렌지 · 빈티지 옐로우 · 모노 화이트).
- **여백**: 글자 높이에 비례(아래 1.06H · 옆 2.05H)해 작은 스탬프가 사진 모서리에 단정하게 붙습니다.
- **날짜·시간**: `<input type="datetime-local">`로 직접 지정 가능, 비우면 현재 시각(카메라에서는 찍는 순간, 편집에서는 현재).
- 카메라 뷰파인더 위에 실시간으로 같은 비율로 표시되고, 셔터 저장본·편집 화면· 저장· 전체 ZIP 내보내기에도
  같은 옵션이 합성됩니다. 편집 스테이지에서 타임스탬프가 아래쪽에 켜지면 하단 비교 버튼 줄을 스탬프 높이만큼
  정확히 올려(`--ts-lift`, `syncTsLift()`) 가리지 않게 합니다.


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
