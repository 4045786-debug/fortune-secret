import { solarToLunar } from 'manseryeok';
import { calculateSaju } from './saju.js';
import { TWELVE_HOURS } from './compatibility.js';

const STEMS=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const BRANCHES=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const STEM_KO=['갑','을','병','정','무','기','경','신','임','계'];
const BRANCH_KO=['자','축','인','묘','진','사','오','미','신','유','술','해'];
const DIRECTIONS=['동쪽','남동쪽','남쪽','남서쪽','서쪽','북서쪽','북쪽','북동쪽'];
const KEYWORD_PAIRS=[['안정흐름','문서점검'],['가벼운약속','차분한준비'],['계획정리','작은시작'],['여유있는선택','관계살피기'],['실속확인','균형잡기'],['정돈과휴식','꼼꼼한확인']];
const DAY_MS=86400000;
function hash(text){let h=2166136261;for(const ch of text){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function validIso(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(`${value}T00:00:00Z`);return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value}
function isoToday(now){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);const get=t=>parts.find(p=>p.type===t)?.value;return `${get('year')}-${get('month')}-${get('day')}`}
function periodAt(seed,offset=0){return TWELVE_HOURS[(seed+offset)%TWELVE_HOURS.length]}

export function buildAlmanac(dateISO=isoToday(new Date())){
  if(!validIso(dateISO))dateISO=isoToday(new Date());
  const [year,month,day]=dateISO.split('-').map(Number);
  const date=new Date(`${dateISO}T12:00:00+09:00`);
  const chart=calculateSaju({birthISO:dateISO,calendar:'양력',timeKnown:false});
  const dayPillar=chart.pillars.day;
  const dayHangul=`${STEM_KO[STEMS.indexOf(dayPillar[0])]}${BRANCH_KO[BRANCHES.indexOf(dayPillar[1])]}`;
  const lunar=solarToLunar(year,month,day);
  const lunarText=`${lunar.isLeapMonth?'윤':''}음력 ${lunar.year}년 ${lunar.month}월 ${lunar.day}일`;
  const noHands=[9,10,19,20,29,30].includes(lunar.day);
  const seed=hash(`${dateISO}|${dayPillar}|${lunar.month}-${lunar.day}`);
  const score=60+seed%36;
  const summary=score>=84?'차분히 정리하고 약속을 잡기 무난한 날이에요.':score>=72?'계획을 살피며 작은 일을 진행하기 좋은 흐름이에요.':'서두르기보다 여유를 두고 일정을 조정하면 편안해요.';
  const keywords=[...KEYWORD_PAIRS[(seed>>>4)%KEYWORD_PAIRS.length],noHands?'가벼운이동':'속도조절'];
  // 목적별 점수는 종합 지수 주변에서 제한된 폭으로 산출해 같은 기준을 공유한다.
  // 상단 지수가 높으면 목적별 점수도 함께 올라가며, 낮은 지수일 때는 과도한 낙관을 피한다.
  const fields=[
    {title:'이사·이동',offset:((seed>>>3)%13)-6,text:noHands?'이동이나 약속을 잡을 때 부담을 덜 느낄 수 있는 날로 전해집니다. 준비물과 이동 시간을 미리 확인해 보세요.':'이동 계획은 여유를 두고 확인하면 좋습니다. 중요한 일정은 교통과 준비 시간을 함께 살펴보세요.'},
    {title:'계약·문서',offset:((seed>>>7)%13)-6,text:'문서의 세부 조건과 날짜를 꼼꼼히 살펴보세요. 결정이 급하지 않다면 한 번 더 읽고 확인하는 태도가 도움이 됩니다.'},
    {title:'만남·약속',offset:((seed>>>11)%13)-6,text:'편안한 대화와 안부를 나누기 무난한 흐름이에요. 약속 시간과 서로의 기대를 간단히 맞춰 보세요.'},
    {title:'정리·시작',offset:((seed>>>15)%13)-6,text:'주변이나 생각을 정돈하고 작은 일을 시작해 보기 좋습니다. 큰 계획은 실행할 수 있는 단계로 나눠 보세요.'},
  ].map(item=>{
    const fieldScore=Math.max(0,Math.min(100,score+item.offset));
    return {...item,score:fieldScore,rating:fieldScore>=76?'좋음':fieldScore>=55?'무난':'참고'};
  });
  const lucky=periodAt(seed%TWELVE_HOURS.length),avoid=periodAt((seed%TWELVE_HOURS.length+5)%TWELVE_HOURS.length);
  const tips=['중요한 약속은 이동 시간까지 넉넉히 잡아 보세요.','결정 전에는 조건과 일정을 한 번 더 확인해 보세요.','할 일을 작은 순서로 정리하면 마음이 한결 가벼워집니다.','변수가 생겨도 여유 있게 조정할 수 있도록 빈 시간을 남겨 두세요.'];
  const dateText=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric',weekday:'long'}).format(date);
  return {dateISO,dateText,solarText:`양력 ${year}년 ${month}월 ${day}일`,lunarText,dayPillar,dayHangul,noHands,score,summary,keywords,fields,luckyTime:`${lucky.name} (${lucky.range})`,avoidTime:`${avoid.name} (${avoid.range})`,direction:DIRECTIONS[seed%DIRECTIONS.length],tip:tips[(seed>>>20)%tips.length]};
}
