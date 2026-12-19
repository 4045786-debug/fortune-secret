import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSaju, compareSaju, getTerm } from '../src/saju.js';
import { interpretSaju } from '../src/interpretation.js';
import { buildTodayFortune } from '../src/today-fortune.js';
import { tarotCards } from '../src/tarot.js';
import { analyzeCompatibility, formatSajuTime, getTraditionalHour, traditionalHourForTime, traditionalTimeLabel } from '../src/compatibility.js';
import { buildWeeklyLotto } from '../src/weekly-lotto.js';
import { interpretDream } from '../src/dream.js';
import { buildTojeong } from '../src/tojeong.js';
import { buildNewYear } from '../src/new-year.js';
import { buildBiorhythm } from '../src/biorhythm.js';
import { ZODIACS, getUserZodiac, buildZodiacFortune } from '../src/zodiac-fortune.js';

// User-provided golden cases stay in this test file, never in production logic.
test('1971-09-18, unknown birth time: year/month/day pillars and blank hour', () => {
  const r = calculateSaju({ birthISO:'1971-09-18', calendar:'양력', timeKnown:false, gender:'남자' });
  assert.deepEqual(r.pillars, { year:'辛亥', month:'丁酉', day:'丙午', hour:null });
  assert.deepEqual(r.dayMaster, { hanja:'丙', hangul:'병' });
});

test('unknown-time element count and the supplied arithmetic discrepancy', () => {
  const r = calculateSaju({ birthISO:'1971-09-18', calendar:'양력', timeKnown:false, gender:'남자' });
  const timed = calculateSaju({ birthISO:'1971-09-18', time:'22:03', calendar:'양력', timeKnown:true, gender:'남자' });
  const requested = { 목:0, 화:2, 토:0, 금:2, 수:2 };
  // 辛亥 丁酉 丙午 counts as fire 3, metal 2, water 1. Removing 己(土)亥(水)
  // from the timed count (fire 3, earth 1, metal 2, water 2) gives the same result.
  assert.deepEqual(r.elements, { 목:0, 화:3, 토:0, 금:2, 수:1 });
  assert.notDeepEqual(r.elements, requested);
  assert.equal(timed.elements.토 - r.elements.토, 1);
  assert.equal(timed.elements.수 - r.elements.수, 1);
});

test('1971-09-18 22:03: all four pillars, day master, and element counts', () => {
  const r = calculateSaju({ birthISO:'1971-09-18', time:'22:03', calendar:'양력', timeKnown:true, gender:'남자' });
  assert.deepEqual(r.pillars, { year:'辛亥', month:'丁酉', day:'丙午', hour:'己亥' });
  assert.deepEqual(r.elements, { 목:0, 화:3, 토:1, 금:2, 수:2 });
  assert.deepEqual(r.dayMaster, { hanja:'丙', hangul:'병' });
});

test('2026-12-18 day pillar is 丙寅', () => {
  const r = calculateSaju({ birthISO:'2026-12-18', time:'12:00', calendar:'양력', timeKnown:true });
  assert.equal(r.pillars.day, '丙寅');
});

test('2026 大雪 and 冬至 fall on requested KST civil dates', () => {
  const kstDate = index => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(getTerm(2026,index).date);
  assert.equal(kstDate(22), '2026-12-07');
  assert.equal(kstDate(23), '2026-12-22');
});

test('lunar leap-month date converts to the corresponding solar date and chart', () => {
  const lunar = calculateSaju({ birthISO:'2020-04-01', calendar:'음력 윤달', time:'09:00', timeKnown:true });
  const solar = calculateSaju({ birthISO:'2020-05-23', calendar:'양력', time:'09:00', timeKnown:true });
  assert.deepEqual(lunar.lunarSolar, { year:2020, month:5, day:23 });
  assert.deepEqual(lunar.pillars, solar.pillars);
});

test('compatibility calculates two independent charts and day-master relation', () => {
  const r = compareSaju(
    { birthISO:'1971-09-18', calendar:'양력', timeKnown:false, gender:'남자' },
    { birthISO:'1971-09-19', calendar:'양력', timeKnown:false, gender:'여자' },
  );
  assert.equal(r.first.pillars.day, '丙午');
  assert.equal(r.second.pillars.day, '丁未');
  assert.equal(r.first.pillars.hour, null);
  assert.equal(r.second.pillars.hour, null);
  assert.deepEqual(r.dayMasterElements, ['화','화']);
  assert.equal(r.relation, '같은 오행');
});
test('interpretation uses six or eight calculated characters and varies by day pillar', () => {
  const six = calculateSaju({ birthISO:'1971-09-18', calendar:'양력', timeKnown:false });
  const eight = calculateSaju({ birthISO:'1971-09-18', calendar:'양력', time:'22:03', timeKnown:true });
  const alternate = calculateSaju({ birthISO:'1971-09-19', calendar:'양력', timeKnown:false });
  const sixReading = interpretSaju(six, new Date(2026,11,18));
  const eightReading = interpretSaju(eight, new Date(2026,11,18));
  const alternateReading = interpretSaju(alternate, new Date(2026,11,18));
  assert.equal(sixReading.total, 6);
  assert.equal(eightReading.total, 8);
  assert.equal(sixReading.bars.length, 5);
  assert.equal(sixReading.bars.reduce((sum,item)=>sum+item.percent,0), 100);
  assert.ok(sixReading.distributionSummary.includes('보이지 않습니다'));
  assert.notEqual(sixReading.corePersonality, alternateReading.corePersonality);
  assert.equal(sixReading.cards.length, 4);
  assert.ok(sixReading.cards.every(card=>card.text.length>100));
  assert.equal(sixReading.currentYear, 2026);
  assert.ok(sixReading.currentAdvice.includes('시간 미상으로 여섯 글자'));
  assert.ok(eightReading.currentAdvice.includes('시주까지 포함한 여덟 글자'));
});
test('interpretation copy has joined sentences and non-repeated health guidance', () => {
  const chart = calculateSaju({ birthISO:'1971-09-18', calendar:'양력', timeKnown:false });
  const reading = interpretSaju(chart, new Date(2026,11,18));
  const social = reading.cards.find(card=>card.title==='성격 및 대인관계').text;
  const romance = reading.cards.find(card=>card.title==='연애 및 궁합 성향').text;
  const health = reading.cards.find(card=>card.title==='건강 및 컨디션 관리').text;
  assert.doesNotMatch(social, /\.(?:이|을|를|은|는)\s/);
  assert.doesNotMatch(romance, /\.(?:이|을|를|은|는)\s/);
  assert.ok(health.includes('끼니를 거르지 않도록'));
  assert.ok(health.includes('일어나 몸을 펴고'));
  assert.ok(!health.includes('검은색·짙은 남색'));
  assert.ok(!health.includes('일정 사이에 여유를 두고 물을 충분히 마시며 잠깐 쉬어'));
});
test('today fortune uses the KST day pillar and changes with date and birth chart', () => {
  const firstChart = calculateSaju({ birthISO:'1971-09-18', calendar:'양력', timeKnown:false });
  const secondChart = calculateSaju({ birthISO:'1971-09-19', calendar:'양력', time:'08:30', timeKnown:true });
  const dec18 = buildTodayFortune(firstChart, new Date('2026-12-18T03:00:00Z'));
  const dec19 = buildTodayFortune(firstChart, new Date('2026-12-19T03:00:00Z'));
  const otherUser = buildTodayFortune(secondChart, new Date('2026-12-18T03:00:00Z'));
  assert.equal(dec18.dayPillar, '丙寅');
  assert.equal(dec18.date.iso, '2026-12-18');
  assert.equal(dec18.categories.length, 4);
  assert.ok(dec18.score >= 0 && dec18.score <= 100);
  assert.equal(dec18.lucky.length, 4);
  assert.ok(['작은 화분','손수건','메모장','금속 펜','텀블러'].includes(dec18.lucky.find(item=>item.label==='행운의 소품').value));
  assert.notEqual(dec18.lucky.find(item=>item.label==='행운의 소품').value, dec18.lucky.find(item=>item.label==='행운의 색').value);
  assert.notEqual(dec18.score, dec19.score);
  assert.notDeepEqual(dec18.lucky, dec19.lucky);
  assert.notDeepEqual(dec18, otherUser);
  assert.ok(dec18.overview.includes('丙寅'));
  assert.ok(dec18.advice.includes('丙寅'));
});
test('all twelve tarot cards have unique names, keywords, readings, and three distinct fields', () => {
  assert.equal(tarotCards.length, 12);
  assert.equal(new Set(tarotCards.map(card=>card.name)).size, 12);
  assert.equal(new Set(tarotCards.map(card=>card.reading)).size, 12);
  for (const card of tarotCards) {
    assert.equal(card.keywords.length, 3);
    assert.equal(new Set(card.keywords).size, 3);
    assert.equal(card.fields.length, 3);
    assert.deepEqual(card.fields.map(field=>field.title), ['연애·대인','일·학업','금전·선택']);
    assert.ok(card.reading.length >= 100);
    assert.ok(card.fields.every(field=>field.text.length >= 35));
  }
  assert.equal(new Set(tarotCards.flatMap(card=>card.fields.map(field=>field.text))).size, 36);
});
test('compatibility 24-hour dropdown conversion and dynamic analysis', () => {
  assert.equal(formatSajuTime(24,0), '00:00');
  assert.equal(formatSajuTime(1,7), '01:07');
  assert.throws(()=>formatSajuTime(25,0), RangeError);
  const result = analyzeCompatibility(
    { birthISO:'1971-09-18', calendar:'양력', timeKnown:false },
    { birthISO:'1971-09-19', calendar:'양력', time:'00:00', timeKnown:true },
  );
  assert.equal(result.first.pillars.hour, null);
  assert.equal(result.second.pillars.hour, '庚子');
  assert.ok(result.score>=0&&result.score<=100);
  assert.ok(result.complement.length>40);
  assert.deepEqual(result.cards.map(card=>card.title), ['성격·소통','연애·애정','현실·협업']);
  assert.ok(result.cards.every(card=>card.text.split('.').filter(sentence=>sentence.trim()).length>=2));
  assert.ok(result.advice.length>30);
});

test('traditional double-hour selections map to representative calculation times and labels', () => {
  assert.equal(getTraditionalHour('sashi').representative, '10:00');
  assert.equal(getTraditionalHour('yushi').representative, '18:00');
  assert.equal(getTraditionalHour('jasi').representative, '00:30');
  assert.equal(traditionalHourForTime('23:30').id, 'jasi');
  assert.equal(traditionalHourForTime('01:29').id, 'jasi');
  assert.equal(traditionalHourForTime('01:30').id, 'chuksi');
  assert.equal(traditionalTimeLabel('10:00', 'sashi'), '사시 (09~11시)');
  assert.equal(traditionalTimeLabel('시간 모름'), '시간 모름');
});

test('weekly lotto uses stable weekly seeds, valid unique numbers, and profile fallback', () => {
  const date=new Date(2026,11,18,12,0,0);
  const guest=buildWeeklyLotto(null,date,0);
  const repeat=buildWeeklyLotto(null,date,0);
  const redrawn=buildWeeklyLotto(null,date,1);
  assert.equal(guest.week.label,repeat.week.label);
  assert.deepEqual(guest.numbers,repeat.numbers);
  assert.equal(guest.hasChart,false);
  assert.equal(guest.numbers.length,6);
  assert.equal(new Set([...guest.numbers,guest.bonus]).size,7);
  assert.ok([...guest.numbers,guest.bonus].every(n=>Number.isInteger(n)&&n>=1&&n<=45));
  assert.deepEqual(guest.keywords.length,3);
  assert.deepEqual(guest.points.length,4);
  assert.notDeepEqual(guest.numbers,redrawn.numbers);
  const profile=buildWeeklyLotto({birthISO:'1971-09-18',calendar:'양력',time:'10:00',timePeriod:'sashi'},date,0);
  assert.equal(profile.hasChart,true);
  assert.ok(profile.dayMaster.hanja);
  assert.notEqual(profile.element,undefined);
});

test('dream interpretation provides detailed known and fallback readings with optional saju link', () => {
  const water=interpretDream('물',{birthISO:'1971-09-18',calendar:'양력',time:'10:00',timePeriod:'sashi'});
  assert.equal(water.fortune,'길몽');
  assert.ok(water.score>=0&&water.score<=100);
  assert.ok(water.keywords.length>=3&&water.keywords.length<=5);
  assert.equal(water.categories.length,4);
  assert.equal(water.scenarios.length,4);
  assert.equal(water.hasChart,true);
  assert.ok(water.elementText.includes('오행')||water.elementText.includes('기운'));
  const unknown=interpretDream('반짝이는 우산');
  assert.equal(unknown.hasChart,false);
  assert.equal(unknown.fortune,'평몽');
  assert.ok(unknown.summary.includes('반짝이는 우산'));
  assert.equal(unknown.related.length,5);
});

test('2026 tojeong provides a safe general reading and reflects a saved saju chart', () => {
  const general=buildTojeong(null);
  assert.equal(general.year,2026);
  assert.equal(general.yearPillar,'丙午');
  assert.equal(general.hasChart,false);
  assert.ok(general.score>=0&&general.score<=100);
  assert.equal(general.keywords.length,3);
  assert.equal(general.categories.length,4);
  assert.equal(general.monthly.length,12);
  assert.equal(general.guides.length,2);
  assert.equal(general.cautions.length,2);
  const personalized=buildTojeong({birthISO:'1971-09-18',calendar:'양력',time:'10:00',timePeriod:'sashi'});
  assert.equal(personalized.hasChart,true);
  assert.deepEqual(personalized.pillars,{year:'辛亥',month:'丁酉',day:'丙午',hour:'癸巳'});
});

test('2027 new-year reading supports a general fallback and personalized twelve-hour chart', () => {
  const general=buildNewYear(null);
  assert.equal(general.year,2027);
  assert.equal(general.yearPillar,'丁未');
  assert.equal(general.hasChart,false);
  assert.equal(general.categories.length,4);
  assert.equal(general.quarters.length,4);
  assert.equal(general.points.length,4);
  assert.equal(general.keywords.length,3);
  const personal=buildNewYear({birthISO:'1971-09-18',calendar:'양력',time:'10:00',timePeriod:'sashi'});
  assert.equal(personal.hasChart,true);
  assert.equal(personal.pillars.year,'辛亥');
  assert.equal(personal.pillars.month,'丁酉');
  assert.equal(personal.pillars.day,'丙午');
  assert.equal(personal.timeLabel,'사시 (09~11시)');
});

test('biorhythm uses requested standard periods and provides a no-birth fallback', () => {
  const now=new Date('2026-12-18T12:00:00+09:00');
  const personal=buildBiorhythm({birthISO:'2000-01-01',time:'20:00',timePeriod:'sulshi'},now);
  const d=Math.round((Date.UTC(2026,11,18)-Date.UTC(2000,0,1))/86400000);
  assert.equal(personal.days,d);
  assert.equal(personal.rhythms.length,3);
  assert.equal(personal.series[0].points.length,15);
  for(const [key,period] of [['physical',23],['emotional',28],['intellectual',33]]){
    const value=Math.round(Math.sin(2*Math.PI*d/period)*100);
    assert.equal(personal.rhythms.find(item=>item.key===key).value,value);
    assert.equal(personal.series.find(item=>item.key===key).points[7].value,value);
  }
  assert.equal(personal.birthTime,'술시 (19~21시)');
  assert.ok(personal.restPeriod.includes('시'));
  const fallback=buildBiorhythm(null,now);
  assert.equal(fallback.hasBirth,false);
  assert.equal(fallback.days,0);
  assert.ok(fallback.rhythms.every(item=>item.value===0));
});

test('zodiac fortune selects the saved birth branch and falls back safely', () => {
  const profile={birthISO:'1971-09-18',calendar:'양력',time:'10:00',timePeriod:'sashi'};
  assert.equal(getUserZodiac(profile).id,'pig');
  assert.equal(getUserZodiac(null),null);
  const monkey=buildZodiacFortune('monkey',profile,new Date('2026-12-18T12:00:00+09:00'));
  assert.equal(monkey.sign.hanja,'申');
  assert.equal(monkey.ownZodiac,'pig');
  assert.deepEqual(monkey.birthYears.map(item=>item.year),[2004,1992,1980,1968,1956]);
  assert.equal(monkey.fields.length,4);
  assert.ok(monkey.hour.includes('시'));
  const fallback=buildZodiacFortune(undefined,null,new Date('2026-12-18T12:00:00+09:00'));
  assert.equal(fallback.sign.id,'rat');
  assert.equal(fallback.hasBirth,false);
  assert.equal(ZODIACS.length,12);
});
