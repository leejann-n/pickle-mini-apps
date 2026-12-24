const DATA = {"scenarios": [{"id": "hair", "cat": "생활·예약", "title": "미용실 예약 변경", "role": "미용실 직원", "short": "미용실 직원", "opening": "안녕하세요, 예약한 시간 좀 바꾸려고 연락드렸어요.", "tips": ["원래 예약 날짜·시간과 바꿀 시간을 같이 말하면 빨라요.", "안 된다고 하면 '그럼 가장 빠른 시간은 언제인가요?'로 물어보세요."], "fields": ["이름", "원래 예약", "원하는 시간"], "qs": ["\"성함이 어떻게 되세요?\" → 이름과 원래 예약 시간 말하기", "\"그 시간은 꽉 찼는데요?\" → \"그럼 가장 빠른 시간은 언제인가요?\""], "closing": "네, 변경 감사합니다! 그때 뵐게요. 수고하세요!"}, {"id": "food", "cat": "생활·예약", "title": "식당 예약하기", "role": "식당 사장님", "short": "식당 사장님", "opening": "안녕하세요, 이번 주 토요일 저녁 2명 예약 가능할까요?", "tips": ["인원, 날짜, 시간, 주차 여부를 한 번에 확인하세요.", "창가·조용한 자리 요청은 마지막에 덧붙이면 편해요."], "fields": ["날짜·시간", "인원", "요청 사항"], "qs": ["\"몇 분이세요? 성함은요?\" → 인원·이름·연락처 차례로 말하기", "\"주차 필요하신가요?\" → 대중교통/차량 여부 바로 답하기"], "closing": "알겠습니다! 토요일에 뵙겠습니다. 감사합니다!"}, {"id": "cake", "cat": "생활·예약", "title": "케이크 픽업 주문", "role": "빵집 직원", "short": "빵집 직원", "opening": "안녕하세요, 이번 주 금요일 케이크 예약 주문하려고요.", "tips": ["사이즈, 맛, 문구, 픽업 시간을 메모해 두고 읽으세요.", "결제는 선입금인지 현장 결제인지 꼭 확인하세요."], "fields": ["케이크 종류", "문구", "픽업 날짜·시간"], "qs": ["\"원하시는 문구 있으세요?\" → 메모해 둔 문구 천천히 읽어 주기", "\"선입금 가능하실까요?\" → 입금 계좌 문자로 부탁하기"], "closing": "네, 확인 감사합니다! 금요일에 찾으러 갈게요!"}, {"id": "miss", "cat": "배달·환불", "title": "배달 누락 문의", "role": "음식점 사장님", "short": "음식점 사장님", "opening": "안녕하세요, 방금 배달받았는데 메뉴 하나가 빠졌어요.", "tips": ["앱 주문번호나 주소를 준비해 두세요.", "재배달 vs 부분 환불 중 원하는 쪽을 분명히 말해요."], "fields": ["누락 메뉴", "주소(동/호)", "원하는 처리"], "qs": ["\"주문번호나 주소 불러 주시겠어요?\" → 동·호수와 빠진 메뉴 말하기", "\"재배달해 드릴까요, 환불해 드릴까요?\" → 원하는 쪽 하나 고르기"], "closing": "빠르게 확인해 주셔서 감사합니다. 부탁드릴게요!"}, {"id": "parcel", "cat": "배달·환불", "title": "택배 분실 확인", "role": "택배 상담원", "short": "택배 상담원", "opening": "안녕하세요, 배송 완료로 뜨는데 물건이 안 와서요.", "tips": ["운송장 번호 끝 4자리와 배송 완료 시각을 먼저 준비해요.", "확인 후 문자나 콜백 받을 번호를 다시 짚어 주세요."], "fields": ["운송장 번호", "수령인 이름", "배송지"], "qs": ["\"운송장 번호 끝 4자리가요?\" → 메모 보고 천천히 불러 주기", "\"문 앞이나 경비실 확인하셨나요?\" → 확인한 곳만 간단히 답하기"], "closing": "확인되시면 연락 부탁드립니다. 감사합니다!"}, {"id": "used", "cat": "배달·환불", "title": "중고거래 취소 양해", "role": "거래 상대방", "short": "거래 상대방", "opening": "죄송한데, 오늘 직거래 일정이 생겨서 취소해야 할 것 같아요.", "tips": ["변명을 길게 하기보다 사과 + 빠른 사실 전달이 덜 불편해요.", "다음 가능 날짜를 제안하면 훨씬 부드러워요."], "fields": ["상품명", "원래 약속", "대안 시간"], "qs": ["\"벌써 출발 준비했는데...\" → \"정말 죄송합니다, 갑작스럽게 일정이 생겨서요.\"", "\"다음엔 언제 가능하세요?\" → 가능한 요일·시간대 하나 제안하기"], "closing": "번거롭게 해 드려 죄송해요. 감사합니다, 들어가세요!"}, {"id": "net", "cat": "배달·환불", "title": "인터넷 고장 접수", "role": "통신사 상담원", "short": "통신사 상담원", "opening": "안녕하세요, 어제부터 와이파이가 계속 끊겨서 전화했어요.", "tips": ["공유기 불빛 색깔과 재부팅 여부를 미리 확인해 두면 빨라요.", "기사 방문이 필요하면 가능한 시간대를 미리 정해요."], "fields": ["가입자 이름", "불빛 상태", "방문 가능 시간"], "qs": ["\"가입자 성함과 생년월일은요?\" → 미리 준비해 둔 정보 천천히 말하기", "\"모뎀 껐다 켜 보셨어요?\" → 해 본 조치와 현재 불빛 색 말하기"], "closing": "네, 안내 감사합니다! 방문 전 연락 부탁드릴게요."}, {"id": "lost", "cat": "생활·예약", "title": "분실물 찾기 문의", "role": "버스 회사 직원", "short": "버스 회사 직원", "opening": "안녕하세요, 어제 탄 버스에 물건을 두고 내린 것 같아서요.", "tips": ["버스 번호, 탑승·하차 정류장, 시간대를 적고 말하세요.", "물건 특징(색상·브랜드)을 짧고 정확하게 설명해요."], "fields": ["버스·시간대", "하차 정류장", "물건 특징"], "qs": ["\"몇 시쯤 어디서 내리셨어요?\" → 버스 번호·하차 정류장·시간대 말하기", "\"물건 색깔이나 특징이요?\" → 짧고 눈에 띄는 특징부터 말하기"], "closing": "바쁘신데 확인해 주셔서 감사합니다. 수고하세요!"}, {"id": "dentist", "cat": "병원·관공서", "title": "치과 예약 취소·변경", "role": "치과 접수 직원", "short": "치과 접수 직원", "opening": "안녕하세요, 내일 예약된 진료 취소(변경)하려고 전화드렸어요.", "tips": ["생년월일을 물어볼 수 있으니 준비하세요.", "변경할 날짜가 정해졌으면 바로 물어보고 메모해요."], "fields": ["이름", "기존 예약", "희망 날짜"], "qs": ["\"성함과 생년월일 말씀해 주세요.\" → 차분하게 차례로 말하기", "\"다른 날짜로 잡아 드릴까요?\" → 희망 날짜·오전/오후 말하기"], "closing": "네, 처리 감사합니다! 좋은 하루 보내세요."}, {"id": "clinic", "cat": "병원·관공서", "title": "병원 진료·대기 문의", "role": "병원 접수 직원", "short": "병원 접수 직원", "opening": "안녕하세요, 오늘 오후에 진료 보러 가려는데 예약이 필요할까요?", "tips": ["점심시간·접수 마감 시간과 주차 여부를 같이 확인하세요.", "증상을 한 줄로 짧게 말해 주면 안내가 정확해져요."], "fields": ["증상 한 줄", "방문 희망 시간", "확인할 것"], "qs": ["\"어디가 불편하세요?\" → 증상 한 줄로 짧게 말하기", "\"오후 몇 시쯤 오실 수 있어요?\" → 접수 마감 전 시간 확인하기"], "closing": "알겠습니다, 안내 감사합니다! 이따 방문할게요."}, {"id": "pharm", "cat": "병원·관공서", "title": "약국 재고 확인", "role": "약사", "short": "약사", "opening": "안녕하세요, 혹시 처방약(상비약) 재고 있는지 여쭤볼 수 있을까요?", "tips": ["약 이름을 정확히 적어 두고 천천히 읽어 주세요.", "없으면 주문 가능 날짜나 주변 추천 약국을 물어봐요."], "fields": ["약 이름", "수량", "방문 예정 시간"], "qs": ["\"정확한 약 이름이 뭐예요?\" → 처방전이나 메모 보고 한 글자씩 읽기", "\"몇 통 필요하세요?\" → 필요한 수량과 방문 예정 시간 말하기"], "closing": "확인 감사합니다! 잠시 뒤에 들를게요."}, {"id": "gov", "cat": "병원·관공서", "title": "주민센터 서류 문의", "role": "주민센터 직원", "short": "주민센터 직원", "opening": "안녕하세요, 서류 발급하러 가기 전에 준비물 좀 여쭤볼게요.", "tips": ["신분증·대리인 여부·수수료를 한 번에 체크해요.", "점심 교대 시간에도 발급되는지 같이 물어보세요."], "fields": ["필요한 서류", "방문 예정일", "궁금한 점"], "qs": ["\"어떤 서류 발급하시나요?\" → 서류 이름과 제출 용도 말하기", "\"본인이 직접 오시나요?\" → 본인/대리인 여부 확인하기"], "closing": "네, 자세히 알려 주셔서 감사합니다. 수고하세요!"}, {"id": "sick", "cat": "학교·직장", "title": "병가·지각 연락", "role": "팀장님", "short": "팀장님", "opening": "팀장님, 안녕하세요. 죄송한데 오늘 오전에 컨디션이 안 좋아서 연락드렸어요.", "tips": ["사유 → 예상 복귀/출근 시간 → 급한 업무 인계 순서로 말해요.", "통화 후 메신저로 한 번 더 짧게 남겨 두면 완벽해요."], "fields": ["사유 한 줄", "예상 시간", "급한 업무"], "qs": ["\"어느 정도 안 좋으신 거예요?\" → 병원 방문 여부·증상 짧게 말하기", "\"오늘 급한 업무는요?\" → 공유할 파일이나 담당자 말씀드리기"], "closing": "배려해 주셔서 감사합니다. 다녀와서 바로 보고드릴게요!"}, {"id": "home", "cat": "생활·예약", "title": "집 보러 가기 문의", "role": "부동산 중개인", "short": "부동산 중개인", "opening": "안녕하세요, 올려 주신 매물 보고 연락드렸어요. 집 볼 수 있을까요?", "tips": ["보증금·관리비 포함 항목·입주 가능일을 꼭 확인하세요.", "말이 빠르면 '잠깐만요, 메모 좀 할게요'라고 말해도 돼요."], "fields": ["매물 위치", "방문 가능 시간", "확인할 조건"], "qs": ["\"언제쯤 입주 생각하세요?\" → 희망 입주 시기·보증금 범위 말하기", "\"오늘 몇 시가 편하세요?\" → 확실한 시간 1~2개 제안하기"], "closing": "네, 그때 건물 앞에서 뵐게요! 감사합니다."}, {"id": "client", "cat": "학교·직장", "title": "거래처 일정 리마인드", "role": "거래처 담당자", "short": "거래처 담당자", "opening": "안녕하세요, 지난번 말씀드린 자료 일정 확인차 연락드렸어요.", "tips": ["감정 빼고 '언제까지 주실 수 있을지' 날짜만 분명히 확인해요.", "통화 끝엔 '오늘 중으로 메일 한 번 더 드릴게요'로 마무리해요."], "fields": ["확인할 자료", "희망 마감일", "전달 방법"], "qs": ["\"조금만 더 시간 주실 수 있을까요?\" → \"그럼 내일 오전까지는 가능하실까요?\"", "\"어디로 보내 드리면 돼요?\" → 받을 메일/채널 한 번 더 짚기"], "closing": "확인 감사합니다! 내용 정리해서 메일로 한 번 더 드릴게요."}, {"id": "bank", "cat": "병원·관공서", "title": "은행·카드 상담", "role": "은행 상담원", "short": "은행 상담원", "opening": "안녕하세요, 카드 이용(한도·재발급) 관련해서 확인 좀 하려고요.", "tips": ["생년월일·카드 끝 4자리처럼 본인확인 정보를 미리 적어 두세요.", "상담사 말이 빠르면 '천천히 한 번만 다시 말씀해 주실까요?' 해도 돼요."], "fields": ["문의 내용", "카드 끝 4자리", "확인할 조건"], "qs": ["\"어떤 업무로 연락 주셨어요?\" → 한도/분실/재발급 중 한 단어로 말하기", "\"본인 확인을 위해 생년월일은요?\" → 메모 보며 차분히 답하기"], "closing": "자세히 안내해 주셔서 감사합니다! 수고하세요."}, {"id": "insur", "cat": "병원·관공서", "title": "보험금 서류 문의", "role": "보험사 상담원", "short": "보험사 상담원", "opening": "안녕하세요, 병원 다녀온 건으로 보험금 청구 서류 여쭤보려고요.", "tips": ["진료 날짜·병원 이름·진료 내용을 한 줄로 메모해 두면 편해요.", "필요한 서류 이름은 꼭 받아 적고 마지막에 복창해 보세요."], "fields": ["진료 날짜", "병원·증상", "메모할 서류"], "qs": ["\"진료받으신 항목이 어떻게 되세요?\" → 통원/입원·진료과 말하기", "\"영수증과 세부내역서 준비하셨어요?\" → 있는 서류만 솔직히 답하기"], "closing": "네, 알려 주신 서류 챙겨서 앱으로 접수할게요. 감사합니다!"}, {"id": "interview", "cat": "학교·직장", "title": "면접 일정 조율", "role": "채용 담당자", "short": "채용 담당자", "opening": "안녕하세요, 지원한 ○○입니다. 안내 주신 면접 일정 조율차 연락드렸어요.", "tips": ["안 되는 이유를 길게 설명하기보다 '가능한 대안 날짜 2개'를 바로 제시해요.", "장소·복장·소요 시간을 마지막에 한 번 더 확인하세요."], "fields": ["지원 직무", "불가한 일정", "가능한 시간 2개"], "qs": ["\"그럼 언제 가능하실까요?\" → 미리 정해 둔 시간 2개 딱 말하기", "\"온라인과 대면 중 어떤 걸로요?\" → 안내받은 형식 재확인하기"], "closing": "조율해 주셔서 감사합니다! 면접 때 뵙겠습니다."}, {"id": "landlord", "cat": "생활·예약", "title": "집주인·관리실 수리", "role": "집주인·관리소장님", "short": "집주인님", "opening": "안녕하세요, ○호 세입자입니다. 집 안에 수리가 필요한 곳이 있어서 연락드렸어요.", "tips": ["어디가 언제부터 어떤 상태인지 사실만 간단히 설명해요.", "사진·영상은 통화 직후 문자로 보내 드린다고 하면 훨씬 깔끔해요."], "fields": ["호수", "고장 부위·증상", "방문 가능 시간"], "qs": ["\"언제부터 그랬어요?\" → 발견한 날짜와 증상 한 줄로 답하기", "\"기사님 언제 오시면 될까요?\" → 평일 저녁/주말 가능 시간 말하기"], "closing": "확인해 주셔서 감사합니다. 사진도 바로 문자로 드릴게요!"}, {"id": "hotel", "cat": "생활·예약", "title": "숙소·항공 예약 변경", "role": "예약센터 직원", "short": "예약센터 직원", "opening": "안녕하세요, 예약해 둔 일정 변경(취소 수수료) 확인하려고 전화드렸어요.", "tips": ["예약 번호와 체크인/출발 날짜를 눈앞에 띄워 두고 거세요.", "수수료가 있는지, 무료 변경 기한이 언제인지 먼저 물어봐요."], "fields": ["예약 번호", "기존 날짜", "바꿀 날짜"], "qs": ["\"예약하신 분 성함과 예약 번호요?\" → 메모 보며 한 글자씩 읽기", "\"변경 시 차액이 발생할 수 있어요.\" → 총액과 취소 기한 확인하기"], "closing": "네, 변경 내용 문자로 부탁드립니다. 감사합니다!"}, {"id": "decline", "cat": "배달·환불", "title": "영업·권유 전화 거절", "role": "영업 상담원", "short": "영업 상담원", "opening": "아, 안녕하세요. 지금 안내받기는 어렵고 필요하지 않아서 괜찮습니다.", "tips": ["이유를 길게 대면 오히려 설득이 길어져요. 짧고 정중하게 '괜찮습니다'만 반복해요.", "바로 끊어도 실례가 아니에요. 인사 한 줄이면 충분합니다!"], "fields": ["한 줄 거절 멘트", "반복할 말", "끊을 타이밍"], "qs": ["\"잠깐 1분만 들어보시면 좋은데요!\" → \"죄송합니다, 정말 괜찮습니다.\"", "\"왜 필요 없으세요?\" → \"지금 이용 계획이 없습니다. 감사합니다.\""], "closing": "네, 안내 감사합니다. 수고하세요! (그리고 바로 종료)"}], "levels": [{"lv": 0, "label": "친절", "short": "친절", "prompt_tone": "친절하게 기다려줘"}, {"lv": 1, "label": "현실", "short": "보통", "prompt_tone": "바쁘고 말 빠른 보통 직원으로"}, {"lv": 2, "label": "까칠", "short": "까칠", "prompt_tone": "까칠하게 말 끊어줘"}]};
const SCENARIOS = DATA.scenarios;
const LEVELS = DATA.levels;

const ls = {
  get(k, d=null) {
    try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; }
  },
  set(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  },
  rawGet(k) {
    try { return localStorage.getItem(k); } catch { return null; }
  },
  rawSet(k, v) {
    try { localStorage.setItem(k, v); } catch {}
  }
};

function esc(s) {
  return String(s||"").replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
}
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(window._tt);
  window._tt = setTimeout(() => el.classList.remove("show"), 1600);
}

function switchTab(name) {
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
  document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === "tab-" + name));
  sessionStorage.setItem("cc_tab", name);
}
document.querySelectorAll(".tab").forEach(btn => {
  btn.onclick = () => switchTab(btn.dataset.tab);
});

let curId = sessionStorage.getItem("cc_sc") || SCENARIOS[0].id;
let curLv = parseInt(sessionStorage.getItem("cc_lv") || "0", 10);
let curCat = "전체";

function renderHero() {
  let cleared = 0, hard = 0;
  SCENARIOS.forEach(s => {
    const d0 = ls.rawGet(`cc_done_${s.id}_0`) === "1";
    const d1 = ls.rawGet(`cc_done_${s.id}_1`) === "1";
    const d2 = ls.rawGet(`cc_done_${s.id}_2`) === "1";
    if (d0 || d1 || d2) cleared++;
    if (d2) hard++;
  });
  const histIds = ls.get("cc_hist_ids", []);
  document.getElementById("clearedCount").textContent = cleared;
  document.getElementById("hardCount").textContent = hard;
  document.getElementById("totalRuns").textContent = histIds.length;
  document.getElementById("progBar").style.width = Math.round(cleared / SCENARIOS.length * 100) + "%";
  let rank = "새싹 도전자";
  if (cleared >= SCENARIOS.length) rank = "전화공포 졸업생";
  else if (cleared >= 10) rank = "전화 마스터 직전";
  else if (hard >= 1) rank = "까칠 모드 생존자!";
  else if (histIds.length >= 6) rank = "현실 직원도 문제없음";
  else if (histIds.length >= 3) rank = "수화기랑 친해지는 중";
  else if (histIds.length >= 1) rank = "첫 용기 성공!";
  const rb = document.getElementById("rankBadge");
  if (rb) rb.textContent = rank;
  window._curRank = rank;
}

const cats = ["전체", ...new Set(SCENARIOS.map(s => s.cat))];
document.getElementById("catChips").innerHTML = cats.map(c =>
  `<button class="chip ${c==="전체"?"active":""}" data-c="${esc(c)}">${esc(c)}</button>`
).join("");
document.querySelectorAll("#catChips .chip").forEach(ch => {
  ch.onclick = () => {
    curCat = ch.dataset.c;
    document.querySelectorAll("#catChips .chip").forEach(x => x.classList.toggle("active", x === ch));
    renderGrid();
  };
});

function renderGrid() {
  const list = SCENARIOS.filter(s => curCat === "전체" || s.cat === curCat);
  document.getElementById("scGrid").innerHTML = list.map(s => {
    const d = [0,1,2].map(lv => ls.rawGet(`cc_done_${s.id}_${lv}`) === "1");
    return `<button class="sc-key ${s.id===curId?"selected":""}" data-id="${s.id}">
      <span>${esc(s.title)}</span>
      <span class="mini-stamps">
        <span class="dot ${d[0]?"ok":""}"></span>
        <span class="dot ${d[1]?"ok":""}"></span>
        <span class="dot ${d[2]?"ok":""}"></span>
      </span>
    </button>`;
  }).join("");
  document.querySelectorAll(".sc-key").forEach(card => {
    card.onclick = () => {
      curId = card.dataset.id;
      sessionStorage.setItem("cc_sc", curId);
      renderGrid(); renderPractice(); switchTab("practice");
    };
  });
}

function renderPractice() {
  const sc = SCENARIOS.find(s => s.id === curId) || SCENARIOS[0];
  document.getElementById("pTitle").textContent = sc.title;
  document.getElementById("pRole").textContent = "상대 역할: " + sc.role;
  document.getElementById("pOpening").textContent = sc.opening;
  document.getElementById("pTips").innerHTML = sc.tips.map(t => `<li>${esc(t)}</li>`).join("");
  document.getElementById("pQs").innerHTML = (sc.qs || []).map(q => `<li>${esc(q)}</li>`).join("");
  document.getElementById("pClosing").textContent = sc.closing || "알겠습니다, 감사합니다. 수고하세요!";

  document.querySelectorAll("#lvRow .lv-btn").forEach(b => {
    b.classList.toggle("active", parseInt(b.dataset.lv, 10) === curLv);
  });
  document.getElementById("nextLvBtn").style.display = curLv < 2 ? "inline-flex" : "none";

  const key = `${sc.id}-${curLv}`;
  document.querySelectorAll("#callsBox .call-btn").forEach(a => {
    a.hidden = (a.dataset.k !== key);
  });

  document.getElementById("memoGrid").innerHTML = sc.fields.map((f, i) => {
    const k = `cc_memo_${sc.id}_${i}`;
    const val = ls.rawGet(k) || "";
    return `<div class="field">
      <label>${esc(f)}</label>
      <input class="input memo-inp" data-k="${k}" value="${esc(val)}" placeholder="적어 두기">
    </div>`;
  }).join("");
  document.querySelectorAll(".memo-inp").forEach(inp => {
    inp.oninput = () => ls.rawSet(inp.dataset.k, inp.value);
  });
}

document.querySelectorAll("#lvRow .lv-btn").forEach(b => {
  b.onclick = () => {
    curLv = parseInt(b.dataset.lv, 10);
    sessionStorage.setItem("cc_lv", String(curLv));
    renderPractice();
  };
});
document.getElementById("nextLvBtn").onclick = () => {
  if (curLv < 2) {
    curLv++;
    sessionStorage.setItem("cc_lv", String(curLv));
    renderPractice();
    toast(LEVELS[curLv].label + " 단계로 업!");
  }
};

document.getElementById("markDoneBtn").onclick = () => {
  const sc = SCENARIOS.find(s => s.id === curId) || SCENARIOS[0];
  ls.rawSet(`cc_done_${sc.id}_${curLv}`, "1");
  const ids = ls.get("cc_hist_ids", []);
  const hid = "h" + (ids.length + 1);
  const now = new Date();
  const dstr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  const fb = document.getElementById("fbInput").value.trim();
  ids.unshift(hid);
  ls.set("cc_hist_ids", ids);
  ls.set("cc_hist_" + hid, {
    id: hid, scId: sc.id, title: sc.title, lv: curLv, date: dstr, fb
  });
  document.getElementById("fbInput").value = "";
  renderHero(); renderGrid(); renderLog();
  const CHEERS = [
    "방금 전화를 받았다는 것만으로도 반은 이긴 거예요. 다 잘될 거예요!",
    "목소리 떨려도 전혀 괜찮아요. 끝까지 해낸 용기가 진짜 실력이에요!",
    "오늘도 빨간 부스에서 한 걸음 앞으로! 다음 통화는 훨씬 편할 거예요.",
    "어려운 상황일수록 미리 해 본 사람이 이겨요. 정말 수고하셨어요!",
    "한 통씩 도장이 늘 때마다 두려움은 그만큼 줄어들고 있어요!"
  ];
  const pick = CHEERS[ids.length % CHEERS.length];
  document.getElementById("cheerRank").textContent = window._curRank || "첫 용기 성공!";
  document.getElementById("cheerMsg").textContent = pick;
  const nb = document.getElementById("cheerNextBtn");
  nb.style.display = curLv < 2 ? "inline-flex" : "none";
  document.getElementById("cheerMask").hidden = false;
};

document.getElementById("cheerCloseBtn").onclick = () => {
  document.getElementById("cheerMask").hidden = true;
};
document.getElementById("cheerNextBtn").onclick = () => {
  document.getElementById("cheerMask").hidden = true;
  if (curLv < 2) {
    curLv++;
    sessionStorage.setItem("cc_lv", String(curLv));
    renderPractice();
    toast(LEVELS[curLv].label + " 단계로 업!");
  }
};
document.getElementById("cheerMask").onclick = (e) => {
  if (e.target.id === "cheerMask") e.target.hidden = true;
};
document.getElementById("randomBtn").onclick = () => {
  const un = SCENARIOS.filter(x =>
    ls.rawGet(`cc_done_${x.id}_0`) !== "1" &&
    ls.rawGet(`cc_done_${x.id}_1`) !== "1" &&
    ls.rawGet(`cc_done_${x.id}_2`) !== "1"
  );
  const pool = un.length ? un : SCENARIOS;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  curId = chosen.id;
  curLv = 0;
  sessionStorage.setItem("cc_sc", curId);
  sessionStorage.setItem("cc_lv", "0");
  renderGrid(); renderPractice(); switchTab("practice");
  toast("오늘의 추천: " + chosen.title);
};

let breathTimer = null, inhale = false;
document.getElementById("breathBtn").onclick = function() {
  const dot = document.getElementById("breathDot");
  const txt = document.getElementById("breathText");
  if (breathTimer) {
    clearInterval(breathTimer); breathTimer = null;
    dot.classList.remove("in");
    txt.textContent = "떨려도 괜찮아요. 4초 들이쉬고 4초 내쉬어요!";
    this.textContent = "호흡 시작";
    return;
  }
  this.textContent = "멈추기";
  const step = () => {
    inhale = !inhale;
    dot.classList.toggle("in", inhale);
    txt.textContent = inhale ? "코로 4초 천천히 들이쉬기~" : "입으로 4초 길게 내쉬기~";
  };
  step();
  breathTimer = setInterval(step, 4000);
};

let cuLv = 0;
function renderCustom() {
  const sc = document.getElementById("cuScene").value.trim() || "원하는 전화 상황";
  const rl = document.getElementById("cuRole").value.trim() || "상대방 직원";
  const tone = LEVELS[cuLv].prompt_tone;
  document.getElementById("cuOut").textContent =
    `내 번호로만 전화 연습해줘. '${sc}' 상황, 너는 ${rl}. ${tone}. 3분만, '그만'하면 끝내고 피드백 줘.`;
}
document.getElementById("cuScene").oninput = renderCustom;
document.getElementById("cuRole").oninput = renderCustom;
document.querySelectorAll("#cuLvRow .lv-btn").forEach(b => {
  b.onclick = () => {
    cuLv = parseInt(b.dataset.clv, 10);
    document.querySelectorAll("#cuLvRow .lv-btn").forEach(x => x.classList.toggle("active", x === b));
    renderCustom();
  };
});
renderCustom();

function renderLog() {
  const ids = ls.get("cc_hist_ids", []);
  const box = document.getElementById("histList");
  if (!ids.length) {
    box.innerHTML = `<div class="empty">천천히 시작해도 괜찮아요!<br>첫 연습 한 통만 해 봐도 반은 이긴 거예요.</div>`;
    return;
  }
  box.innerHTML = ids.map(id => {
    const h = ls.get("cc_hist_" + id);
    if (!h) return "";
    const lvObj = LEVELS[h.lv] || LEVELS[0];
    return `<div class="hist-card">
      <div class="hist-top">
        <span class="hist-title">${esc(h.title)}</span>
        <span class="pill l${h.lv}">${lvObj.label}</span>
      </div>
      <div style="font-size:12px;color:var(--muted);margin-top:3px;">${esc(h.date)}</div>
      ${h.fb ? `<div style="margin-top:7px;font-size:14px;">${esc(h.fb)}</div>` : ""}
      <div class="btn-row">
        <button class="btn sm sun retry-btn" data-sc="${esc(h.scId)}" data-lv="${Math.min(2, h.lv+1)}">${h.lv < 2 ? "한 단계 올려서 다시!" : "같은 상황 다시!"}</button>
      </div>
    </div>`;
  }).join("");
  box.querySelectorAll(".retry-btn").forEach(b => {
    b.onclick = () => {
      curId = b.dataset.sc;
      curLv = parseInt(b.dataset.lv, 10);
      sessionStorage.setItem("cc_sc", curId);
      sessionStorage.setItem("cc_lv", String(curLv));
      renderGrid(); renderPractice(); switchTab("practice");
    };
  });
}

renderHero(); renderGrid(); renderPractice(); renderLog();
const savedTab = sessionStorage.getItem("cc_tab");
if (savedTab && document.getElementById("tab-" + savedTab)) switchTab(savedTab);
