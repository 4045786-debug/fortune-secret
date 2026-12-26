const app = window.ManseryeokApp;
const i18n = window.UnseI18n;
if (!app || !i18n || !document.querySelector('#modalBody')) throw new Error('Result sharing requires the Saju to the Minute app shell.');

const text = (key, params) => i18n.t(key, params);
const english = () => i18n.getLanguage() === 'en';
const validText = value => {
  const result = String(value ?? '').trim();
  return result && !/^(?:undefined|null|nan)$/i.test(result) && !/^(?:modal|explore|shareCard|newYearCopy|tojeongCopy)\./i.test(result) ? result : '';
};
const safeName = value => {
  const name = validText(value);
  if (!name) return '';
  return english() && name === '이대감' ? 'Lee Dae-gam' : name;
};
const profile = () => {
  try { return JSON.parse(localStorage.getItem('unseProfile') || 'null') || {}; }
  catch { return {}; }
};
const firstSentence = value => {
  const result = validText(value);
  return result.match(/^.*?[.!?](?:\s|$)/)?.[0].trim() || result;
};
const captureLabels = type => {
  const labels = Object.fromEntries(['save','share','saving','sharing','compatibility','today','zodiac','newYear','tojeong','saju','score','points','luckyColor','luckyNumber','todayEnergy','watermark','shareText','saved','fallback','failed'].map(key => [key, text(`shareCard.${key}`)]));
  return { ...labels, badge: labels[type] };
};
const readKeywords = container => [...container.querySelectorAll('.dream-keywords .dream-keyword')].slice(0, 3).map(item => item.textContent.trim()).filter(Boolean);
const readSummary = container => container.querySelector('.today-summary')?.textContent?.trim() || '';
const scoreFrom = (container, fallback) => Number(container.querySelector('.today-score b')?.textContent || fallback);
const displayName = () => {
  const name = safeName(profile().name);
  return name && !english() ? `${name}님` : name;
};
const absoluteUrl = path => `https://www.ifortuneguide.com${path}`;

function newYearData(container) {
  const result = app.buildNewYear(profile(), 2027);
  const points = [...container.querySelectorAll('.newyear-points .weekly-point')].slice(0, 2).map(item => ({
    label: item.querySelector('small')?.textContent?.trim() || '',
    value: item.querySelector('b')?.textContent?.trim() || '',
  }));
  const names = english() ? ['Money','Work','Love','Health'] : ['재물','일','관계','건강'];
  return {
    date: new Date().toISOString().slice(0, 10),
    title: english() ? '2027 New Year Reading · Fire Goat' : '2027 신년운세 · 丁未년',
    name: displayName(), score: scoreFrom(container, result.score), scoreSuffix: english() ? '' : '점',
    headline: readSummary(container), keywords: readKeywords(container),
    fields: [
      { label: english() ? 'Four areas' : '4대 분야', value: names.map((name, index) => `${name} ${result.categories[index]?.score ?? 0}`).join(' · ') },
      ...points.map((item, index) => index === 0 && !english() ? { ...item, label: '행운의 색' } : item),
    ],
    shareUrl: absoluteUrl(english() ? '/en/sinnyeon' : '/sinnyeon'),
  };
}

function tojeongData(container) {
  const result = app.buildTojeong(profile(), 2027);
  const best = [...result.monthly].sort((a, b) => b.score - a.score || a.month - b.month).slice(0, 2);
  const takeCare = [...result.monthly].sort((a, b) => a.score - b.score || a.month - b.month).slice(0, 2);
  const monthName = month => english()
    ? new Intl.DateTimeFormat('en-US', { month: 'short' }).format(new Date(2027, month - 1, 1))
    : `${month}월`;
  const monthlyText = english()
    ? `Best months: ${best.map(item => monthName(item.month)).join(' · ')} · Take care: ${takeCare.map(item => monthName(item.month)).join(' · ')}`
    : `좋은 달 ${best.map(item => monthName(item.month)).join('·')} · 조심할 달 ${takeCare.map(item => monthName(item.month)).join('·')}`;
  const guaName = english() ? result.guaParts?.traditionalNameEn : result.guaParts?.traditionalName;
  return {
    date: new Date().toISOString().slice(0, 10),
    title: english() ? '2027 Tojeong Reading · Fire Goat' : '2027 토정비결 · 丁未年',
    name: displayName(), score: scoreFrom(container, result.score), scoreSuffix: english() ? '' : '점',
    headline: readSummary(container), keywords: readKeywords(container),
    fields: [
      result.gua && validText(guaName) ? { label: english() ? 'Hexagram' : '괘', value: `${result.gua} · ${guaName}` } : null,
      { label: english() ? 'Monthly outlook' : '월별 흐름', value: monthlyText },
    ].filter(Boolean),
    shareUrl: absoluteUrl(english() ? '/en/tojeong' : '/tojeong'),
  };
}

const BRANCH_HANGUL = { 子:'자',丑:'축',寅:'인',卯:'묘',辰:'진',巳:'사',午:'오',未:'미',申:'신',酉:'유',戌:'술',亥:'해' };
const STEM_SLUG = { 甲:'gap',乙:'eul',丙:'byeong',丁:'jeong',戊:'mu',己:'gi',庚:'gyeong',辛:'sin',壬:'im',癸:'gye' };
const BRANCH_SLUG = { 子:'ja',丑:'chuk',寅:'in',卯:'myo',辰:'jin',巳:'sa',午:'o',未:'mi',申:'sin',酉:'yu',戌:'sul',亥:'hae' };
const STEM_ELEMENT = { 甲:'목',乙:'목',丙:'화',丁:'화',戊:'토',己:'토',庚:'금',辛:'금',壬:'수',癸:'수' };
function formatDayPillar(pillar) {
  const stem = pillar[0], branch = pillar[1];
  if (!english()) return `${text(`ganji.stems.${stem}`)}${BRANCH_HANGUL[branch] || ''}일주(${pillar})`;
  const stemName = text(`ganji.stems.${stem}`), branchName = text(`ganji.branches.${branch}`).toLowerCase();
  return `My Day Pillar · ${stemName}-${branchName} (${text(`elements.${STEM_ELEMENT[stem]}`)} ${text(`ganji.animals.${branch}`)})`;
}

function sajuData(container) {
  const saved = profile();
  const timeKnown = Boolean(saved.time && saved.time !== '시간 모름');
  const result = app.calculateSaju({ birthISO: saved.birthISO, time: timeKnown ? saved.time : '00:00', timeKnown, calendar: saved.calendar || '양력', gender: saved.gender, birthPlace: saved.birthPlace || 'seoul' });
  const reading = app.interpretSaju(result, new Date());
  const day = result.pillars.day;
  const personality = reading.cards.find(item => item.key === 'personality');
  const elementKey = { 목:'wood',화:'fire',토:'earth',금:'metal',수:'water' };
  const core = english()
    ? text(`modal.saju.details.personality.firstImpression.${elementKey[personality?.element]}`)
    : reading.corePersonality;
  const gods = app.getTopTenGods(result.tenGods);
  const weapon = value => value ? text(`modal.saju.tenGods.${value}`) : '';
  const visibleGyeokguk = container.querySelector('.saju-advanced .saju-info-card b')?.textContent?.trim() || '';
  const elements = ['목','화','토','금','수'].map(key => {
    const count = Number(result.elements[key] || 0);
    return { label: english() ? text(`elements.${key}`) : key, count, percent: count / 8 * 100 };
  });
  const slug = `${STEM_SLUG[day[0]] || ''}${BRANCH_SLUG[day[1]] || ''}`;
  return {
    date: new Date().toISOString().slice(0, 10), title: formatDayPillar(day), name: displayName(),
    headline: firstSentence(core), fields: [
      { label: text('modal.saju.mainWeapon'), value: weapon(gods[0]) },
      { label: text('modal.saju.secondWeapon'), value: weapon(gods[1]) || text('modal.saju.secondaryFallback') },
      { label: english() ? 'Gyeokguk' : '격국', value: visibleGyeokguk },
    ], elements, shareUrl: absoluteUrl(`${english() ? '/en' : ''}/ilju/${slug}`),
  };
}

function attach() {
  const body = document.querySelector('#modalBody');
  const yearDone = body.querySelector('#newYearDone');
  const tojeongDone = body.querySelector('#tojeongDone');
  const readingDone = body.querySelector('#readingDone');
  const readingContainer = readingDone?.parentElement;
  const isSajuResult = readingContainer && (readingContainer.matches('.saju-en-result,.saju-tengods,.saju-advanced') || readingContainer.querySelector('.saju-en-result,.saju-tengods,.saju-advanced'));
  const target = yearDone ? { done: yearDone, type: 'newYear', data: newYearData(yearDone.parentElement) }
    : tojeongDone ? { done: tojeongDone, type: 'tojeong', data: tojeongData(tojeongDone.parentElement) }
      : readingDone && isSajuResult
        ? { done: readingDone, type: 'saju', data: sajuData(readingContainer) } : null;
  if (!target || target.done.dataset.resultShareMounted) return;
  target.done.dataset.resultShareMounted = 'true';
  app.mountShareCardActions(target.done.parentElement, target.type, target.data, captureLabels(target.type), message => window.toast?.(message));
}

const modalBody = document.querySelector('#modalBody');
new MutationObserver(attach).observe(modalBody, { childList: true, subtree: true });
attach();
