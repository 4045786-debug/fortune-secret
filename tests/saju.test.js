import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSaju, calculateSamjae, compareSaju, getTerm, getCurrentSajuYear, getBranchInteractions, isValidSexagenaryPillar, getGyeokgukDisplayBasis, getTopTenGods, koreanParticle } from '../src/saju.js';
import { getSolarTerm } from 'manseryeok';
import { BIRTH_PLACES } from '../src/birth-places.js';
import { interpretSaju } from '../src/interpretation.js';
import { buildTodayFortune } from '../src/today-fortune.js';
import { tarotCards } from '../src/tarot.js';
import { analyzeCompatibility, formatSajuTime, getTraditionalHour, traditionalHourForTime, traditionalTimeLabel, correctedBirthTimeLabel } from '../src/compatibility.js';
import { getCareerRecommendation } from '../src/career-recommendation.js';
import { buildWeeklyLotto } from '../src/weekly-lotto.js';
import { interpretDream } from '../src/dream.js';
import { buildTojeong } from '../src/tojeong.js';
import { buildNewYear } from '../src/new-year.js';
import { buildBiorhythm } from '../src/biorhythm.js';
import { ZODIACS, getUserZodiac, buildZodiacFortune } from '../src/zodiac-fortune.js';
import ko from '../src/i18n/ko.js';
import en from '../src/i18n/en.js';
import { setLanguage, t } from '../src/i18n/index.js';

// User-provided golden cases stay in this test file, never in production logic.

test('current Saju year changes at the exact Lichun instant and yearly cards start there', () => {
  const lichun=getSolarTerm(2026,2).date;
  assert.equal(getCurrentSajuYear(new Date(lichun.getTime()-1)),2025);
  assert.equal(getCurrentSajuYear(lichun),2026);
  const chart=calculateSaju({birthISO:'1990-05-10',calendar:'양력',timeKnown:false});
  assert.equal(chart.yearly[0].year,chart.currentYear);
});

test('branch caution signals identify branches and their natal or annual source', () => {
  const interactions=getBranchInteractions({year:'甲子',month:'丙寅',day:'乙亥',hour:null},null,'丙午');
  assert.deepEqual(interactions.clash,{type:'clash',first:{branch:'子',source:'natal'},second:{branch:'午',source:'annual'}});
  const natal=getBranchInteractions({year:'甲子',month:'丙午',day:'乙亥',hour:null});
  assert.equal(natal.clash.first.source,'natal');
  assert.equal(natal.clash.second.source,'natal');
});

test('1988 Seoul sample includes the current Daeun branch in clash and Wonjin checks', () => {
  const chart=calculateSaju({birthISO:'1988-07-01',time:'12:00',timeKnown:true,calendar:'양력',gender:'남자',birthPlace:'seoul'});
  assert.equal(chart.luckPillars.current.hanja,'壬戌');
  assert.deepEqual(chart.branchInteractions.clash,{type:'clash',first:{branch:'辰',source:'natal'},second:{branch:'戌',source:'daeun'}});
  assert.deepEqual(chart.branchInteractions.wonjin,{type:'wonjin',first:{branch:'巳',source:'natal'},second:{branch:'戌',source:'daeun'}});
});

test('a repeated annual branch is not misclassified as a clash', () => {
  const interactions=getBranchInteractions({year:'丙午',month:'戊午',day:'庚午',hour:'壬午'},null,'丙午');
  assert.equal(interactions.clash,null);
});

test('Korean particles follow the Hangul reading of stems and branches',()=>{
  assert.equal(koreanParticle('辰','과','와'),'과');
  assert.equal(koreanParticle('戌','이','가'),'이');
  assert.equal(koreanParticle('巳','과','와'),'와');
  assert.equal(koreanParticle('午','이','가'),'가');
  assert.equal(koreanParticle('丁(화)','과','와'),'과');
  assert.equal(koreanParticle('丁(화)','을','를'),'을');
});

test('all Ten Gods have concise notes for balanced Daeun cards',()=>{
  for(const god of ['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인']){
    assert.ok(ko.modal.saju.tenGodStrengths[god],`Korean note missing: ${god}`);
    assert.ok(en.modal.saju.report.godNotes[god],`English note missing: ${god}`);
  }
});

test('same-element year advice names the Day Master and its matching element naturally',()=>{
  const advice=interpretSaju(calculateSaju({birthISO:'2026-12-18',calendar:'양력',timeKnown:false}),new Date('2026-12-25T12:00:00+09:00')).currentAdvice;
  assert.match(advice,/일간 丙\(화\)과 같은 오행으로 봅니다/);
});



test('saju enrichment returns pillar Ten Gods and hides unknown hour gods', () => {
  const known=calculateSaju({birthISO:'1971-09-18',calendar:'양력',time:'18:00',timeKnown:true,gender:'남자'});
  const unknown=calculateSaju({birthISO:'1971-09-18',calendar:'양력',timeKnown:false,gender:'남자'});
  assert.deepEqual(Object.keys(known.tenGods),['year','month','day','hour']);
  assert.ok(known.tenGods.year.stem);
  assert.ok(known.tenGods.month.branch);
  assert.equal(known.tenGods.day.stem,'일간');
  assert.ok(known.tenGods.hour.stem);
  assert.equal(unknown.tenGods.hour,null);
});

test('gyeokguk uses exposed month-branch hidden stems in root-to-residual order',()=>{
  const options={time:'12:00',timeKnown:true,calendar:'양력',birthPlace:'seoul'};
  const exposed=calculateSaju({...options,birthISO:'1971-09-18'});
  assert.equal(exposed.tenGods.month.stem,'겁재'); // Previous month-stem result
  assert.deepEqual(exposed.gyeokguk,{tenGod:'정재',stem:'辛',branch:'酉',basis:'exposedHiddenStem',special:null});
  const noExposure=calculateSaju({...options,birthISO:'1990-01-01'});
  assert.equal(noExposure.gyeokguk.tenGod,'정관');
  assert.equal(noExposure.gyeokguk.basis,'monthBranchMain');
  const residual=calculateSaju({...options,birthISO:'1980-02-05'});
  assert.equal(residual.gyeokguk.stem,'甲');
  assert.equal(residual.gyeokguk.tenGod,'편관');
  const middle=calculateSaju({...options,birthISO:'1970-02-06'});
  assert.equal(middle.gyeokguk.stem,'戊');
  assert.equal(middle.gyeokguk.tenGod,'상관');
  const special=calculateSaju({...options,birthISO:'1990-01-14'});
  assert.equal(special.tenGods.month.stem,'편인'); // Previous month-stem result
  assert.equal(special.gyeokguk.special,'geonrok');
  assert.equal(special.gyeokguk.tenGod,'비견');
  const yangin=calculateSaju({...options,birthISO:'1988-07-12'});
  assert.equal(yangin.gyeokguk.special,'yangin');
});

test('gyeokguk skips exposed Peer and Rob Wealth stems unless the month main stem is special',()=>{
  const chart=calculateSaju({birthISO:'1950-05-15',time:'16:30',timeKnown:true,calendar:'양력',birthPlace:'seoul'});
  assert.deepEqual(chart.pillars,{year:'庚寅',month:'辛巳',day:'庚戌',hour:'甲申'});
  assert.deepEqual(chart.gyeokguk,{tenGod:'편관',stem:'丙',branch:'巳',basis:'monthBranchMain',special:null});
  const basis=getGyeokgukDisplayBasis(chart.gyeokguk,chart.pillars.month);
  assert.equal(t('modal.saju.gyeokgukTenGod',{tenGod:chart.gyeokguk.tenGod})+` · ${basis}`,'월지 지장간 십신 · 편관 · 丙');
  setLanguage('en');
  assert.equal(t('modal.saju.gyeokgukGods.편관'),'Seven Killings / Drive (Pyeon-gwan)');
  assert.equal(t('modal.saju.gyeokgukTenGod',{tenGod:t('modal.saju.gyeokgukGods.편관')})+` · ${basis}`,'Month-branch hidden-stem Ten God · Seven Killings / Drive (Pyeon-gwan) · 丙');
  setLanguage('ko');
});

test('English superpower cards pair the top Ten-God label with an explanation',()=>{
  setLanguage('en');
  const label=t('modal.saju.report.secondWeapon');
  assert.equal(label,'Core Trait');
  assert.equal(t('modal.saju.report.gods.겁재'),'Bold initiative');
  assert.match(t('modal.saju.report.godNotes.겁재'),/act quickly/);
  assert.equal(t('modal.saju.report.gods.정재'),'Steady wealth');
  assert.match(t('modal.saju.report.godNotes.정재'),/stable results/);
  setLanguage('ko');
});

test('superpower cards rank Ten Gods by frequency and exclude Day Master',()=>{
  const ranked=getTopTenGods({year:{stem:'겁재',branch:'정재'},month:{stem:'겁재',branch:'정재'},day:{stem:'일간',branch:'정재'},hour:{stem:'겁재',branch:'정인'}});
  assert.deepEqual(ranked,['겁재','정재']);
  assert.deepEqual(getTopTenGods({year:{stem:'식신',branch:'일간'},day:{stem:'일간',branch:'식신'}}),['식신']);
});

test('gyeokguk display basis never fabricates an invalid sexagenary pillar',()=>{
  for(let index=0;index<60;index++)assert.ok(isValidSexagenaryPillar(`${['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'][index%10]}${['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'][index%12]}`));
  assert.equal(isValidSexagenaryPillar('庚巳'),false);
  for(const birthISO of ['1971-09-18','1990-01-14','1988-07-12']){
    const chart=calculateSaju({birthISO,calendar:'양력',time:'12:00',timeKnown:true,birthPlace:'seoul'});
    assert.ok(Object.values(chart.pillars).filter(Boolean).every(isValidSexagenaryPillar));
    const basis=getGyeokgukDisplayBasis(chart.gyeokguk,chart.pillars.month);
    assert.equal(basis,chart.gyeokguk.stem);
    assert.ok(['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'].includes(basis));
  }
  assert.equal(getGyeokgukDisplayBasis({stem:'not-a-stem'},'甲子'),'甲子');
  assert.equal(getGyeokgukDisplayBasis({stem:'not-a-stem'},'庚巳'),'—');
});

test('daeun direction, start age, 10-year pillars, and current cycle use the engine result', () => {
  const male=calculateSaju({birthISO:'1971-09-18',calendar:'양력',time:'12:00',timeKnown:true,gender:'남자'});
  const female=calculateSaju({birthISO:'1971-09-18',calendar:'양력',time:'12:00',timeKnown:true,gender:'여자'});
  assert.equal(male.luckPillars.forward,false);
  assert.equal(female.luckPillars.forward,true);
  assert.ok(male.luckPillars.startAge>=1);
  assert.ok(male.luckPillars.pillars.length>=8);
  assert.ok(male.luckPillars.pillars.every(item=>item.hanja.length===2&&item.tenGod));
  assert.ok(male.luckPillars.current===null||male.luckPillars.pillars.some(item=>item.age===male.luckPillars.current.age));
  assert.equal(calculateSaju({birthISO:'1971-09-18',calendar:'양력',timeKnown:false}).luckPillars,null);
});

test('yearly luck spans the current local year and following four years', () => {
  const chart=calculateSaju({birthISO:'1971-09-18',calendar:'양력',timeKnown:false});
  const year=new Date().getFullYear();
  assert.deepEqual(chart.yearly.map(item=>item.year),Array.from({length:5},(_,i)=>year+i));
  assert.ok(chart.yearly.every(item=>item.pillar.length===2&&item.tenGod&&item.element));
});

test('samjae entering, pressing, exiting, and none statuses match the standard branch groups', () => {
  const entering=calculateSamjae('寅',2028);
  assert.deepEqual(entering,{years:[2028,2029,2030],status:'entering'});
  assert.equal(calculateSamjae('寅',2029).status,'pressing');
  assert.equal(calculateSamjae('寅',2030).status,'exiting');
  assert.equal(calculateSamjae('寅',2031).status,'none');
  assert.deepEqual(calculateSamjae('酉',2028),{years:[2031,2032,2033],status:'none'});
});

test('four key stars, chart branch matches, and favorable element guidance are returned', () => {
  const chart=calculateSaju({birthISO:'1990-05-15',calendar:'양력',time:'14:30',timeKnown:true,gender:'여자'});
  assert.deepEqual(chart.stars.map(item=>item.key),['nobleman','peach','travel','canopy']);
  assert.ok(chart.stars.every(item=>typeof item.has==='boolean'&&Array.isArray(item.matches)));
  assert.ok(chart.favorableElement in chart.elements);
  assert.ok(chart.favorableInfo.color&&chart.favorableInfo.direction&&chart.favorableInfo.number&&chart.favorableInfo.tip);
});

test('global time-zone menu spans UTC-12 through UTC+14 with valid IANA zones', () => {
  const offsets = BIRTH_PLACES.map(place=>Number(place.offset.slice(0,3))+Number(place.offset.slice(4,6))/60*Math.sign(Number(place.offset.slice(0,3))));
  assert.ok(Math.min(...offsets)<=-12);
  assert.ok(Math.max(...offsets)>=14);
  for (const place of BIRTH_PLACES) assert.doesNotThrow(()=>new Intl.DateTimeFormat('en',{timeZone:place.timezone}),place.id);
});

test('Ja Pyeong Hak lecture examples use Seoul true solar time, historical DST, and split Zi boundary', () => {
  const cases = [
    { birthISO:'2012-02-04', time:'19:23', calendar:'양력', expected:{year:'壬辰',month:'壬寅',day:'乙未',hour:'乙酉'} },
    { birthISO:'1987-05-10', time:'14:33', calendar:'음력', expected:{year:'丁卯',month:'乙巳',day:'丙戌',hour:'乙未'} },
    { birthISO:'1958-08-08', time:'09:52', calendar:'양력', expected:{year:'戊戌',month:'己未',day:'丁巳',hour:'甲辰'} },
    { birthISO:'1976-12-20', time:'00:38', calendar:'음력', expected:{year:'丁巳',month:'壬寅',day:'甲午',hour:'丙子'} },
    { birthISO:'1994-01-17', time:'15:41', calendar:'양력', expected:{year:'癸酉',month:'乙丑',day:'癸卯',hour:'己未'} },
  ];
  for (const item of cases) {
    const { expected, ...input } = item;
    assert.deepEqual(calculateSaju({ ...input, timeKnown:true }).pillars, expected, item.birthISO);
  }
});

test('selected North American birth places apply their own time zones and longitudes', () => {
  const base = { birthISO:'2012-02-04', time:'19:23', timeKnown:true, calendar:'양력' };
  assert.deepEqual(calculateSaju({ ...base, birthPlace:'new-york' }).pillars, { year:'壬辰', month:'壬寅', day:'乙未', hour:'丙戌' });
  assert.deepEqual(calculateSaju({ ...base, birthPlace:'vancouver' }).pillars, { year:'壬辰', month:'壬寅', day:'乙未', hour:'乙酉' });
});

test('Seoul time correction keeps the solar hour branch on either side of the Sasi to Osi boundary',()=>{
  const before=calculateSaju({birthISO:'1990-05-10',time:'11:15',timeKnown:true,calendar:'양력',birthPlace:'seoul'});
  const after=calculateSaju({birthISO:'1990-05-10',time:'11:45',timeKnown:true,calendar:'양력',birthPlace:'seoul'});
  assert.equal(before.timeCorrection.periodId,'sashi');
  assert.equal(before.timeCorrection.changed,true);
  assert.equal(before.pillars.hour,'辛巳');
  assert.equal(after.timeCorrection.periodId,'oshi');
  assert.equal(after.timeCorrection.changed,false);
  assert.equal(after.pillars.hour,'壬午');
});

test('additional Korean cities and manually entered city coordinates reach the chart engine',()=>{
  for(const id of ['daegu','incheon','gwangju','daejeon','ulsan','jeju'])assert.ok(BIRTH_PLACES.some(place=>place.id===id),id);
  const input={birthISO:'1990-05-10',time:'11:15',timeKnown:true,calendar:'양력'};
  const seoul=calculateSaju({...input,birthPlace:'seoul'});
  const custom=calculateSaju({...input,birthPlace:{id:'custom',name:'Seoul',timezone:'Asia/Seoul',longitude:126.978}});
  assert.deepEqual(custom.pillars,seoul.pillars);
  assert.deepEqual(custom.timeCorrection,seoul.timeCorrection);
});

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
  assert.deepEqual(sixReading.cards.map(card=>card.key),['personality','career','romance','health']);
  assert.ok(sixReading.cards.every(card=>card.element&&card.key));
  assert.ok(sixReading.cards.find(card=>card.key==='career').month);
  assert.equal(sixReading.currentYear, 2026);
  assert.ok(sixReading.currentAdvice.includes('시간 미상으로 여섯 글자'));
  assert.ok(eightReading.currentAdvice.includes('시주까지 포함한 여덟 글자'));
});
test('detailed readings provide concrete career, relationship, romance, and health points', () => {
  const chart = calculateSaju({ birthISO:'1971-09-18', calendar:'양력', timeKnown:false });
  const reading = interpretSaju(chart, new Date(2026,11,18));
  const social = reading.cards.find(card=>card.key==='personality');
  const career = reading.cards.find(card=>card.key==='career');
  const romance = reading.cards.find(card=>card.key==='romance');
  const health = reading.cards.find(card=>card.key==='health');
  assert.equal(social.stem,chart.dayMaster.hanja);
  assert.equal(social.month,chart.pillars.month);
  assert.ok(social.tenGod);
  assert.ok(career.element in chart.elements);
  assert.equal(romance.day,chart.pillars.day);
  assert.ok(health.low.length>=1);
  assert.equal(health.hasHour,false);
});
test('detailed reading copy is complete in Korean and English for every element', () => {
  const fields={personality:['headline','firstImpression','strength','friction'],career:['headline','fields','money','caution'],romance:['headline','partner','pace','turningPoint'],health:['headline','pattern','recovery']};
  const sourceElements={wood:'목',fire:'화',earth:'토',metal:'금',water:'수'};
  for(const language of ['ko','en']){setLanguage(language);for(const [card,keys] of Object.entries(fields))for(const field of keys)for(const [element,sourceElement] of Object.entries(sourceElements)){const resolved=t(`modal.saju.details.${card}.${field}.${element}`,{month:'Ding-you (Fire Rooster)',tenGod:'Rob Wealth'});assert.ok(resolved,`${card}.${field}.${element}`);assert.ok(!resolved.startsWith('modal.saju.details.'),`${language} exposed ${sourceElement}`)}}
  setLanguage('ko');
});
test('today fortune uses the device-local day pillar and changes with date and birth chart', () => {
  const firstChart = calculateSaju({ birthISO:'1971-09-18', calendar:'양력', timeKnown:false });
  const secondChart = calculateSaju({ birthISO:'1971-09-19', calendar:'양력', time:'08:30', timeKnown:true });
  const dec18 = buildTodayFortune(firstChart, new Date(2026,11,18,12,0,0));
  const dec19 = buildTodayFortune(firstChart, new Date(2026,11,19,12,0,0));
  const otherUser = buildTodayFortune(secondChart, new Date(2026,11,18,12,0,0));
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
test('compatibility copy resolves for every relationship type and all three detailed cards in KR and EN', () => {
  const relationKeys=['same','firstSupports','secondSupports','firstControls','secondControls'];
  for(const language of ['ko','en']){
    setLanguage(language);
    const lines=[t('compatibilityCopy.balance.headline'),t('compatibilityCopy.balance.noPairHeadline'),t('compatibilityCopy.balance.pair',{giver:'A',receiver:'B',element:'Wood',effect:t('compatibilityCopy.balance.effects.wood')}),t('compatibilityCopy.balance.noPair',{shared:'Wood, Earth'}),t('compatibilityCopy.labels.works'),t('compatibilityCopy.labels.friction')];
    for(const relation of relationKeys){
      for(const key of ['communication','affection','friendship','cooperation'])for(const field of ['headline','good','friction'])lines.push(t(`compatibilityCopy.cards.${key}.${field}.${relation}`,{first:'A',second:'B',firstDay:'Eul-chuk',secondDay:'Byeong-o'}));
      lines.push(t(`compatibilityCopy.advice.${relation}`,{first:'A',second:'B'}));
    }
    const modes=['friends','dating','couples','colleagues'];
    for(const mode of modes){
      lines.push(t(`compatibilityCopy.cooperationByMode.${mode}.title`));
      for(const section of ['good','friction'])for(const relation of relationKeys)lines.push(t(`compatibilityCopy.cooperationByMode.${mode}.${section}.${relation}`,{first:'A',second:'B'}));
    }
    for(const section of ['good','friction']){
      const modeCopy=modes.slice(0,3).map(mode=>t(`compatibilityCopy.cooperationByMode.${mode}.${section}.same`,{first:'A',second:'B'}));
      assert.equal(new Set(modeCopy).size,3,`${language} ${section} copy should differ across friends, dating, and couples`);
    }
    const modeCopyText=modes.flatMap(mode=>['good','friction'].flatMap(section=>relationKeys.map(relation=>t(`compatibilityCopy.cooperationByMode.${mode}.${section}.${relation}`,{first:'A',second:'B'})))).join(' ');
    assert.ok(language==='ko'?/더치페이/.test(modeCopyText)&&/저축 목표/.test(modeCopyText)&&/마감/.test(modeCopyText):/split costs/.test(modeCopyText)&&/savings goals/.test(modeCopyText)&&/deadlines/.test(modeCopyText));
    assert.equal(t('modal.compat.friendshipTitle'),language==='ko'?'우정·신뢰':'Friendship and Trust');
    assert.ok(!/love|affection|dating|연애|애정/i.test(t('compatibilityCopy.cards.friendship.headline.same')));
    for(const element of ['wood','fire','earth','metal','water']){lines.push(t(`compatibilityCopy.balance.effects.${element}`));lines.push(t(`compatibilityCopy.elementNames.${element}`))}
    assert.ok(lines.every(line=>line&&!line.startsWith('compatibilityCopy.')),`${language} has an unresolved compatibility key`);
  }
  setLanguage('ko');
});

test('notification toast and blank compatibility partner are localized in both languages',()=>{
  for(const language of ['ko','en']){
    setLanguage(language);
    assert.equal(t('navigation.noNotifications'),language==='ko'?'새로운 알림이 없습니다':'No new notifications');
    assert.equal(t('modal.common.partner'),language==='ko'?'상대방':'Partner');
  }
  setLanguage('ko');
});

test('Explore Readings launcher has localized labels for all twelve menu destinations', () => {
  const keys=['today','saju','compat','tarot','dream','weekly','tojeong','year','bio','zodiac','reading','calendar'];
  for(const language of ['ko','en']){
    setLanguage(language);
    assert.equal(t('exploreLauncher.title'),language==='ko'?'운세 둘러보기':'Explore Readings');
    assert.equal(t('exploreLauncher.subtitle'),language==='ko'?'원하는 운세를 선택해 바로 확인해 보세요.':'Choose a reading to get started.');
    for(const key of keys){const label=t(`exploreLauncher.items.${key}`);assert.ok(label&&!label.startsWith('exploreLauncher.'),`${language} missing launcher label: ${key}`)}
  }
  setLanguage('ko');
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

test('2027 Tojeong reading uses Jeong-mi and reflects a saved saju chart', () => {
  const general=buildTojeong(null);
  assert.equal(general.year,2027);
  assert.equal(general.yearPillar,'丁未');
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
test('corrected birth hour is shared by Saju, Tojeong, New Year, and biorhythm', () => {
  const profile={birthISO:'1988-07-01',calendar:'양력',time:'12:00',timePeriod:'oshi',gender:'남자',birthPlace:'seoul'};
  const chart=calculateSaju({...profile,timeKnown:true});
  assert.equal(chart.timeCorrection.solar,'10:24');
  assert.equal(chart.timeCorrection.periodId,'sashi');
  assert.equal(correctedBirthTimeLabel(chart,profile),'사시 (09~11시)');
  assert.equal(traditionalTimeLabel(undefined,'sashi'),'사시 (09~11시)');
  assert.equal(buildTojeong(profile,2027).timeLabel,'사시 (09~11시)');
  assert.equal(buildNewYear(profile,2027).timeLabel,'사시 (09~11시)');
  assert.equal(buildBiorhythm(profile,new Date(2026,11,18)).birthTime,'사시 (09~11시)');
});
test('Tojeong uses the traditional 8-6-3 calculation and names the sample gua', () => {
  const result=buildTojeong({birthISO:'1988-07-01',calendar:'양력',time:'12:00',gender:'남자',birthPlace:'seoul'},2027);
  assert.deepEqual([result.guaParts.upper,result.guaParts.middle,result.guaParts.lower],[3,3,1]);
  assert.equal(result.gua,331);
  assert.equal(result.guaParts.yearPillar,'丁未');
  assert.equal(result.guaParts.monthPillar,'丙午');
  assert.equal(result.guaParts.dayPillar,'壬申');
  assert.equal(result.guaParts.traditionalName,'양적대고 수롱천금(陽翟大賈 手弄千金)');
});
test('Tojeong body, guidance, and cautions distinguish all 144 gua in Korean and English', () => {
  for (const dictionary of [ko, en]) {
    for (const field of ['body','guide','caution']) {
      const readings=new Set();
      for (let upper=0;upper<8;upper++) for (let middle=0;middle<6;middle++) for (let lower=0;lower<3;lower++) {
        readings.add([dictionary.tojeongCopy.guaReading.upper[upper][field],dictionary.tojeongCopy.guaReading.middle[middle][field],dictionary.tojeongCopy.guaReading.lower[lower][field]].join(' '));
      }
      assert.equal(readings.size,144,`${field} should be unique across 144 gua`);
    }
  }
});
test('Saju and career report use the same strongest Ten God career recommendation', () => {
  const chart=calculateSaju({birthISO:'1988-07-01',calendar:'양력',time:'12:00',timeKnown:true,gender:'남자',birthPlace:'seoul'});
  const [primary]=getTopTenGods(chart.tenGods),recommendation=getCareerRecommendation(chart);
  assert.equal(primary,'상관');
  assert.deepEqual(recommendation,{tenGod:'상관',family:'maker'});
  assert.equal(ko.modal.saju.detailSignature.replace('{tenGod}',ko.modal.saju.tenGods[primary]).replace('{tenGodObjectParticle}','을'),'가장 많은 십신 상관을 기준으로 본 해석입니다.');
  assert.equal(en.modal.saju.detailSignature.replace('{tenGod}',en.modal.saju.tenGods[primary]),'This reading is based on your most frequent Ten God: Hurting Officer.');
  assert.equal(en.modal.saju.report.roleTag,'Most frequent Ten God');
  assert.equal(ko.modal.career.profiles[recommendation.family].examples,'마케팅·광고, 영상·미디어, 영업·PR, 콘텐츠 기획·제작');
  assert.equal(en.modal.career.profiles[recommendation.family].examples,'Marketing and advertising, video and media, sales and PR, content strategy and production');
});
test('Tojeong KR/EN render copy resolves overall, all area cards, and score-banded monthly readings', () => {
  const result=buildTojeong({birthISO:'1971-09-18',calendar:'양력',timeKnown:false,gender:'남자'},2027);
  const band=score=>score>=82?'high':score<=64?'low':'mid';
  for(const language of ['ko','en']){
    setLanguage(language);
    const lines=[t('tojeongCopy.overallHeadline'),t('tojeongCopy.overallPersonal',{year:2027,dayMaster:'丙',element:'Fire'})];
    for(let i=0;i<4;i++)for(const field of ['headline','a','b'])lines.push(t(`tojeongCopy.categories.${i}.${field}`));
    for(const item of result.monthly)lines.push(t(`tojeongCopy.monthCopy.${band(item.score)}.${item.month-1}`));
    for(let i=0;i<2;i++)for(const field of ['title','text']){lines.push(t(`tojeongCopy.guides.${i}.${field}`));lines.push(t(`tojeongCopy.cautions.${i}.${field}`))}
    assert.ok(lines.every(line=>line&&!line.startsWith('tojeongCopy.')),`${language} has an unresolved Tojeong key`);
    assert.ok([3,4,10].every(month=>lines.some(line=>line===t(`tojeongCopy.monthCopy.${band(result.monthly[month-1].score)}.${month-1}`))));
  }
  setLanguage('ko');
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
test('New Year KR/EN copy resolves for personalized summary, all areas, scored quarters, points, and resolution', () => {
  const result=buildNewYear({birthISO:'1971-09-18',calendar:'양력',gender:'남자',timeKnown:false},2027),band=score=>score>=84?'high':score<=72?'low':'mid',elementKey=({목:'wood',화:'fire',토:'earth',금:'metal',수:'water'})[result.element];
  for(const language of ['ko','en']){
    setLanguage(language);
    const lines=[t(`newYearCopy.top.${band(result.score)}`),t('newYearCopy.totalHeadline'),t(`newYearCopy.personal.${elementKey}`,{stem:'Byeong'}),t('newYearCopy.areas'),t('newYearCopy.quarters'),t('newYearCopy.points'),t('newYearCopy.resolutionTitle'),t('newYearCopy.scoreLabel')];
    for(let i=0;i<4;i++)for(const field of ['headline','opportunity','caution'])lines.push(t(`newYearCopy.categories.${i}.${field}`));
    for(let i=0;i<4;i++)lines.push(t(`newYearCopy.quarterCopy.${band(result.quarters[i].score)}.${i}`));
    for(const field of ['habit','resolution'])lines.push(t(`newYearCopy.${field}.${elementKey}`));
    for(let i=0;i<3;i++)lines.push(t(`newYearCopy.keywords.${elementKey}.${i}`));
    assert.ok(lines.every(line=>line&&!line.startsWith('newYearCopy.')),`${language} has an unresolved new-year key`);
  }
  setLanguage('ko');
});

test('biorhythm uses requested standard periods and provides a no-birth fallback', () => {
  const now=new Date(2026,11,18,12,0,0);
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
  const monkey=buildZodiacFortune('monkey',profile,new Date(2026,11,18,12,0,0));
  assert.equal(monkey.sign.hanja,'申');
  assert.equal(monkey.ownZodiac,'pig');
  assert.deepEqual(monkey.birthYears.map(item=>item.year),[2004,1992,1980,1968,1956]);
  assert.equal(monkey.fields.length,4);
  assert.ok(monkey.hour.includes('시'));
  const fallback=buildZodiacFortune(undefined,null,new Date(2026,11,18,12,0,0));
  assert.equal(fallback.sign.id,'rat');
  assert.equal(fallback.hasBirth,false);
  assert.equal(ZODIACS.length,12);
});
