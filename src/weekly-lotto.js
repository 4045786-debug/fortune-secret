import { calculateSaju } from './saju.js';
import { TWELVE_HOURS } from './compatibility.js';

const ELEMENTS=['목','화','토','금','수'];
const ELEMENT_COLOR={목:'초록색',화:'따뜻한 주황색',토:'차분한 황토색',금:'밝은 회색',수:'짙은 남색'};
const ELEMENT_DIRECTION={목:'동쪽',화:'남쪽',토:'중앙 (남서쪽)',금:'서쪽',수:'북쪽'};
const KEYWORDS={목:['새로운 시도','천천히 성장','가벼운 계획'],화:['활기 있는 대화','작은 즐거움','기분 전환'],토:['차분한 선택','기반 다지기','생활의 균형'],금:['정돈된 기준','꼼꼼한 확인','간결한 선택'],수:['유연한 흐름','오후의 여유','가벼운 마음']};
const NOTES={목:'목 기운의 성장 이미지를 살려, 익숙한 방식에 작은 변화를 더해 보는 한 주예요.',화:'화 기운의 활기를 참고해, 즐거운 대화와 작은 기회를 가볍게 살펴보세요.',토:'토 기운의 안정감을 중심에 두고, 무리한 기대보다 계획한 범위 안에서 즐겨 보세요.',금:'금 기운의 정돈된 성향처럼 숫자와 지출 기준을 미리 정하면 마음이 한결 편합니다.',수:'수 기운의 유연한 흐름을 떠올리며, 결과에 매달리기보다 여유 있게 한 주를 보내 보세요.'};

const pad=n=>String(n).padStart(2,'0');
function localIso(date){return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`}
function weekRange(date){const start=new Date(date.getFullYear(),date.getMonth(),date.getDate());const day=(start.getDay()+6)%7;start.setDate(start.getDate()-day);const end=new Date(start);end.setDate(start.getDate()+6);return {start,end,key:localIso(start),label:`${start.getFullYear()}.${pad(start.getMonth()+1)}.${pad(start.getDate())} ~ ${end.getFullYear()}.${pad(end.getMonth()+1)}.${pad(end.getDate())}`}}
function hash(text){let h=2166136261;for(const char of text){h^=char.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function randomFrom(seed){let state=seed>>>0;return ()=>{state+=0x6D2B79F5;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function formatDate(date){return `${date.getFullYear()}년 ${date.getMonth()+1}월 ${date.getDate()}일`}
function objectParticle(word){const last=Array.from(word).at(-1)||'';const code=last.charCodeAt(0);return code>=0xAC00&&code<=0xD7A3&&(code-0xAC00)%28!==0?'을':'를'}

export function buildWeeklyLotto(profile, now=new Date(), drawIndex=0){
  const {start,end,key,label}=weekRange(now);
  let elements={목:1,화:1,토:1,금:1,수:1}, dayMaster=null, hasChart=false;
  if(profile?.birthISO && /^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO)){
    try { const timeKnown=Boolean(profile.time&&profile.time!=='시간 모름');const chart=calculateSaju({birthISO:profile.birthISO,time:timeKnown?profile.time:'00:00',timeKnown,calendar:profile.calendar||'양력',gender:profile.gender,birthPlace:profile.birthPlace||'seoul'});elements=chart.elements;dayMaster=chart.dayMaster;hasChart=true; } catch { /* incomplete saved profiles use a balanced fallback */ }
  }
  const sums=ELEMENTS.map(element=>[element,elements[element]||0]);
  const [element,count]=[...sums].sort((a,b)=>b[1]-a[1])[0];
  const seed=hash(`${profile?.birthISO||'guest'}|${JSON.stringify(elements)}|${key}|${drawIndex}`);
  const random=randomFrom(seed), pool=Array.from({length:45},(_,i)=>i+1);
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
  const numbers=pool.slice(0,6).sort((a,b)=>a-b), bonus=pool[6];
  const score=Math.max(52,Math.min(91,66+count*4+Math.round(random()*12)-4));
  const weekdays=['월요일','화요일','수요일','목요일','금요일','토요일','일요일'];
  const weekDay=weekdays[Math.floor(random()*weekdays.length)];
  const hour=TWELVE_HOURS[Math.floor(random()*TWELVE_HOURS.length)];
  const direction=ELEMENT_DIRECTION[element];
  const keywords=KEYWORDS[element].map((word,i)=>i===1&&count<=1?'작은 흐름 확인':word);
  const summary=score>=80?'작은 흐름을 가볍게 확인하기 좋은 한 주예요.':score>=68?'기대는 낮추고 재미는 더해 보기 좋은 한 주예요.':'결과보다 가벼운 기분 전환에 의미를 두면 좋은 한 주예요.';
  const keyword=KEYWORDS[element][0];
  const interpretation=`이번 주의 추천 숫자는 ${key}와 ${element} 기운(${count}개)을 바탕으로 재미 삼아 조합했어요. ${NOTES[element]} ${dayMaster?`일간 ${dayMaster.hanja}(${dayMaster.hangul})의 성향도 함께 참고했으며,`:''} ${element} 기운이 두드러진 흐름이라 ${keyword}${objectParticle(keyword)} 이번 주의 키워드로 골랐습니다. 번호와 키워드는 상징적인 참고 콘텐츠로 즐겨 주세요.`;
  const points=[{title:'행운의 요일',value:weekDay},{title:'행운의 시간대',value:`${hour.name} (${hour.range})`},{title:'행운의 색상',value:ELEMENT_COLOR[element]},{title:'행운의 방향',value:direction}];
  const tip=element==='토'?'정해 둔 예산과 범위 안에서 가볍게 즐겨 보세요.':element==='금'?'번호를 고른 뒤에는 여러 번 바꾸기보다 처음 정한 기준을 지켜 보세요.':element==='수'?'결과를 미리 단정하지 말고 한 주의 작은 즐거움으로 남겨 두세요.':'구매 여부와 금액은 여유 자금 안에서 편안하게 결정해 보세요.';
  return {week:{key,label,start:formatDate(start),end:formatDate(end)},score,summary,numbers,bonus,element,count,dayMaster,hasChart,keywords,interpretation,points,tip};
}
