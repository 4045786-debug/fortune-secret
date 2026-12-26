import { compareSaju } from './saju.js';

const ELEMENTS=['목','화','토','금','수'];
const GENERATES={목:'화',화:'토',토:'금',금:'수',수:'목'};
const CONTROLS={목:'토',토:'수',수:'화',화:'금',금:'목'};
const DAY_BRANCH={子:'말을 꺼내기 전 서로의 생각을 확인하는 대화가 도움이 됩니다.',丑:'신뢰는 약속을 지키는 작은 행동에서 쌓입니다.',寅:'함께 새로운 일을 시작하면 관계에 활기가 생깁니다.',卯:'부드럽고 구체적인 표현이 오해를 줄입니다.',辰:'상황이 바뀔 때 역할과 기대를 다시 맞추면 좋습니다.',巳:'추측하기보다 직접 묻고 답할 때 마음이 잘 전해집니다.',午:'함께 즐기는 활동과 각자의 휴식 시간을 균형 있게 두세요.',未:'서로의 배려가 한쪽에 치우치지 않도록 필요를 나눠 보세요.',申:'대화의 재미가 관계를 살리지만 논쟁은 이해를 목표로 해보세요.',酉:'기대하는 기준을 미리 구체적으로 나누면 편안합니다.',戌:'갈등이 있어도 대화를 이어가는 책임감이 신뢰를 만듭니다.',亥:'정서적 교감과 각자의 자유를 함께 존중하면 좋습니다.'};

export const TWELVE_HOURS = [
  { id:'jasi', name:'자시', range:'23~01시', start:23, end:1, representative:'00:30' },
  { id:'chuksi', name:'축시', range:'01~03시', start:1, end:3, representative:'02:00' },
  { id:'inshi', name:'인시', range:'03~05시', start:3, end:5, representative:'04:00' },
  { id:'myosi', name:'묘시', range:'05~07시', start:5, end:7, representative:'06:00' },
  { id:'jinshi', name:'진시', range:'07~09시', start:7, end:9, representative:'08:00' },
  { id:'sashi', name:'사시', range:'09~11시', start:9, end:11, representative:'10:00' },
  { id:'oshi', name:'오시', range:'11~13시', start:11, end:13, representative:'12:00' },
  { id:'mishi', name:'미시', range:'13~15시', start:13, end:15, representative:'14:00' },
  { id:'shinshi', name:'신시', range:'15~17시', start:15, end:17, representative:'16:00' },
  { id:'yushi', name:'유시', range:'17~19시', start:17, end:19, representative:'18:00' },
  { id:'sulshi', name:'술시', range:'19~21시', start:19, end:21, representative:'20:00' },
  { id:'haeshi', name:'해시', range:'21~23시', start:21, end:23, representative:'22:00' },
];

export function getTraditionalHour(id) { return TWELVE_HOURS.find(item=>item.id===id) || null; }
export function traditionalHourForTime(time) {
  if (!time || time==='시간 모름') return null;
  const hour=Number(time.slice(0,2)), minute=Number(time.slice(3,5));
  const decimal=hour+minute/60;
  return decimal>=23.5 || decimal<1.5 ? TWELVE_HOURS[0] : TWELVE_HOURS.find(item=>decimal>=item.start&&decimal<item.end) || TWELVE_HOURS[0];
}
export function traditionalTimeLabel(time, periodId) {
  if (!time || time==='시간 모름') {
    const savedPeriod=getTraditionalHour(periodId);
    return savedPeriod ? `${savedPeriod.name} (${savedPeriod.range})` : '시간 모름';
  }
  const period=getTraditionalHour(periodId)||traditionalHourForTime(time);
  return period ? `${period.name} (${period.range})` : time;
}

// Prefer the period computed from the corrected solar time whenever a chart exists.
// The saved period remains a compatibility fallback for older profiles and charts
// without a known birth time.
export function correctedBirthTimeLabel(chart, profile) {
  const periodId=chart?.timeCorrection?.periodId||profile?.timePeriod||traditionalHourForTime(profile?.time)?.id;
  return traditionalTimeLabel(profile?.time,periodId);
}

export function formatSajuTime(hour,minute){
  const h=Number(hour),m=Number(minute);
  if(!Number.isInteger(h)||h<1||h>24||!Number.isInteger(m)||m<0||m>59)throw new RangeError('태어난 시각은 01~24시와 00~59분으로 입력해 주세요.');
  return `${String(h===24?0:h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
}

export function analyzeCompatibility(firstInput,secondInput){
  const chart=compareSaju(firstInput,secondInput);
  const [a,b]=chart.dayMasterElements;
  const relation=a===b?'same':GENERATES[a]===b?'firstSupports':GENERATES[b]===a?'secondSupports':CONTROLS[a]===b?'firstControls':'secondControls';
  const relationPoints={same:9,firstSupports:13,secondSupports:11,firstControls:-7,secondControls:-5}[relation];
  const firstLow=ELEMENTS.filter(e=>(chart.first.elements[e]||0)<=1);
  const secondLow=ELEMENTS.filter(e=>(chart.second.elements[e]||0)<=1);
  const firstFills=secondLow.filter(e=>(chart.first.elements[e]||0)>(chart.second.elements[e]||0));
  const secondFills=firstLow.filter(e=>(chart.second.elements[e]||0)>(chart.first.elements[e]||0));
  const mutual=firstFills.length+secondFills.length;
  const overlap=ELEMENTS.filter(e=>chart.first.elements[e]>0&&chart.second.elements[e]>0).length;
  const score=Math.max(48,Math.min(96,68+relationPoints+Math.min(12,mutual*4)+Math.max(-5,overlap-3)));
  const people={first:String(firstInput.name||'').trim()||'첫 번째 사람',second:String(secondInput.name||'').trim()||'상대방'};
  const summary=relation==='same'?'두 사람이 공유하는 기준과 관심사를 바탕으로 편안한 공감대를 만들 수 있어요.':relation==='firstSupports'?`${people.first}의 기운이 ${people.second}에게 힘을 북돋워 함께 성장하기 좋은 조합이에요.`:relation==='secondSupports'?`${people.second}의 기운이 ${people.first}에게 힘을 보태는 조합이에요.`:relation==='firstControls'?`${people.first} 쪽에서 방향을 빠르게 제안할 수 있어, ${people.second}의 의견을 확인하면 조화가 좋아져요.`:`${people.second} 쪽에서 방향을 주도하기 쉬워, 서로의 선택권을 존중하는 것이 중요해요.`;
  const complement=mutual?`서로에게 1개 이하로 적게 나타난 오행 중 ${[...new Set([...firstFills,...secondFills])].join('·')} 기운이 상대 명식에는 더 많이 있어 보완점이 될 수 있습니다. 오행 분포는 참고 자료로 보고, 실제 생활에서 서로의 강점을 나누어 쓰는 것이 중요합니다.`:`한쪽의 적은 오행을 상대가 더 많이 가진 뚜렷한 보완 관계는 많지 않습니다. 대신 각자 강한 ${ELEMENTS.filter(e=>chart.first.elements[e]>=2&&chart.second.elements[e]>=2).join('·')||'기운'}을 함께 활용하고, 부족한 부분은 역할을 나누어 보완할 수 있어요.`;
  const firstBranch=chart.first.pillars.day[1],secondBranch=chart.second.pillars.day[1];
  const communication=relation==='same'?'비슷한 기준이 공감대를 만들지만, 서로 같은 생각일 것이라 넘겨짚지 않는 편이 좋습니다. 궁금한 점은 직접 확인하면 불필요한 오해를 줄일 수 있어요.':relation.includes('Supports')?'한 사람이 건넨 격려가 상대의 자신감으로 이어질 수 있습니다. 도움을 주고받는 방식도 함께 맞춰 보세요.':'결정 속도나 주도권에서 차이가 날 수 있습니다. 중요한 이야기는 번갈아 말하고, 합의한 내용을 다시 확인해 보세요.';
  const affection=`첫 번째 사람의 일주 ${chart.first.pillars.day}에서는 ${DAY_BRANCH[firstBranch]} 상대방의 일주 ${chart.second.pillars.day}에서는 ${DAY_BRANCH[secondBranch]}`;
  const cooperation=`두 사람의 오행 중 ${overlap}개가 공통으로 나타나 함께 익숙하게 다룰 수 있는 영역이 있습니다. 일을 나눌 때는 각자의 강한 오행을 기준으로 역할을 정하고, 약한 부분은 체크리스트나 일정 공유로 보완해 보세요.`;
  const advice=relation.includes('Controls')?'의견이 부딪히면 바로 결론을 내기보다 각자 원하는 결과와 양보 가능한 조건을 먼저 말해 보세요. 결정권을 한쪽에만 두지 않고 번갈아 맡으면 부담이 줄어듭니다.':'마음이 다를 때 상대의 의도를 추측하기보다 구체적으로 확인해 보세요. 정기적으로 일정과 기대를 맞추는 짧은 대화가 작은 오해를 줄여 줍니다.';
  const complementPairs=[...firstFills.map(element=>({giver:'first',receiver:'second',element})),...secondFills.map(element=>({giver:'second',receiver:'first',element}))];
  return {...chart,relationKey:relation,score,summary,complement,complementPairs,sharedElements:ELEMENTS.filter(element=>chart.first.elements[element]>0&&chart.second.elements[element]>0),firstDayPillar:chart.first.pillars.day,secondDayPillar:chart.second.pillars.day,people,cards:[{key:'communication',title:'성격·소통',text:communication},{key:'affection',title:'연애·애정',text:affection},{key:'cooperation',title:'현실·협업',text:cooperation}],advice};
}
