import { calculateSaju } from './saju.js';

const ELEMENTS=['목','화','토','금','수'];
const KEYWORDS={목:['안정성장','기회포착','속도조절'],화:['활력회복','관계확장','속도조절'],토:['기반다지기','실속관리','안정성장'],금:['기준정리','기회포착','꼼꼼한확인'],수:['유연한흐름','마음정리','속도조절']};
const MONTH_THEMES=[['계획','작은 목표부터 세워 보세요.'],['관계','먼저 안부를 건네면 협력이 쉬워집니다.'],['집중','중요한 일은 순서를 정해 처리해 보세요.'],['정리','미뤄 둔 일을 하나씩 마무리하기 좋습니다.'],['기회','새 제안은 조건을 확인한 뒤 움직이세요.'],['균형','일정에 여유를 두고 체력을 살펴보세요.'],['협력','역할과 기대를 미리 나누면 도움이 됩니다.'],['점검','계약과 지출 내역을 다시 확인해 보세요.'],['전환','익숙한 방식에 작은 변화를 시도해 보세요.'],['수확','쌓아 온 노력이 결과로 이어지는지 점검하세요.'],['휴식','속도를 낮추고 회복 시간을 마련해 보세요.'],['마무리','올해의 성과를 돌아보고 다음 계획을 세워 보세요.']];
function hash(text){let h=2166136261;for(const ch of text){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function clamp(value,min=0,max=100){return Math.max(min,Math.min(max,value))}

export function buildTojeong(profile=null,year=2027){
  let chart=null;
  if(profile?.birthISO&&/^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO))try{const timeKnown=Boolean(profile.time&&profile.time!=='시간 모름');chart=calculateSaju({birthISO:profile.birthISO,time:timeKnown?profile.time:'00:00',timeKnown,calendar:profile.calendar||'양력',gender:profile.gender,birthPlace:profile.birthPlace||'seoul'})}catch{/* missing or invalid birth details use the general yearly reading */}
  const element=chart?ELEMENTS.reduce((best,item)=>chart.elements[item]>chart.elements[best]?item:best,'목'):'토';
  const identity=chart?`${profile.birthISO}|${chart.pillars.year}|${chart.pillars.month}|${chart.pillars.day}|${chart.pillars.hour||''}|${chart.dayMaster.hanja}`:`guest|${year}`;
  const yearPillar=year===2027?'丁未':'연운';
  const seed=hash(`${identity}|${year}|${yearPillar}`);
  const score=60+(seed%31);
  const gua=(seed%144)+1;
  const keywords=KEYWORDS[element];
  const overall=score>=82?'차분한 준비가 기회를 안정적으로 키우는 한 해예요.':score>=70?'익숙한 기반을 다지며 작은 변화를 시도하기 좋은 흐름이에요.':'큰 결정보다 생활의 균형과 꾸준한 점검이 도움이 되는 한 해예요.';
  const summary=chart?`${year}년 丁未의 온화한 기운과 ${element} 기운의 특성을 함께 살펴봅니다. 일간 ${chart.dayMaster.hanja}(${chart.dayMaster.hangul})을 중심으로 보면, 올해는 안정된 기반을 다지고 주변과 조화를 이루며 꾸준히 결실을 쌓는 흐름이에요. 중요한 선택은 충분히 살피고, 여유 있는 속도로 실속을 다져 보세요. 운의 흐름은 생활 속 판단을 돕는 참고로 활용하는 편이 좋습니다.`:`${year}년 丁未의 온화하고 조화로운 상징을 바탕으로 올해의 큰 흐름을 살펴봅니다. 안정적인 일상을 지키며 주변과 협력하고, 작은 결실을 꾸준히 쌓는 태도가 도움이 돼요. 중요한 선택은 조건을 충분히 확인하고 여유 있게 진행해 보세요. 개인의 생년 정보가 없어 일반적인 연운 풀이로 안내합니다.`;
  const categories=[
    {title:'재물·금전',score:clamp(score+(element==='토'?3:element==='금'?2:-2)),text:'수입과 지출의 흐름을 꾸준히 기록하면 실속을 지키기 좋습니다. 새로운 제안은 조건과 위험을 충분히 확인한 뒤 결정해 보세요.'},
    {title:'직업·사업',score:clamp(score+(element==='목'?3:element==='화'?2:0)),text:'기존에 쌓은 경험을 바탕으로 맡은 일을 확장할 여지가 있습니다. 계획을 작은 단계로 나누고 협업 범위를 분명히 하면 안정감이 커집니다.'},
    {title:'대인·가정',score:clamp(score+(element==='화'?3:element==='수'?1:-1)),text:'가까운 사람과 기대를 구체적으로 나누면 오해를 줄일 수 있어요. 바쁜 시기에도 짧은 안부와 약속을 챙겨 보세요.'},
    {title:'건강·컨디션',score:clamp(score+(element==='수'?2:element==='화'?-2:0)),text:'일정이 몰릴 때는 휴식과 수면을 먼저 확보해 보세요. 무리한 목표보다 꾸준히 이어갈 수 있는 생활 리듬이 도움이 됩니다.'},
  ];
  const monthly=MONTH_THEMES.map(([keyword,advice],index)=>{const variation=(seed>>>((index%4)*8))%13;const monthScore=clamp(54+((score+index*7+variation)%39));return {month:index+1,score:monthScore,keyword,advice}});
  const guides=[`일간 ${chart?.dayMaster.hanja||'일간'}과 ${element} 기운을 참고해, 큰 목표를 월별 실행 계획으로 나누어 보세요.`,`기회가 왔을 때는 주변과 상의하고 확인 가능한 조건부터 정리하면 안정적으로 선택할 수 있습니다.`];
  const cautions=['급한 결정이나 감정적인 지출은 하루 정도 시간을 두고 다시 살펴보세요.','바쁜 시기에는 부탁을 혼자 떠안지 말고 일정과 역할을 미리 조정해 보세요.'];
  return {year,yearPillar,score,overall,gua,keywords,summary,categories,monthly,guides,cautions,element,dayMaster:chart?.dayMaster||null,pillars:chart?.pillars||null,hasChart:Boolean(chart)};
}
