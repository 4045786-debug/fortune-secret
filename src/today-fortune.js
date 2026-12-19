import { calculateSaju } from './saju.js';

const STEM_ELEMENT={甲:'목',乙:'목',丙:'화',丁:'화',戊:'토',己:'토',庚:'금',辛:'금',壬:'수',癸:'수'};
const BRANCH_ELEMENT={子:'수',丑:'토',寅:'목',卯:'목',辰:'토',巳:'화',午:'화',未:'토',申:'금',酉:'금',戌:'토',亥:'수'};
const GENERATES={목:'화',화:'토',토:'금',금:'수',수:'목'};
const CONTROLS={목:'토',토:'수',수:'화',화:'금',금:'목'};
const COLORS={목:'초록색',화:'따뜻한 주황색',토:'베이지색',금:'흰색',수:'짙은 남색'};
const LUCKY_OBJECTS={목:'작은 화분',화:'손수건',토:'메모장',금:'금속 펜',수:'텀블러'};
const TIME_WINDOWS=['오전 7~9시','오전 9~11시','오전 11시~오후 1시','오후 1~3시','오후 3~5시','오후 5~7시','오후 7~9시'];
const WEEK_ACTIVITY=['밀린 연락을 정리하고 다음 일정을 가볍게 계획해 보세요.','중요한 문서나 지출 내역을 차분히 점검해 보세요.','짧은 산책이나 스트레칭으로 생각을 환기해 보세요.','배우고 싶었던 내용을 20분만 집중해서 살펴보세요.','고마웠던 사람에게 안부를 전하고 대화를 나눠 보세요.'];

function getKstDate(date){
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date).map(x=>[x.type,x.value]));
  return {year:Number(parts.year),month:Number(parts.month),day:Number(parts.day),iso:`${parts.year}-${parts.month}-${parts.day}`};
}
function sumSeed(value){return [...String(value)].reduce((sum,char)=>sum+char.codePointAt(0),0)}
function clamp(value){return Math.max(55,Math.min(97,value))}
function elementRelation(from,to){
  if(from===to)return 'same';
  if(GENERATES[from]===to)return 'fromSupports';
  if(GENERATES[to]===from)return 'toSupports';
  if(CONTROLS[from]===to)return 'fromControls';
  return 'toControls';
}
function relationText(relation){return ({same:'오늘의 기운이 나의 일간과 같은 결을 이룹니다.',fromSupports:'오늘의 기운이 나의 일간을 북돋우는 흐름입니다.',toSupports:'나의 기운이 오늘의 흐름을 이끄는 날입니다.',fromControls:'외부 흐름이 강하게 느껴질 수 있어 속도 조절이 도움이 됩니다.',toControls:'내 기준을 세우면 주변의 변화를 잘 다룰 수 있습니다.'})[relation]}
function badge(score){return `${'★'.repeat(Math.round(score/20))}${'☆'.repeat(5-Math.round(score/20))}`}

export function buildTodayFortune(userChart, now=new Date()){
  const date=getKstDate(now);
  const dayChart=calculateSaju({birthISO:date.iso,calendar:'양력',time:'12:00',timeKnown:true});
  const dayPillar=dayChart.pillars.day;
  const dayStemElement=STEM_ELEMENT[dayPillar[0]];
  const dayBranchElement=BRANCH_ELEMENT[dayPillar[1]];
  const userElement=STEM_ELEMENT[userChart.pillars.day[0]];
  const relation=elementRelation(dayStemElement,userElement);
  const values=Object.values(userChart.elements);
  const spread=Math.max(...values)-Math.min(...values);
  const base=clamp(69+({same:8,fromSupports:12,toSupports:7,fromControls:-3,toControls:3})[relation]+Math.max(-5,4-spread)+(sumSeed(date.iso+userChart.pillars.day)%9));
  const metal=userChart.elements.금||0, water=userChart.elements.수||0, wood=userChart.elements.목||0;
  const scores={
    money:clamp(base+(metal>=2?5:metal===0?-5:1)+(dayBranchElement==='금'?3:0)),
    people:clamp(base+({same:4,fromSupports:4,toSupports:3,fromControls:-3,toControls:1})[relation]),
    work:clamp(base+(wood>=2?4:wood===0?-2:1)+(dayStemElement==='목'||dayStemElement==='화'?3:0)),
    health:clamp(base+(water===0?-5:water>=2?3:0)+(userChart.pillars.hour?2:0)),
  };
  const lowest=Object.entries(userChart.elements).filter(([,n])=>n===Math.min(...values)).map(([element])=>element);
  const colorElement=lowest.includes(dayStemElement)?dayStemElement:(lowest[0]||dayStemElement);
  const number=(sumSeed(date.iso+dayPillar+userChart.dayMaster.hanja)%9)+1;
  const activity=WEEK_ACTIVITY[(sumSeed(dayPillar+userChart.pillars.month)%WEEK_ACTIVITY.length)];
  const timeWindow=TIME_WINDOWS[(sumSeed(date.iso+userChart.pillars.year)%TIME_WINDOWS.length)];
  const summary=({same:'익숙한 리듬을 살리면 성과가 나는 하루예요.',fromSupports:'도움을 주고받으며 기회를 넓히기 좋은 하루예요.',toSupports:'먼저 움직일수록 흐름이 살아나는 하루예요.',fromControls:'속도를 조절하고 우선순위를 정하면 편안한 하루예요.',toControls:'기준을 분명히 세우면 변화를 잘 활용할 수 있는 하루예요.'})[relation];
  const overview=`오늘의 일진은 ${dayPillar}(${dayStemElement}·${dayBranchElement})이고, ${relationText(relation)} 오전에는 중요한 일을 정리하고 오후에는 주변과 조율하면 무리가 적겠습니다. ${userChart.pillars.hour?'시주까지 반영한 여덟 글자 기준으로':'태어난 시간을 모르는 경우라 여섯 글자 기준으로'} 오늘의 흐름을 살펴본 참고 운세입니다.`;
  const finance=`금전 흐름은 ${metal===0?'충동구매보다 필요한 지출을 먼저 가려내는 편이 좋습니다.':metal>=2?'가격과 조건을 비교하면 알뜰한 선택을 하기 좋습니다.':'작은 지출을 기록하면 예산을 지키기 수월합니다.'} 큰 결제나 약속은 한 번 더 확인해 보세요.`;
  const people=`오늘은 ${relation==='fromSupports'?'먼저 건넨 친절이 좋은 대화로 이어질 수 있습니다.':relation==='fromControls'?'상대의 말에 바로 반응하기보다 의도를 확인하면 오해를 줄일 수 있습니다.':'가벼운 안부와 경청이 관계를 편안하게 만듭니다.'} 가까운 사람과는 원하는 바를 솔직하고 부드럽게 나눠 보세요.`;
  const work=`${wood===0?'새 일을 늘리기보다 진행 중인 과제를 마무리하는 데 집중해 보세요.':wood>=2?'아이디어를 제안하거나 새로운 방법을 시도하기 좋습니다.':'우선순위를 한두 가지로 좁히면 집중력이 살아납니다.'} 제출·공유 전에는 세부 내용을 한 번 더 점검하면 좋습니다.`;
  const health=`컨디션은 ${water===0?'수분과 휴식 시간을 의식적으로 챙길수록 안정되기 쉽습니다.':userChart.pillars.hour?'활동과 휴식의 간격을 적절히 두면 무리 없이 리듬을 이어갈 수 있습니다.':'시간 정보 없이 본 흐름이니 몸의 신호를 살피며 일정을 여유 있게 잡아 보세요.'} 가벼운 스트레칭이나 산책으로 긴장을 풀어 보세요.`;
  const advice=`오늘의 일진 ${dayPillar}과 일간 ${userChart.dayMaster.hanja}의 관계를 참고해, 한 번에 여러 일을 벌이기보다 가장 중요한 한 가지를 먼저 끝내 보세요. ${activity}`;
  return {date,dayPillar,dayStemElement,dayBranchElement,userElement,relation,score:base,summary,overview,categories:[{key:'money',title:'재물·금전운',score:scores.money,text:finance},{key:'people',title:'대인·연애운',score:scores.people,text:people},{key:'work',title:'직장·학업운',score:scores.work,text:work},{key:'health',title:'건강·컨디션',score:scores.health,text:health}],lucky:[{label:'행운의 색',value:COLORS[colorElement]},{label:'행운의 소품',value:LUCKY_OBJECTS[colorElement]},{label:'행운의 숫자',value:String(number)},{label:'추천 시간대',value:timeWindow}],activity,advice,badge};
}

