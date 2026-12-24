<div align="center">

<h1>🍜 찐맛집 판독기</h1>

<p><b>AI 자동화 리뷰·협찬·거짓 후기에 그만 속자!</b><br>
<sub>공개 후기와 타 플랫폼 평점을 교차 분석해 진짜 맛집만 가려내는 3축 판독기<br>
Pickle 미니앱 스토어 공개 · 2026-12-24 · <code>real-taste-detector</code></sub></p>

<p>
  <img src="https://img.shields.io/badge/HTML_CSS_JS-E03E36?style=for-the-badge&logo=html5&logoColor=white" alt="HTML + CSS + JS" height="26">
  <img src="https://img.shields.io/badge/Zero_Backend-1C1917?style=for-the-badge" alt="Zero Backend" height="26">
  <img src="https://img.shields.io/badge/Pickle_Store-Published-0D9468?style=for-the-badge" alt="Pickle Store Published" height="26">
</p>

</div>

---

## 📱 미리보기

<table>
  <tr>
    <td align="center"><img src="../assets/real-taste-detector-1.png" width="230" alt="찐맛집 판독기 판독 리포트 — 원형 신뢰도 게이지와 3축 점수판"></td>
    <td align="center"><img src="../assets/real-taste-detector-2.png" width="230" alt="찐맛집 판독기 나란히 비교"></td>
    <td align="center"><img src="../assets/real-taste-detector-3.png" width="230" alt="찐맛집 판독기 가게 분석 — 새 가게 판독 요청"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>판독 리포트</b> — 원형 신뢰도 게이지 · 3축 점수판</sub></td>
    <td align="center"><sub><b>나란히 비교</b> — 두 가게의 3축 점수 · 장단점</sub></td>
    <td align="center"><sub><b>가게 분석</b> — 새 가게 판독 요청 (<code>rt_pending_name</code> 자동 저장)</sub></td>
  </tr>
</table>

<sub>스크린샷은 앱에 내장된 가상 예시 데이터(연남 솔잎칼국수 · 성수 버터베이글 · 강남 네온포차)로 렌더링한 화면입니다. 실제 사용자 기록은 포함되어 있지 않습니다.</sub>

---

## 기획 배경

원고료·체험단·리뷰 이벤트 거품이 낀 후기가 넘치는 시대에, **“이 가게 리뷰는 진짜일까?”**를 한눈에 확인할 방법이 필요했습니다.
공개 검색 표본에서 뽑아낸 신호 — 협찬·이벤트 문구, 내돈내산·순수 후기, 재방문·단골 언급 — 를 **3축 점수**로 쪼개 보여 주고, 진짜 맛집을 가려냅니다.

> ⚠️ 모든 결과는 **공개 검색 표본 기준 추정치**입니다. 100% 전수조사가 아니며, 실제 방문 경험과 다를 수 있습니다. (화면에도 같은 문구를 함께 안내합니다.)

## 문제 해결

- **리뷰가 다 비슷하게 최고라고만 한다** → `원형 신뢰도 게이지` + `3축 점수판`으로 쪼개서 보기
- **숨은 협찬이 몇 건인지 모르겠다** → 협찬·이벤트 건수 vs 내돈내산·순수 후기 건수 비교
- **가본 곳이 내 예상과 맞았나?** → 찜·다녀옴·내 별점과 `적중률 배지`
- **친구에게 어떻게 말하지?** → `공유 요약 박스`로 한 장 요약 복사
- **두 가게 중 어디가 나을까?** → `나란히 비교`로 3축 점수·장단점 비교
- **새로 생긴 가게는 없나?** → `새 가게 판독 요청` → 이름을 적으면 `rt_pending_name`에 자동 저장

## 핵심 기능

- 🎯 **원형 신뢰도 게이지** — 가게별 종합 신뢰도(**찐리뷰 추정 %**)를 원형 게이지로 표시.
- 📊 **3축 점수판** — **협찬 청정도** / **거품 없음** / **재방문·교차** 세 축으로 후기를 검증하고, `내돈내산·순수` · `재방문·단골` · `협찬·이벤트` 건수를 함께 보여 줍니다.
- 🔎 **검색·정렬·필터** — 가게명·지역·메뉴 검색, 최신순·찐리뷰순·협찬낮은순 정렬, 전체·찐맛집 유력·반반·주의·협찬 높음·찜한 곳·다녀옴 필터.
- ⭐ **찜 / 다녀옴 / 내 별점 1~5점 · 적중률 배지** — 별점을 남기면 상단에 `적중률 n% (n곳)` 배지가 떠서 내 판독이 실제 방문과 얼마나 맞았는지 보여 줍니다.
- 🗺️ **내장 Google 지도 핀** — 좌표가 있는 가게는 `embed/googlemap` 지도로 위치를 바로 확인.
- 📋 **공유 요약 박스** — 가게 이름·판정·3축 점수·추천 메뉴·체크 포인트를 한 장의 요약으로 복사.
- ⚖️ **나란히 비교** — 두 가게의 판정, 찐리뷰 추정, 3축 점수, 표본 수, 칭찬 메뉴, 솔직 단점을 나란히 비교.
- ✍️ **새 가게 판독 요청** — 가게 이름과 링크를 적으면 `rt_pending_name` · `rt_pending_link`에 자동 저장되고, 복사용 요청 문장이 만들어집니다(`피클에게 가게 분석 맡기기`).
- ➕ **직접 판독 기록 추가** — 내가 조사한 가게를 리포트에 직접 저장.
- 🏷️ **예시 배지** — 처음 열었을 때 보이는 내장 데모 리포트에는 `예시` 배지가 붙습니다.

## 사용 흐름

```text
판독 리포트 → 찜·다녀옴·내 별점 → 공유 요약 / 나란히 비교 → 새 가게 판독 요청 → 직접 기록 추가
```

1. **판독 리포트** — 원형 신뢰도 게이지, 3축 점수, 공통 칭찬 메뉴, 솔직한 단점 확인
2. **내 기록** — `찜` / `다녀옴` 표시, 내 별점 1~5점, 내 한 줄 평 메모(자동 저장)
3. **공유·비교** — `공유 요약` 복사, **나란히 비교** 탭에서 두 가게 비교
4. **새 가게 요청** — **가게 분석** 탭에서 가게 이름 입력 → `rt_pending_name` 자동 저장 → `피클에게 가게 분석 맡기기`
5. **직접 기록** — 내가 조사한 결과는 **직접 판독 기록 추가**로 리포트에 저장

## 저장 키

| 키 | 의미 |
| --- | --- |
| `rt_ids` | 리포트의 가게 id 목록 (최신순) |
| `rt_item_<id>` | 가게 판독 항목 JSON (`name`, `area`, `adPct`, `realPct`, `samples`, `verdict`, `verdictLabel`, `scores`, `praised`, `cons`, `signals`, `note`, `lat`, `lng`, `mapUrl`) |
| `rt_my_<id>` | 내 표시·별점·메모 (`status`, `rating`, `memo`) |
| `rt_pending_name`, `rt_pending_link` | 새 가게 판독 요청 |

## 기술 메모

- `index.html` + `style.css` + `app.js` — 마크업·스타일·스크립트를 분리한 무빌드 · 무외부 의존성 정적 웹 구조입니다. 외부 빌드 없이 바로 열 수 있습니다.
- 모든 기록은 브라우저 `localStorage`에만 저장됩니다. 서버도 외부 API도 없습니다.
- 모바일 우선 UI: `viewport-fit=cover` · `env(safe-area-inset-bottom)` 대응.
- 외부 스크립트·스타일시트·웹폰트 파일을 불러오지 않습니다.

## 실행 방법

```text
real-taste-detector/index.html    # 브라우저에서 열기 (또는 GitHub Pages 등 정적 호스팅)
real-taste-detector/style.css     # 스타일 (index.html과 같은 폴더에 유지)
real-taste-detector/app.js        # 스크립트 (index.html과 같은 폴더에 유지)
```

## Pickle 스토어

- 2026-12-24 스토어 공개
- 미니앱 ID: `e028ad2a-04d4-4384-8246-802d13d2fa8c`
