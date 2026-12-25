import { calculateFourPillars, getHeavenlyStemElement, getEarthlyBranchElement, getSolarTerm, lunarToSolar, getTenGod, getBranchTenGod, equationOfTimeMinutes } from 'manseryeok';
import { getBirthPlace } from './birth-places.js';

const ELEMENT_LABELS = { 목: '목', 화: '화', 토: '토', 금: '금', 수: '수' };
const hanjaStems = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const hanjaBranches = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const stemHangul = ['갑','을','병','정','무','기','경','신','임','계'];
const branchHangul = ['자','축','인','묘','진','사','오','미','신','유','술','해'];
const monthBranchHiddenStems={子:['癸'],丑:['己','癸','辛'],寅:['甲','丙','戊'],卯:['乙'],辰:['戊','乙','癸'],巳:['丙','戊','庚'],午:['丁','己'],未:['己','丁','乙'],申:['庚','壬','戊'],酉:['辛'],戌:['戊','辛','丁'],亥:['壬','甲']};
const TEN_GOD_ORDER=['비견','겁재','식신','상관','편재','정재','편관','정관','편인','정인'];
const samjaeGroups=[{birth:['寅','午','戌'],years:['申','酉','戌']},{birth:['巳','酉','丑'],years:['亥','子','丑']},{birth:['申','子','辰'],years:['寅','卯','辰']},{birth:['亥','卯','未'],years:['巳','午','未']}];
const hourPeriodIds=['jasi','chuksi','inshi','myosi','jinshi','sashi','oshi','mishi','shinshi','yushi','sulshi','haeshi'];
const branchRelations={
  clash:[['子','午'],['丑','未'],['寅','申'],['卯','酉'],['辰','戌'],['巳','亥']],
  punishment:[['子','卯'],['寅','巳'],['巳','申'],['申','寅'],['丑','戌'],['戌','未'],['未','丑']],
  wonjin:[['子','未'],['丑','午'],['寅','酉'],['卯','申'],['辰','亥'],['巳','戌']],
};
const selfPunishmentBranches=['辰','午','酉','亥'];

const HANJA_READINGS={子:'자',丑:'축',寅:'인',卯:'묘',辰:'진',巳:'사',午:'오',未:'미',申:'신',酉:'유',戌:'술',亥:'해',甲:'갑',乙:'을',丙:'병',丁:'정',戊:'무',己:'기',庚:'경',辛:'신',壬:'임',癸:'계'};
export function koreanParticle(word,withBatchim,withoutBatchim){
  const chars=[...String(word??'')],last=chars.at(-1);
  if(!last)return withoutBatchim;
  const code=last.charCodeAt(0);
  if(code>=0xAC00&&code<=0xD7A3)return (code-0xAC00)%28?withBatchim:withoutBatchim;
  const hanja=[...chars].reverse().find(char=>HANJA_READINGS[char]);
  const reading=HANJA_READINGS[hanja];
  if(!reading)return withoutBatchim;
  return (reading.charCodeAt(0)-0xAC00)%28?withBatchim:withoutBatchim;
}

export function getCurrentSajuYear(date=new Date()){
  const year=date.getFullYear();
  return date>=getSolarTerm(year,2).date?year:year-1;
}

export function getBranchInteractions(pillars,daeunPillar=null,annualPillar=null){
  const sources=['year','month','day','hour'].map(key=>({branch:pillars?.[key]?.[1],source:'natal'})).filter(item=>item.branch);
  if(daeunPillar)sources.push({branch:String(daeunPillar).slice(-1),source:'daeun'});
  if(annualPillar)sources.push({branch:String(annualPillar).slice(-1),source:'annual'});
  return Object.fromEntries(Object.entries(branchRelations).map(([type,pairs])=>{
    let match=null;
    for(let i=0;i<sources.length&&!match;i++)for(let j=i+1;j<sources.length;j++){
      const first=sources[i],second=sources[j];
      const paired=first.branch!==second.branch&&pairs.some(pair=>(pair[0]===first.branch&&pair[1]===second.branch)||(pair[1]===first.branch&&pair[0]===second.branch));
      const repeated=type==='punishment'&&first.branch===second.branch&&selfPunishmentBranches.includes(first.branch);
      if(paired||repeated){match={type,first,second};break}
    }
    return [type,match];
  }));
}

function hourPeriodForTime(time){
  const [hour,minute]=String(time||'00:00').split(':').map(Number),decimal=hour+minute/60;
  if(decimal>=23.5||decimal<1.5)return 'jasi';
  return hourPeriodIds[Math.floor((decimal+1)/2)]||'jasi';
}

export function getTopTenGods(tenGods){
  const counts=new Map();
  for(const pillar of Object.values(tenGods||{}))for(const position of ['stem','branch']){
    const god=pillar?.[position];
    if(TEN_GOD_ORDER.includes(god))counts.set(god,(counts.get(god)||0)+1);
  }
  return [...counts].sort(([a,countA],[b,countB])=>countB-countA||TEN_GOD_ORDER.indexOf(a)-TEN_GOD_ORDER.indexOf(b)).slice(0,2).map(([god])=>god);
}

export function isValidSexagenaryPillar(pillar){
  if(typeof pillar!=='string'||pillar.length!==2)return false;
  const stemIndex=hanjaStems.indexOf(pillar[0]),branchIndex=hanjaBranches.indexOf(pillar[1]);
  return stemIndex>=0&&branchIndex>=0&&stemIndex%2===branchIndex%2;
}

export function getGyeokgukDisplayBasis(gyeokguk,monthPillar){
  if(gyeokguk&&hanjaStems.includes(gyeokguk.stem))return gyeokguk.stem;
  return isValidSexagenaryPillar(monthPillar)?monthPillar:'—';
}

export function calculateSamjae(birthBranch, year) {
  const group=samjaeGroups.find(item=>item.birth.includes(birthBranch));
  if(!group)return {years:[],status:'none'};
  const branchIndex=y=>((y-4)%12+12)%12;
  const currentIndex=group.years.indexOf(hanjaBranches[branchIndex(year)]);
  let startYear=currentIndex>=0?year-currentIndex:year;
  if(currentIndex<0)for(let offset=1;offset<=12;offset++)if(hanjaBranches[branchIndex(year+offset)]===group.years[0]){startYear=year+offset;break;}
  const years=[startYear,startYear+1,startYear+2],index=year-startYear;
  return {years,status:index>=0&&index<3?['entering','pressing','exiting'][index]:'none'};
}

/**
 * Birth date and time are interpreted in the selected city's IANA time zone.
 * The local wall time is converted to an equivalent KST wall time so the
 * package can use the correct absolute instant; longitude and equation of time
 * then supply local apparent solar time. Intl time-zone data supplies historical
 * offsets and DST. splitJasi keeps the civil date's day pillar at 23:00 while
 * using the next day stem for the Zi-hour pillar.
 */
function localWallToKstFields(year,month,day,hour,minute,timezone){
  const wall=Date.UTC(year,month-1,day,hour,minute);
  const offsetAt=instant=>{const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:timezone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(instant)).filter(p=>p.type!=='literal').map(p=>[p.type,Number(p.value)]));return Math.round((Date.UTC(parts.year,parts.month-1,parts.day,parts.hour,parts.minute)-instant)/60000)};
  let instant=wall-offsetAt(wall)*60000;for(let i=0;i<2;i++)instant=wall-offsetAt(instant)*60000;
  const kstWall=new Date(instant+540*60000);return [kstWall.getUTCFullYear(),kstWall.getUTCMonth()+1,kstWall.getUTCDate(),kstWall.getUTCHours(),kstWall.getUTCMinutes()];
}

export function calculateSaju(input) {
  let [year, month, day] = input.birthISO.split('-').map(Number);
  const [hour, minute] = input.timeKnown ? input.time.split(':').map(Number) : [12, 0];
  const lunar = input.calendar !== '양력';
  const lunarSolar = lunar ? lunarToSolar(year,month,day,input.calendar==='음력 윤달') : null;
  if(lunarSolar)[year,month,day]=[lunarSolar.year,lunarSolar.month,lunarSolar.day];
  const place=getBirthPlace(input.birthPlace);
  const [calcYear,calcMonth,calcDay,calcHour,calcMinute]=localWallToKstFields(year,month,day,hour,minute,place.timezone);
  const result = calculateFourPillars({
    year:calcYear, month:calcMonth, day:calcDay, hour:calcHour, minute:calcMinute,
    isLunar: false,
    trueSolarTime:{longitude:place.longitude,applyEquationOfTime:true,applyHistoricalDst:false},
    isLeapMonth: false,
    gender: input.gender === '남자' ? 'male' : input.gender === '여자' ? 'female' : undefined,
    dayBoundary: 'splitJasi',
  });
  const obj = result.toHanjaObject();
  const pillars = {
    year: obj.year.hanja,
    month: obj.month.hanja,
    day: obj.day.hanja,
    hour: input.timeKnown ? obj.hour.hanja : null,
  };
  let timeCorrection=null;
  if(input.timeKnown){
    const instantUTC=Date.UTC(calcYear,calcMonth-1,calcDay,calcHour,calcMinute)-540*60000;
    const apparentMs=instantUTC+(place.longitude*4+equationOfTimeMinutes(instantUTC))*60000;
    const apparent=new Date(apparentMs),solarTime=`${String(apparent.getUTCHours()).padStart(2,'0')}:${String(apparent.getUTCMinutes()).padStart(2,'0')}`;
    const periodId=hourPeriodIds[hanjaBranches.indexOf(pillars.hour[1])]||'jasi';
    timeCorrection={input:input.time,solar:solarTime,periodId,changed:hourPeriodForTime(input.time)!==periodId};
  }
  if(Object.values(pillars).some(pillar=>pillar!==null&&!isValidSexagenaryPillar(pillar)))throw new Error('Calculated pillar is not a valid sexagenary pair');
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
  const tenGods=Object.fromEntries(['year','month','day','hour'].map(name=>[name,input.timeKnown?result.tenGods?.[name]||null:name==='hour'?null:result.tenGods?.[name]||null]));
  const monthBranch=pillars.month[1],hiddenStems=monthBranchHiddenStems[monthBranch]||[],visibleStems=[pillars.year[0],pillars.month[0],...(input.timeKnown&&pillars.hour?[pillars.hour[0]]:[])],monthMainTenGod=hiddenStems[0]?getTenGod(dayMaster,stemHangul[hanjaStems.indexOf(hiddenStems[0])]):null,exposedHiddenStem=hiddenStems.find(stem=>visibleStems.includes(stem)&&!['비견','겁재'].includes(getTenGod(dayMaster,stemHangul[hanjaStems.indexOf(stem)]))),gyeokgukStem=exposedHiddenStem||hiddenStems[0],gyeokgukTenGod=gyeokgukStem?getTenGod(dayMaster,stemHangul[hanjaStems.indexOf(gyeokgukStem)]):null,gyeokguk={tenGod:gyeokgukTenGod,stem:gyeokgukStem,branch:monthBranch,basis:exposedHiddenStem?'exposedHiddenStem':'monthBranchMain',special:monthMainTenGod==='비견'?'geonrok':monthMainTenGod==='겁재'?'yangin':null};
  const birthYear=Number(input.birthISO.slice(0,4)),now=new Date(),localYear=now.getFullYear(),currentYear=getCurrentSajuYear(now),age=Math.max(0,localYear-birthYear-(now.getMonth()+1<month||now.getMonth()+1===month&&now.getDate()<day?1:0));
  const pillarHanja=korean=>{const stem=stemHangul.indexOf(korean[0]),branch=branchHangul.indexOf(korean[1]);return `${hanjaStems[stem]}${hanjaBranches[branch]}`};
  const luckPillarItems=result.luckPillars?.pillars.map(item=>({...item,hanja:pillarHanja(item.korean),tenGod:getTenGod(dayMaster,item.pillar.heavenlyStem)}))||[],currentLuckPillar=result.luckPillars?.pillars.find((item,index,all)=>age>=item.age&&(index===all.length-1||age<all[index+1].age))||null,luckPillars=result.luckPillars?{...result.luckPillars,pillars:luckPillarItems,current:luckPillarItems.find(item=>item.age===currentLuckPillar?.age)||null}:null;
  const yearStemIndex=y=>((y-4)%10+10)%10,yearBranchIndex=y=>((y-4)%12+12)%12;
  const yearly=Array.from({length:5},(_,i)=>{const year=currentYear+i,stem=hanjaStems[yearStemIndex(year)],branch=hanjaBranches[yearBranchIndex(year)],element=getHeavenlyStemElement(stemHangul[yearStemIndex(year)]),relation=getTenGod(dayMaster,stemHangul[yearStemIndex(year)]);return {year,pillar:`${stem}${branch}`,tenGod:relation,element}});
  const samjae=calculateSamjae(pillars.year[1],currentYear);
  const branchInteractions=getBranchInteractions(pillars,luckPillars?.current?.hanja,yearly[0]?.pillar);
  const starsMap={nobleman:{甲:['丑','未'],戊:['丑','未'],庚:['丑','未'],乙:['子','申'],己:['子','申'],丙:['亥','酉'],丁:['亥','酉'],辛:['寅','午'],壬:['卯','巳'],癸:['卯','巳']},peach:{申:'酉',子:'酉',辰:'酉',寅:'卯',午:'卯',戌:'卯',巳:'午',酉:'午',丑:'午',亥:'子',卯:'子',未:'子'},travel:{申:'寅',子:'寅',辰:'寅',寅:'申',午:'申',戌:'申',巳:'亥',酉:'亥',丑:'亥',亥:'巳',卯:'巳',未:'巳'},canopy:{申:'辰',子:'辰',辰:'辰',寅:'戌',午:'戌',戌:'戌',巳:'丑',酉:'丑',丑:'丑',亥:'未',卯:'未',未:'未'}};
  const chartBranches=Object.entries(pillars).filter(([key,value])=>value&& (key!=='hour'||input.timeKnown)).map(([key,value])=>({pillar:key,branch:value[1]}));
  const starTargets={nobleman:starsMap.nobleman[dayMasterHanja],peach:[...new Set([starsMap.peach[pillars.year[1]],starsMap.peach[pillars.day[1]]])],travel:[...new Set([starsMap.travel[pillars.year[1]],starsMap.travel[pillars.day[1]]])],canopy:[...new Set([starsMap.canopy[pillars.year[1]],starsMap.canopy[pillars.day[1]]])]};
  const stars=Object.entries(starTargets).map(([key,targets])=>{const list=Array.isArray(targets)?targets:[targets];const matches=chartBranches.filter(item=>list.includes(item.branch));return {key,targets:list,has:matches.length>0,matches}});
  const favorableElement=Object.keys(elements).reduce((best,key)=>elements[key]<elements[best]?key:best,Object.keys(elements)[0]);
  const favorableInfo={목:{color:'초록색',direction:'동쪽',number:'3·8',tip:'새로운 배움을 짧게 시작하고 계획을 한 단계씩 키워 보세요.'},화:{color:'빨강·주황',direction:'남쪽',number:'2·7',tip:'햇빛과 가벼운 움직임을 더하고 따뜻한 대화를 나눠 보세요.'},토:{color:'노랑·베이지',direction:'중앙·남서쪽',number:'5·10',tip:'생활 공간과 일정을 정돈하고 꾸준한 루틴을 만들어 보세요.'},금:{color:'흰색·회색',direction:'서쪽',number:'4·9',tip:'물건과 할 일을 정리해 우선순위를 간결하게 세워 보세요.'},수:{color:'검정·남색',direction:'북쪽',number:'1·6',tip:'잠깐 멈춰 생각을 기록하고 휴식과 수분을 챙겨 보세요.'}}[favorableElement];
  return { pillars, elements, dayMaster: { hanja: dayMasterHanja, hangul: dayMaster }, lunarSolar, tenGods, gyeokguk, luckPillars, yearly, samjae, stars, favorableElement, favorableInfo, timeCorrection, currentYear, branchInteractions, age };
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

