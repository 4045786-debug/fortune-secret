import { calculateFourPillars, getHeavenlyStemElement, getEarthlyBranchElement, getSolarTerm, lunarToSolar } from 'manseryeok';

const ELEMENT_LABELS = { 목: '목', 화: '화', 토: '토', 금: '금', 수: '수' };
const hanjaStems = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const hanjaBranches = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const stemHangul = ['갑','을','병','정','무','기','경','신','임','계'];
const branchHangul = ['자','축','인','묘','진','사','오','미','신','유','술','해'];

/**
 * Input calendar date is interpreted in Korea Standard Time (KST, UTC+9).
 * Month/year pillars change at the exact 절기 instant, not at midnight on
 * the printed civil date; the package uses KASI minute-level solar-term data.
 * At 23:00–23:59, midnight day-boundary is chosen explicitly (일주 remains
 * the civil KST date). Applications preferring 야자시 can select jasi/splitJasi.
 */
export function calculateSaju(input) {
  const [year, month, day] = input.birthISO.split('-').map(Number);
  const [hour, minute] = input.timeKnown ? input.time.split(':').map(Number) : [0, 0];
  const lunar = input.calendar !== '양력';
  const result = calculateFourPillars({
    year, month, day, hour, minute,
    isLunar: lunar,
    isLeapMonth: input.calendar === '음력 윤달',
    gender: input.gender === '남자' ? 'male' : input.gender === '여자' ? 'female' : undefined,
    dayBoundary: 'midnight',
  });
  const obj = result.toHanjaObject();
  const pillars = {
    year: obj.year.hanja,
    month: obj.month.hanja,
    day: obj.day.hanja,
    hour: input.timeKnown ? obj.hour.hanja : null,
  };
  const elements = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  for (const name of ['year', 'month', 'day', ...(input.timeKnown ? ['hour'] : [])]) {
    const pillar = result[name];
    const stem = stemHangul[hanjaStems.indexOf(pillars[name][0])];
    const branch = branchHangul[hanjaBranches.indexOf(pillars[name][1])];
    elements[ELEMENT_LABELS[getHeavenlyStemElement(stem)]]++;
    elements[ELEMENT_LABELS[getEarthlyBranchElement(branch)]]++;
  }
  const dayMasterHanja = pillars.day[0];
  const dayMaster = stemHangul[hanjaStems.indexOf(dayMasterHanja)];
  return { pillars, elements, dayMaster: { hanja: dayMasterHanja, hangul: dayMaster }, lunarSolar: lunar ? lunarToSolar(year, month, day, input.calendar === '음력 윤달') : null };
}

/** Calculate both charts and compare their day-master elements transparently. */
export function compareSaju(firstInput, secondInput) {
  const first = calculateSaju(firstInput);
  const second = calculateSaju(secondInput);
  const elementOf = hanja => getHeavenlyStemElement(stemHangul[hanjaStems.indexOf(hanja)]);
  const a = elementOf(first.dayMaster.hanja);
  const b = elementOf(second.dayMaster.hanja);
  const generates = { 목:'화', 화:'토', 토:'금', 금:'수', 수:'목' };
  const controls = { 목:'토', 토:'수', 수:'화', 화:'금', 금:'목' };
  let relation;
  if (a === b) relation = '같은 오행';
  else if (generates[a] === b) relation = '첫 번째 사람의 일간이 상대방의 일간을 생함';
  else if (generates[b] === a) relation = '상대방의 일간이 첫 번째 사람의 일간을 생함';
  else if (controls[a] === b) relation = '첫 번째 사람의 일간이 상대방의 일간을 극함';
  else relation = '상대방의 일간이 첫 번째 사람의 일간을 극함';
  return { first, second, dayMasterElements: [a, b], relation };
}

export function solarTermKst(year, index) {
  return new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit', hour12:false }).format(getSolarTerm(year, index).date);
}

export function getTerm(year, index) { return getSolarTerm(year, index); }

