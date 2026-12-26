import { calculateSaju } from './saju.js';
import { correctedBirthTimeLabel } from './compatibility.js';
import { getTenGod } from 'manseryeok';

const ELEMENTS=['목','화','토','금','수'];
const STEM_HANGUL={甲:'갑',乙:'을',丙:'병',丁:'정',戊:'무',己:'기',庚:'경',辛:'신',壬:'임',癸:'계'};
const TEN_GOD_COPY_KEY={'비견':'companion'};
const ELEMENT_THEME={
  목:{keywords:['새로운균형','기회포착','꾸준한성장'],color:'초록색 계열',direction:'동쪽',season:'봄',habit:'매주 할 일을 세 가지로 정리하기',asset:'계획한 예산과 저축 목표를 정해 꾸준히 확인해 보세요.',career:'배움과 작은 시도가 다음 기회로 이어질 수 있어요. 일을 단계별로 나눠 진행하면 흐름을 살리기 좋습니다.',relationship:'새로운 만남과 협업의 폭이 넓어질 수 있습니다. 먼저 관심을 표현하되 상대의 속도도 살펴보세요.',health:'활동량을 조금씩 늘리고 충분한 수면을 함께 챙겨 보세요.'},
  화:{keywords:['관계의온도','활력회복','속도조절'],color:'따뜻한 주황색 계열',direction:'남쪽',season:'여름',habit:'하루 중 잠깐 휴대전화를 내려두고 쉬기',asset:'기분에 따른 지출은 한 번 더 살펴보세요. 작은 목표를 정하면 활기를 실속으로 연결할 수 있습니다.',career:'표현력과 추진력을 발휘하기 좋지만, 진행 속도와 마감 일정을 함께 관리하면 안정감이 생깁니다.',relationship:'따뜻한 대화가 관계에 활기를 더할 수 있어요. 감정이 앞설 때는 잠시 생각을 정리한 뒤 말해 보세요.',health:'일정이 몰리지 않도록 휴식 시간을 미리 정해 두는 편이 좋습니다.'},
  토:{keywords:['실속점검','기반다지기','새로운균형'],color:'베이지·황토색 계열',direction:'중앙 (남서쪽)',season:'환절기',habit:'주간 지출과 일정을 한 번씩 점검하기',asset:'기반을 다지고 장기 계획을 점검하기에 알맞은 흐름입니다. 큰 결정보다 감당할 수 있는 범위부터 확인하세요.',career:'쌓아 온 경험과 책임감이 강점이 됩니다. 변화가 필요할 때는 작은 실험부터 시작해 보세요.',relationship:'신뢰와 약속을 지키는 태도가 관계를 단단하게 합니다. 부담이 쌓이지 않도록 서로의 역할을 나눠 보세요.',health:'식사와 수면 시간을 일정하게 유지하면 컨디션 관리에 도움이 됩니다.'},
  금:{keywords:['기준정리','실속점검','기회포착'],color:'흰색·회색 계열',direction:'서쪽',season:'가을',habit:'하루 업무를 마치며 다음 날 우선순위 적기',asset:'꼼꼼한 점검이 재정의 안정감을 높입니다. 계약이나 큰 지출은 조건을 충분히 비교해 보세요.',career:'기준을 세우고 일을 정돈하는 능력이 돋보일 수 있어요. 완성도를 높이되 적절한 마감 시점을 정해 보세요.',relationship:'솔직하고 구체적인 대화가 오해를 줄입니다. 기준을 말할 때 상대의 입장도 함께 확인해 보세요.',health:'긴장과 피로가 쌓이지 않도록 가벼운 스트레칭과 휴식을 더해 보세요.'},
  수:{keywords:['유연한흐름','관계의온도','마음의여유'],color:'짙은 남색 계열',direction:'북쪽',season:'겨울',habit:'일정 사이에 짧은 휴식과 물 마시는 시간 두기',asset:'정보를 모으고 선택지를 비교하는 힘이 도움이 됩니다. 고민이 길어지면 결정 기준과 마감 시점을 정해 보세요.',career:'유연한 판단과 관찰력이 새로운 해법을 찾는 데 힘을 보탭니다. 생각을 구체적인 일정과 실행으로 연결해 보세요.',relationship:'상대의 감정을 세심하게 살피는 점이 장점입니다. 필요한 마음을 직접 표현하면 관계가 더 편안해질 수 있어요.',health:'수면과 휴식의 리듬을 지키고 무리한 일정은 여유 있게 조정해 보세요.'},
};
const QUARTERS=[['1분기','봄','기반 다지기','올해의 우선순위를 정하고 작은 준비부터 시작해 보세요.'],['2분기','여름','관계와 확장','협업 기회는 역할과 기대를 나눈 뒤 차분히 넓혀 보세요.'],['3분기','가을','결실과 정리','진행한 일을 점검하고 성과와 보완점을 기록해 보세요.'],['4분기','겨울','회복과 재정비','속도를 조절하고 다음 해에 이어갈 계획을 골라 보세요.']];
const QUARTER_SCORE_OFFSETS=[-4,-1,1,4];
function hash(text){let h=2166136261;for(const ch of text){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function clamp(value){return Math.max(45,Math.min(96,value))}

export function buildNewYear(profile=null,year=2027){
  let chart=null;
  if(profile?.birthISO&&/^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO))try{const timeKnown=Boolean(profile.time&&profile.time!=='시간 모름');chart=calculateSaju({birthISO:profile.birthISO,time:timeKnown?profile.time:'00:00',timeKnown,calendar:profile.calendar||'양력',gender:profile.gender,birthPlace:profile.birthPlace||'seoul'})}catch{/* use a general new-year reading if saved birth data is incomplete */}
  const element=chart?ELEMENTS.reduce((best,item)=>chart.elements[item]>chart.elements[best]?item:best,'목'):'토';
  const theme=ELEMENT_THEME[element];
  const identity=chart?`${profile.birthISO}|${chart.pillars.year}|${chart.pillars.month}|${chart.pillars.day}|${chart.pillars.hour||''}|${chart.dayMaster.hanja}`:'guest';
  const yearPillar=year===2027?'丁未':year===2026?'丙午':'연운';
  const yearTenGod=chart&&STEM_HANGUL[yearPillar[0]]?getTenGod(chart.dayMaster.hangul,STEM_HANGUL[yearPillar[0]]):null;
  const yearTenGodKey=TEN_GOD_COPY_KEY[yearTenGod]||null;
  const seed=hash(`${identity}|${year}|${yearPillar}`);
  const score=66+seed%26;
  const overall=score>=84?'차근히 쌓아 온 노력이 새 기회로 이어질 수 있는 한 해예요.':score>=74?'생활의 균형을 지키며 실속 있는 변화를 시도하기 좋아요.':'속도를 조절하고 중요한 기반을 살피면 안정감이 커지는 한 해예요.';
  const summary=chart?`${year}년 ${yearPillar}의 전통 상징과 ${element} 기운을 함께 참고하면, 익숙한 기반을 지키면서 필요한 변화를 더해 가는 흐름으로 볼 수 있어요. 일간 ${chart.dayMaster.hanja}(${chart.dayMaster.hangul})의 성향과 사주 명식의 오행 분포를 바탕으로 핵심 키워드를 구성했습니다. 큰 목표는 실행 가능한 단계로 나누고, 관계와 일의 속도를 적절히 조율해 보세요. 한 해의 흐름은 새해 계획을 돌아보는 참고로 활용해 주세요.`:`${year}년 ${yearPillar}의 전통 상징을 바탕으로 안정과 변화의 균형을 살펴봅니다. 익숙한 생활 기반을 지키면서 작게 시도할 수 있는 계획을 골라 보세요. 중요한 선택은 충분한 정보와 현실적인 여건을 함께 확인하는 편이 좋습니다. 개인의 생년 정보가 없어 일반적인 신년 흐름으로 안내합니다.`;
  const offsets=[2,0,-2,1];
  const categories=[
    {title:'재물·자산',score:clamp(score+offsets[(seed>>>2)%4]),text:theme.asset},
    {title:'커리어·일',score:clamp(score+offsets[(seed>>>5)%4]),text:theme.career},
    {title:'인간관계·연애',score:clamp(score+offsets[(seed>>>8)%4]),text:theme.relationship},
    {title:'건강·컨디션',score:clamp(score+offsets[(seed>>>11)%4]),text:theme.health},
  ];
  const rotation=seed%QUARTER_SCORE_OFFSETS.length;
  const quarters=QUARTERS.map(([quarter,season,keyword,advice],index)=>({quarter,season,keyword,advice,score:clamp(score+QUARTER_SCORE_OFFSETS[(index+rotation)%QUARTER_SCORE_OFFSETS.length])}));
  const points=[{title:'행운의 색상',value:theme.color},{title:'행운의 방향',value:theme.direction},{title:'행운의 계절',value:theme.season},{title:'추천 습관',value:theme.habit}];
  const resolution=chart?`${chart.dayMaster.hanja} 일간과 ${element} 오행의 강점을 살려, 올해는 꾸준히 이어갈 수 있는 목표 하나를 정해 보세요.`:'올해는 실천 가능한 목표 하나를 정하고, 매달 작은 진전을 확인해 보세요.';
  const timeLabel=chart?correctedBirthTimeLabel(chart,profile):'시간 정보 없음';
  return {year,yearPillar,yearTenGod,yearTenGodKey,score,overall,summary,keywords:theme.keywords,categories,quarters,points,resolution,element,dayMaster:chart?.dayMaster||null,pillars:chart?.pillars||null,birthISO:chart?profile.birthISO:null,timeLabel,timePeriodId:chart?.timeCorrection?.periodId||null,hasChart:Boolean(chart)};
}
