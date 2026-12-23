{
const $ = id => document.getElementById(id), range = n => [...Array(n).keys()];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// 메뉴
const menu = open => { $('links').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); $('menu').textContent = open ? '닫기' : '메뉴'; };
$('menu').onclick = () => menu(!$('links').classList.contains('open'));
$('links').onclick = e => { if (e.target.closest('a')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && $('links').classList.contains('open')) { menu(false); $('menu').focus(); } });

// 프로필 카드
$('flip').onclick = () => {
  const on = $('flip').getAttribute('aria-pressed') !== 'true';
  $('flip').setAttribute('aria-pressed', on);
  $('flip').setAttribute('aria-label', on ? '프로필 사진 보기' : 'AI_TOP_100 본선 진출 배지 보기');
  $('fliptext').textContent = on ? '누르면 프로필 사진이 보입니다' : '누르면 AI_TOP_100 본선 배지가 보입니다';
};

// 준비된 질문과 답변
const QA = [
  ['개발자이신가요?', '아니요. 식품을 전공한 마케터입니다. 문제와 기준은 제가 정하고, 코드는 AI로 만듭니다.', 'ai', '상담 AI를 만든 과정 보기'],
  ['가장 자신 있는 작업은요?', '5시간 안에 만든 카카오톡 상담 AI입니다. 끝난 뒤 30건을 다시 채점해 부족한 답을 찾았습니다.', 'retro', '다시 채점한 결과 보기'],
  ['광고 실무에서는 무엇을 하나요?', '성과를 분석해 보고하고, 새 고객에게 제안합니다. 보고서 준비는 직접 만든 도구로 4시간에서 1시간으로 줄였습니다.', 'tool', '광고 성과 도구 보기'],
  ['식품 회사 경험은 어떻게 쓰이나요?', '한계기준을 정하고 실험으로 확인하던 습관을 광고 입찰과 AI에도 씁니다.', 'career', '이어진 기준 보기']
];
$('qs').innerHTML = QA.map((x, i) => `<button type="button" data-i="${i}">${x[0]}</button>`).join('');
const answer = i => {
  const [q, a, to, label] = QA[i];
  document.querySelectorAll('#qs button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('log').innerHTML = `<p class="qq">${q}</p><div class="aa"><p>${a}</p><a href="#${to}">${label}</a></div><small>제가 미리 준비한 답변입니다.</small>`;
};
$('qs').onclick = e => { const b = e.target.closest('button'); if (b) answer(+b.dataset.i); };
answer(0);

// 이야기 (위아래로 끌어 보기)
const STORY = [
  ['2012', '3D디자인과 고등학생', '특성화고에서 3D 디자인을 배웠습니다. 광고 시안을 만들 줄은 이때 몰랐습니다.'],
  ['2013–2014', '고등학생 때 여섯 개를 모았습니다', '포켓몬 말고 자격증입니다. ITQ 세 과목, GTQ 2급, 컴퓨터활용능력 2급, 전산회계운용사 3급을 땄습니다.'],
  ['2015', '갑자기 식품생명공학과', '경희대학교에 입학했습니다. 다루는 대상이 입체 도형에서 미생물로 많이 작아졌습니다.'],
  ['2015–2016 여름', '체스대회 스태프', '유소년 체스선수권대회에서 진행을 도왔고, 이듬해에는 대회 감독도 맡았습니다. 체스 말보다 제가 더 많이 움직였습니다.'],
  ['2017 봄', '초등학생 세 명의 수학 선생님', '석 달 동안 5학년 아이들에게 방과 후 수학을 가르쳤습니다. 청중은 세 명, 전원 초등학생이었습니다.'],
  ['2017–2019 겨울', '출근길이 슬로프', '두 번의 겨울을 스키 강사로 보냈습니다. 요즘은 스키 릴스도 만듭니다. 최고 조회수는 2.9만 회입니다.'],
  ['2019', '전공은 식품, 관심은 마케팅', '스포츠마케팅 동아리와 발표 동아리, 은행 마케팅 대외활동을 함께했습니다. 전공 교수님께는 조금 죄송합니다.'],
  ['2021–2025', '세균을 세는 회사원', 'SPC삼립에서 품질을 관리했습니다. 세균 수치를 표로 정리해 현장을 설득했고, 수치는 약 30% 줄었습니다.'],
  ['2026.03', '이제는 클릭을 셉니다', '광고대행사 AE가 됐습니다. 세는 대상은 바뀌었지만, 원본과 맞춰 보는 버릇은 그대로입니다.'],
  ['2026.10', '제 의견이 밀렸는데 상을 받았습니다', 'FC안양 기획에서 저는 앱부터 만들자고 했고 팀원들은 반대했습니다. 순서를 바꾼 기획안으로 최우수상을 받았습니다.'],
  ['2026.11', '개발자 아닌데 AI 대회 본선', '상담 AI를 만들어 AI_TOP_100 본선에 갔습니다. 그리고 축하보다 채점을 먼저 했습니다.'],
  ['다음', '이 칸은 비워 뒀습니다', '카카오에서 채우고 싶습니다.']
];
const W = $('wheel');
W.innerHTML = STORY.map(s => `<li><div><time>${s[0]}</time><b>${s[1]}</b><p>${s[2]}</p></div></li>`).join('');
const cards = [...W.children];
let pick = 0;
const midOf = c => c.offsetTop + c.offsetHeight / 2 - W.clientHeight / 2;
const paint = () => {
  const y = W.scrollTop; let best = 0, near = Infinity;
  cards.forEach((c, i) => { const d = Math.abs(midOf(c) - y); if (d < near) { near = d; best = i; } c.style.setProperty('--f', Math.max(0, 1 - d / c.offsetHeight).toFixed(3)); });
  pick = best;
  cards.forEach((c, i) => c.classList.toggle('on', i === pick));
  $('scount').textContent = `${pick + 1} / ${cards.length}`;
  $('sup').disabled = pick === 0; $('sdown').disabled = pick === cards.length - 1;
};
const turn = n => W.scrollTo({ top: midOf(cards[Math.max(0, Math.min(cards.length - 1, n))]), behavior: calm ? 'auto' : 'smooth' });
W.addEventListener('scroll', () => requestAnimationFrame(paint), { passive: true });
$('sup').onclick = () => turn(pick - 1); $('sdown').onclick = () => turn(pick + 1);
W.onkeydown = e => { const n = { ArrowDown: pick + 1, ArrowUp: pick - 1, Home: 0, End: cards.length - 1 }[e.key]; if (n !== undefined) { e.preventDefault(); turn(n); } };
// 손가락은 기본 스크롤을 쓰고, 마우스만 직접 끌기를 처리합니다.
let grab = null;
W.onpointerdown = e => { if (e.pointerType !== 'mouse' || e.button) return; grab = { y: e.clientY, top: W.scrollTop, moved: false }; W.setPointerCapture(e.pointerId); W.classList.add('drag'); };
W.onpointermove = e => { if (!grab) return; if (Math.abs(e.clientY - grab.y) > 4) grab.moved = true; W.scrollTop = grab.top - (e.clientY - grab.y); };
W.onpointerup = W.onpointercancel = e => {
  if (!grab) return;
  const moved = grab.moved; grab = null; paint();
  const hit = cards.findIndex(c => { const r = c.getBoundingClientRect(); return e.clientY >= r.top && e.clientY < r.bottom; });
  const to = moved || hit < 0 ? pick : hit;
  W.classList.remove('drag'); turn(to);
};
new ResizeObserver(paint).observe(W);
paint();

// 상담 AI
$('people').innerHTML = range(10).map(() => '<svg viewBox="0 0 46 46"><circle cx="23" cy="23" r="21.5" fill="#fff" stroke="#191919" stroke-width="3"/><circle cx="23" cy="17" r="6.5"/><path d="M11 36a12 11 0 0 1 24 0z"/></svg>').join('');
const GRADE = [['all', '전체', 30, '30건을 모두 다시 읽고 채점했습니다.'], ['p', '통과', 16, '16건은 필요한 답과 처리를 했습니다.'], ['h', '부분 통과', 10, '10건은 답변이나 처리 일부가 빠졌습니다.'], ['f', '실패', 4, '4건은 확인이나 처리를 제대로 하지 못했습니다.']];
$('cells').innerHTML = range(30).map(i => `<i class="${i < 16 ? 'p' : i < 26 ? 'h' : 'f'}"></i>`).join('');
$('cells').setAttribute('aria-label', '통과 16건, 부분 통과 10건, 실패 4건');
$('filter').innerHTML = GRADE.map(g => `<button type="button" data-k="${g[0]}">${g[1]} ${g[2]}</button>`).join('');
const grade = k => {
  document.querySelectorAll('#filter button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  document.querySelectorAll('#cells i').forEach(c => c.classList.toggle('off', k !== 'all' && !c.classList.contains(k)));
  $('cellnote').textContent = GRADE.find(g => g[0] === k)[3];
};
$('filter').onclick = e => { const b = e.target.closest('button'); if (b) grade(b.dataset.k); };
grade('all');

// 광고 성과 화면 (모두 예시 데이터)
const DATA = {
  신청: { now: [3, 5, 4, 6, 7, 2, 3], was: [3, 4, 3, 5, 5, 2, 2] },
  가입: { now: [8, 9, 7, 12, 10, 6, 5], was: [7, 9, 8, 9, 11, 7, 6] },
  구매: { now: [2, 2, 3, 2, 4, 1, 1], was: [1, 2, 2, 3, 2, 1, 1] }
};
const CLICKS = { now: 600, was: 560 }, COST = { now: 300000, was: 288000 };
const sum = a => a.reduce((x, y) => x + y, 0), won = n => Math.round(n).toLocaleString('ko-KR') + '원';
let tab = 't1', type = '신청';
const panel = () => {
  const d = DATA[type], now = sum(d.now), was = sum(d.was), top = Math.max(...d.now);
  ['t1', 't2'].forEach(t => { $(t).setAttribute('aria-selected', t === tab); $(t).tabIndex = t === tab ? 0 : -1; });
  $('pan').setAttribute('aria-labelledby', tab);
  document.querySelectorAll('#conv button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === type));
  const rows = [['클릭', CLICKS.now, CLICKS.was, n => n + '회'], [type, now, was, n => n + '건'], [type + '당 비용', COST.now / now, COST.was / was, won]];
  $('pan').innerHTML = tab === 't1'
    ? `<div class="kpi">${rows.map(r => `<div><span>${r[0]}</span><b>${r[3](r[1])}</b></div>`).join('')}</div><div class="days">${d.now.map((v, i) => `<div class="${v === top ? 'mx' : ''}">${v}<i style="height:${v / top * 118}px"></i>${'월화수목금토일'[i]}</div>`).join('')}</div>`
    : `<div class="cmp">${rows.map(r => { const m = Math.max(r[1], r[2]); return `<div><b>${r[0]}</b><p class="t"><span>이번 주</span><i style="--w:${r[1] / m * 100}%"></i><span>${r[3](r[1])}</span></p><p><span>지난주</span><i style="--w:${r[2] / m * 100}%"></i><span>${r[3](r[2])}</span></p></div>`; }).join('')}</div>`;
};
$('conv').innerHTML = Object.keys(DATA).map(k => `<button type="button" data-k="${k}">${k}</button>`).join('');
$('conv').onclick = e => { const b = e.target.closest('button'); if (b) { type = b.dataset.k; panel(); } };
['t1', 't2'].forEach(t => {
  $(t).onclick = () => { tab = t; panel(); };
  $(t).onkeydown = e => { if (/Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); tab = t === 't1' ? 't2' : 't1'; panel(); $(tab).focus(); } };
});
panel();
$('ticks').innerHTML = '<i></i>'.repeat(22);

// 입찰 시뮬레이션
const WANT = [420, 520, 640, 760, 900, 960, 840, 700, 520, 330, 180, 240, 400, 560, 720, 880, 790, 640, 700, 600];
const sim = () => {
  const hi = +$('hi').value, lo = +$('lo').value, w = $('sim').clientWidth, h = $('sim').clientHeight, y = v => h - 14 - (v - 60) / 980 * (h - 28), step = w / WANT.length;
  const got = WANT.map(v => Math.min(hi, Math.max(lo, v))), stops = WANT.filter(v => v > hi || v < lo).length;
  const walk = a => a.map((v, i) => `${i ? 'V' : 'M0 '}${y(v)}H${(i + 1) * step}`).join('');
  const x = Math.max(20, (w - 1180) / 2);
  $('sim').setAttribute('viewBox', `0 0 ${w} ${h}`);
  $('sim').innerHTML = `<rect y="${y(hi)}" width="${w}" height="${y(lo) - y(hi)}" fill="#303030"/><path d="${walk(WANT)}" fill="none" stroke="#9a9a9a" stroke-width="2" stroke-dasharray="3 7"/><path d="M0 ${y(hi)}H${w}M0 ${y(lo)}H${w}" stroke="#FEE500" stroke-width="3"/><path id="walk" d="${walk(got)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><g fill="#FEE500" font-size="16" font-weight="700"><text x="${x}" y="${Math.max(18, y(hi) - 10)}">상한</text><text x="${x}" y="${Math.min(h - 4, y(lo) + 22)}">하한</text></g>`;
  $('hio').textContent = won(hi); $('loo').textContent = won(lo);
  $('simnote').textContent = stops ? `20번 조정하는 동안 ${stops}번은 정해 둔 선에서 멈췄습니다.` : '20번 모두 정해 둔 범위 안에서 움직였습니다.';
};
$('hi').oninput = $('lo').oninput = sim;
const simWatch = new ResizeObserver(sim); simWatch.observe($('sim'));

// 광고 시안
const ADS = [['ad1', 'LEFLEX 브랜드데이', '착용 모습과 하루 할인을 한 장에'], ['ad2', 'Peace Loom 목베개', '비행기에서 쓰는 장면을 먼저'], ['ad3', '키보드 제품 이미지', '제품의 디테일을 크게'], ['ad4', '교육원 픽업과목 안내', '과목과 가격을 한눈에'], ['ad5', '사회복지 과정 안내', '돌보는 사람의 모습으로'], ['ad6', '식자재프로 배송 안내', '장바구니와 도착일을 함께']];
$('slides').innerHTML = ADS.map(a => `<figure><img src="assets/${a[0]}.jpg" alt="${a[1]} 광고 시안"><figcaption><b>${a[1]}</b>${a[2]}</figcaption></figure>`).join('');
let at = 0;
const stepW = () => $('slides').children[1].offsetLeft - $('slides').children[0].offsetLeft;
const label = () => { $('count').textContent = `${at + 1} / ${ADS.length}`; $('prev').disabled = at === 0; $('next').disabled = at === ADS.length - 1; };
let lock = 0;
const go = n => { at = Math.max(0, Math.min(ADS.length - 1, n)); lock = Date.now() + 700; label(); $('slides').scrollTo({ left: at * stepW(), behavior: calm ? 'auto' : 'smooth' }); };
$('prev').onclick = () => go(at - 1); $('next').onclick = () => go(at + 1);
$('slides').onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(at + (e.key === 'ArrowRight' ? 1 : -1)); } };
$('slides').addEventListener('scroll', () => { if (Date.now() < lock) return; at = Math.min(ADS.length - 1, Math.round($('slides').scrollLeft / stepW())); label(); }, { passive: true });
label();

// 이메일 복사
$('copy').onclick = async () => {
  let ok = true;
  try { await navigator.clipboard.writeText($('mail').textContent); }
  catch { const r = document.createRange(); r.selectNodeContents($('mail')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); ok = document.execCommand('copy'); }
  $('copied').textContent = ok ? '복사했습니다.' : '주소를 선택했습니다. 직접 복사해 주세요.';
};
}
