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
