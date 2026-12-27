import { calculateSaju } from './saju.js';
import { TWELVE_HOURS } from './compatibility.js';

export const ZODIACS=[
  {id:'rat',name:'쥐',hanja:'子',tone:'관찰과 유연함',strength:'정보를 빠르게 살피는 감각',keywords:['유연한소통','작은성취','속도조절'],color:'짙은 남색',direction:'북쪽',activity:'새 정보를 정리하고 우선순위를 정해 보세요.'},
  {id:'ox',name:'소',hanja:'丑',tone:'꾸준함과 신뢰',strength:'맡은 일을 차근히 이어가는 힘',keywords:['꾸준한실행','신뢰쌓기','실속점검'],color:'베이지색',direction:'북동쪽',activity:'미뤄 둔 일 하나를 끝까지 마무리해 보세요.'},
  {id:'tiger',name:'호랑이',hanja:'寅',tone:'용기와 추진력',strength:'새로운 일을 시작하는 결단력',keywords:['새로운시도','분명한목표','여유있는속도'],color:'초록색',direction:'동북쪽',activity:'생각해 둔 계획을 작은 첫 단계로 옮겨 보세요.'},
  {id:'rabbit',name:'토끼',hanja:'卯',tone:'배려와 조화',strength:'주변의 분위기를 읽는 섬세함',keywords:['부드러운대화','관계의온도','균형찾기'],color:'연분홍색',direction:'동쪽',activity:'편안한 안부와 감사 인사를 건네 보세요.'},
  {id:'dragon',name:'용',hanja:'辰',tone:'큰 시야와 자신감',strength:'목표를 세우고 사람을 모으는 힘',keywords:['기회포착','방향점검','차분한확인'],color:'금색',direction:'동남쪽',activity:'중요한 목표를 구체적인 일정으로 나눠 보세요.'},
  {id:'snake',name:'뱀',hanja:'巳',tone:'통찰과 신중함',strength:'상황의 변화를 세밀하게 살피는 감각',keywords:['꼼꼼한확인','집중양호','한걸음씩'],color:'보라색',direction:'남동쪽',activity:'조용히 집중할 시간을 정해 중요한 일을 처리해 보세요.'},
  {id:'horse',name:'말',hanja:'午',tone:'활력과 개방성',strength:'사람들과 움직이며 기회를 만드는 에너지',keywords:['활기있는교류','기분전환','속도조절'],color:'주황색',direction:'남쪽',activity:'가벼운 산책이나 짧은 만남으로 활력을 더해 보세요.'},
  {id:'goat',name:'양',hanja:'未',tone:'온화함과 협력',strength:'서로의 필요를 조율하는 배려',keywords:['협력의기회','마음돌봄','실속있는선택'],color:'연두색',direction:'남서쪽',activity:'혼자 맡은 일은 주변과 나누어 진행해 보세요.'},
  {id:'monkey',name:'원숭이',hanja:'申',tone:'재치와 응용력',strength:'상황에 맞는 해결책을 찾는 순발력',keywords:['유연한소통','아이디어정리','작은성취'],color:'하늘색',direction:'서남쪽',activity:'떠오른 아이디어를 메모하고 하나를 골라 실행해 보세요.'},
  {id:'rooster',name:'닭',hanja:'酉',tone:'정확함과 정돈',strength:'세부를 확인하고 완성도를 높이는 힘',keywords:['기준정리','꼼꼼한확인','마무리집중'],color:'흰색',direction:'서쪽',activity:'일정이나 문서를 검토하고 빠진 부분을 정리해 보세요.'},
  {id:'dog',name:'개',hanja:'戌',tone:'책임감과 의리',strength:'믿음을 지키고 함께하는 사람을 돕는 태도',keywords:['약속지키기','따뜻한관계','균형있는책임'],color:'황토색',direction:'북서쪽',activity:'중요한 약속을 챙기고 부담은 나누어 보세요.'},
  {id:'pig',name:'돼지',hanja:'亥',tone:'너그러움과 여유',strength:'사람과 기회를 편안하게 받아들이는 마음',keywords:['마음의여유','좋은인연','차분한판단'],color:'짙은 초록색',direction:'북북서쪽',activity:'좋아하는 사람과 편안한 식사나 대화를 나눠 보세요.'},
];
const DAY_MS=86400000;
const BIRTH_YEAR_ADVICE=[
  '쌓아 온 경험을 바탕으로 중요한 선택을 차분히 살펴보세요.',
  '새 제안은 조건을 확인한 뒤 감당할 수 있는 범위부터 시작해 보세요.',
  '주변과 계획을 나누면 놓친 정보와 현실적인 도움을 얻기 좋습니다.',
  '지출과 일정을 한 번 정리하면 마음의 여유를 만드는 데 도움이 됩니다.',
  '익숙한 강점을 꾸준히 활용하고, 무리한 변화는 작은 단계로 나눠 보세요.',
  '약속과 우선순위를 분명히 하면 관계와 일의 균형을 잡기 좋습니다.',
];
const BIRTH_YEAR_ADVICE_BY_YEAR={
  1956:'경험에서 얻은 기준을 살려 익숙한 일부터 차분히 정리해 보세요.',
  1964:'주변의 조언을 참고하되 중요한 선택은 자신의 속도로 살펴보세요.',
  1976:'새로운 제안은 조건과 일정을 확인한 뒤 실천 가능한 범위부터 시작해 보세요.',
  1988:'쌓아 온 역량을 드러낼 기회가 있습니다. 우선순위를 정해 하나씩 진행해 보세요.',
  2000:'관심 분야를 넓히기 좋은 때입니다. 작은 시도로 경험을 쌓아 보세요.',
  2012:'배움과 새로운 경험에 열린 태도가 도움이 됩니다. 무리하지 말고 한 걸음씩 가세요.',
  2024:'주변의 따뜻한 도움을 받으며 편안한 일과를 이어가 보세요.',
};
function validBirthDate(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const date=new Date(`${value}T00:00:00Z`);return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value}
function hash(text){let h=2166136261;for(const ch of text){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function todayLocal(now){return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
function scoreFor(text){return 62+hash(text)%34}
function makeAdvice(sign,score,day){
  const money=score>=82?`실속을 챙길 기회가 있어요. ${sign.strength}을 살려 제안의 조건을 꼼꼼히 확인해 보세요.`:`지출 계획을 먼저 확인하면 마음이 편합니다. 작은 기회도 서두르지 말고 살펴보세요.`;
  const work=score>=78?`${sign.tone}이 일의 흐름에 도움이 될 수 있어요. 중요한 일은 우선순위를 정해 진행해 보세요.`:`해야 할 일을 작게 나누어 하나씩 마무리해 보세요. 주변의 의견을 들으면 놓친 부분을 찾기 좋습니다.`;
  const social=day%2===0?`${sign.tone}을 바탕으로 대화를 이어가 보세요. 짧은 안부나 구체적인 감사 표현이 관계를 부드럽게 합니다.`:`상대의 속도를 살피며 말하면 오해를 줄일 수 있어요. 약속은 여유 있게 조율해 보세요.`;
  const health=score<72?'일정 사이에 짧은 휴식을 넣고 수면 시간을 지켜 보세요. 무리한 계획은 줄여도 괜찮습니다.':'활동하기 무난한 흐름이에요. 가벼운 움직임과 충분한 수분 섭취로 컨디션을 유지해 보세요.';
  return [{title:'재물·금전',score:scoreFor(`${sign.id}|${day}|money`),text:money},{title:'일·학업',score:scoreFor(`${sign.id}|${day}|work`),text:work},{title:'대인·연애',score:scoreFor(`${sign.id}|${day}|people`),text:social},{title:'건강·컨디션',score:scoreFor(`${sign.id}|${day}|health`),text:health}];
}

export function getUserZodiac(profile){
  if(!validBirthDate(profile?.birthISO))return null;
  try{const timeKnown=Boolean(profile.time&&profile.time!=='시간 모름');const chart=calculateSaju({birthISO:profile.birthISO,time:timeKnown?profile.time:'00:00',timeKnown,calendar:profile.calendar||'양력',gender:profile.gender,birthPlace:profile.birthPlace||'seoul'});return ZODIACS.find(sign=>sign.hanja===chart.pillars.year[1])||null}catch{return null}
}

export function buildZodiacFortune(zodiacId='rat',profile=null,now=new Date()){
  const sign=ZODIACS.find(item=>item.id===zodiacId)||ZODIACS[0];
  const date=todayLocal(now),hasBirth=validBirthDate(profile?.birthISO);
  const birthYear=hasBirth?Number(profile.birthISO.slice(0,4)):null;
  const day=Math.floor(Date.UTC(...date.split('-').map(Number).map((v,i)=>i===1?v-1:v))/DAY_MS);
  const rawScore=scoreFor(`${date}|${sign.id}|${birthYear||'guest'}`);
  const zodiacIndex=ZODIACS.findIndex(item=>item.id===sign.id);
  const baseYear=1956+((zodiacIndex-8+12)%12);
  const latestYear=baseYear+12*Math.floor((2004-baseYear)/12);
  const bornYears=Array.from({length:5},(_,i)=>latestYear-12*i);
  const adviceOffset=hash(`${date}|${sign.id}|year-advice`)%BIRTH_YEAR_ADVICE.length;
  const birthYears=bornYears.map((year,index)=>{const adviceIndex=(index+adviceOffset)%BIRTH_YEAR_ADVICE.length,advice=BIRTH_YEAR_ADVICE_BY_YEAR[year];return {year,score:scoreFor(`${date}|${sign.id}|${year}`),advice:advice||BIRTH_YEAR_ADVICE[adviceIndex],adviceIndex:advice?null:adviceIndex}});
  const hour=TWELVE_HOURS[hash(`${date}|${sign.id}|hour`)%TWELVE_HOURS.length];
  const fields=makeAdvice(sign,rawScore,day);
  const fieldAverage=Math.round(fields.reduce((total,field)=>total+field.score,0)/fields.length);
  const score=Math.max(Math.min(...fields.map(field=>field.score)),Math.min(Math.max(...fields.map(field=>field.score)),fieldAverage+Math.max(-5,Math.min(5,rawScore-fieldAverage))));
  const fieldMinimum=Math.min(...fields.map(field=>field.score));
  const fieldMaximum=Math.max(...fields.map(field=>field.score));
  const scoredBirthYears=birthYears.map(item=>({
    ...item,
    score:item.year===birthYear?score:Math.max(fieldMinimum,Math.min(fieldMaximum,fieldAverage+(hash(`${date}|${sign.id}|year-score|${item.year}`)%11-5))),
  }));
  const summary=score>=84?'차분히 움직이면 작은 성과를 만들기 좋은 하루예요.':score>=73?'주변과 호흡을 맞추며 실속을 살피기 좋은 날이에요.':'속도를 낮추고 중요한 일부터 정리하면 한결 편안해요.';
  const ownSign=getUserZodiac(profile);
  return {date,dateText:new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'long'}).format(now),sign,score,summary,keywords:sign.keywords,fields,birthYears:scoredBirthYears,hour:`${hour.name} (${hour.range})`,color:sign.color,direction:sign.direction,activity:sign.activity,ownZodiac:ownSign?.id||null,birthYear,hasBirth};
}
