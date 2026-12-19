import { calculateSaju } from './saju.js';

const STEMS = {
  甲:{nature:'곧게 자라는 큰 나무처럼 원칙과 성장 욕구가 뚜렷합니다.',strength:'목표를 세우고 꾸준히 밀어붙이는 힘, 사람을 이끄는 책임감이 장점입니다.',care:'속도를 늦추거나 다른 의견을 듣는 일을 답답해할 수 있어, 계획을 작은 단계로 나누면 유연성이 살아납니다.'},
  乙:{nature:'덩굴과 화초처럼 주변을 살피며 상황에 맞춰 길을 찾습니다.',strength:'섬세한 관찰력과 관계를 부드럽게 잇는 감각이 강점입니다.',care:'배려하다가 자신의 기준을 미루기 쉬우니 중요한 일에는 원하는 바를 먼저 말해 보세요.'},
  丙:{nature:'햇빛처럼 생각과 감정을 밖으로 드러내며 주변에 활기를 전합니다.',strength:'솔직한 표현력과 시작을 두려워하지 않는 추진력이 돋보입니다.',care:'열정이 빠르게 달아오를 때는 일정과 지출에 여유를 남겨두면 꾸준함을 지킬 수 있습니다.'},
  丁:{nature:'등불처럼 한곳을 세심하게 비추며 깊이 생각하고 집중합니다.',strength:'따뜻한 공감과 섬세한 집중력, 완성도를 높이는 감각이 장점입니다.',care:'마음에 담아 둔 고민을 혼자 오래 끌 수 있으니 믿을 만한 사람과 일찍 나누는 편이 좋습니다.'},
  戊:{nature:'큰 산처럼 중심을 잡고 믿을 수 있는 기반을 만드는 데 힘을 씁니다.',strength:'책임감과 안정감, 여러 사람의 일을 정리하는 능력이 돋보입니다.',care:'한번 정한 방식을 오래 고수할 수 있어 작은 실험을 주기적으로 해보면 변화에 유연해집니다.'},
  己:{nature:'기름진 밭처럼 다양한 가능성을 살피고 실용적인 해법을 찾습니다.',strength:'현실 감각과 세밀한 관리 능력, 주변을 챙기는 꾸준함이 강점입니다.',care:'걱정이 많아 결정을 미루기 쉬우니 선택 기준과 마감 시점을 미리 정해 보세요.'},
  庚:{nature:'단단한 금속처럼 기준이 분명하고 결단이 필요한 순간에 강합니다.',strength:'판단력과 실행력, 복잡한 문제를 명료하게 정리하는 힘이 있습니다.',care:'분명함이 때로는 단호함으로 전달될 수 있어 결론에 앞서 상대의 의도를 확인하면 좋습니다.'},
  辛:{nature:'정교하게 다듬은 보석처럼 세부와 품질을 중요하게 여깁니다.',strength:'분석력과 미적 감각, 작은 차이를 알아보는 세심함이 장점입니다.',care:'완성도를 높이려다 스스로에게 엄격해질 수 있으니 충분히 좋은 시점에 마무리하는 연습이 유익합니다.'},
  壬:{nature:'큰 강물처럼 넓은 시야로 정보를 모으고 흐름을 읽습니다.',strength:'적응력과 호기심, 여러 선택지를 연결하는 유연한 사고가 돋보입니다.',care:'가능성을 많이 열어두다 초점이 흐려질 수 있어 이번 주의 우선순위를 한두 가지로 좁혀 보세요.'},
  癸:{nature:'이슬과 샘물처럼 작은 변화를 민감하게 감지하고 깊이 숙고합니다.',strength:'직관과 관찰력, 조용히 쌓아 올리는 꾸준함이 강점입니다.',care:'생각이 많아 혼자 고립될 수 있으니 짧은 산책이나 대화로 마음을 환기하는 것이 좋습니다.'},
};
const BRANCHES = {
  亥:'亥의 넓은 감수성과 탐색 성향이 더해져, 익숙한 답 밖에서 기회를 찾으려는 면이 있습니다.',
  子:'子의 빠른 정보 감각과 신중함이 함께해, 먼저 관찰한 뒤 적절한 때 움직이는 경향이 있습니다.',
  丑:'丑의 현실성과 인내가 더해져, 열정을 구체적인 결과로 옮길 때 힘을 발휘합니다.',
  寅:'寅의 개척성과 생동감이 집중력에 추진력을 보태, 새 계획을 시작하는 데 용기를 줍니다.',
  卯:'卯의 관계 감각이 단단한 중심과 만나, 신뢰를 바탕으로 협업을 키워가는 성향이 있습니다.',
  辰:'辰의 포용력과 변화성이 실용적인 감각을 보완해, 여러 이해관계를 조율하는 데 도움이 됩니다.',
  巳:'巳의 빠른 판단과 표현력이 결단력에 더해져, 변화가 있는 상황에서 집중하기 쉽습니다.',
  午:'午의 따뜻함과 표현성이 섬세한 기준에 활기를 더해, 자신의 결과물을 드러낼 때 매력이 납니다.',
  未:'未의 배려와 조율 성향이 넓은 시야와 만나, 사람과 자원을 연결하는 능력이 살아납니다.',
  申:'申의 분석력과 기민함이 직관을 구체적인 판단으로 옮기는 데 힘을 보탭니다.',
  酉:'酉의 정돈된 기준이 성장 욕구를 다듬어, 결과물의 완성도를 높이려는 면이 나타납니다.',
  戌:'戌의 책임감과 의리가 유연한 감각에 더해져, 맡은 관계와 일을 오래 지키려는 성향이 있습니다.',
};
const ELEMENT_TIPS = {
  목:'새로운 배움이나 가벼운 산책처럼 몸과 생각을 조금씩 움직이는 활동을 더해 보세요. 초록 계열 소품은 기분 전환용으로 활용할 수 있습니다.',
  화:'햇빛을 쬐며 짧게 걷고 반가운 사람과 따뜻한 대화를 나눠 보세요. 붉은색이나 따뜻한 색은 취향에 맞을 때 소품으로 가볍게 곁들여도 좋습니다.',
  토:'식사·수면 시간을 일정하게 하고 할 일을 작은 단위로 정리해 보세요. 베이지나 황토색 계열은 차분한 분위기를 만드는 데 활용할 수 있습니다.',
  금:'주변을 정돈하고 해야 할 일과 미룰 일을 구분해 보세요. 흰색·회색 계열의 단정한 소품처럼 단순한 환경이 집중에 도움 될 수 있습니다.',
  수:'일정 사이에 여유를 두고 물을 충분히 마시며 잠깐 쉬어 가세요. 검은색·짙은 남색 계열은 원할 때 차분한 분위기의 소품으로 활용할 수 있습니다.',
};
const HEALTH_TIPS = {
  목:'오래 앉아 있는 날에는 중간중간 일어나 몸을 펴고, 활동량은 무리하지 않는 범위에서 조금씩 늘려 보세요.',
  화:'바쁜 날에는 집중할 시간과 회복할 시간을 나눠 배치하고, 잠들기 전에는 자극을 줄여 수면 리듬을 지켜 보세요.',
  토:'끼니를 거르지 않도록 식사 시간을 정하고, 일정 사이에 짧은 휴식 구간을 넣어 체력을 고르게 써 보세요.',
  금:'일하는 중에는 화면에서 눈을 떼어 먼 곳을 바라보고, 실내를 환기하며 몸의 긴장을 풀어 주세요.',
  수:'물은 하루 동안 나누어 챙기고 수면 시간을 일정하게 유지해, 피로가 쌓이기 전에 회복 시간을 확보하세요.',
};
const CAREER = {
  목:'기획·교육·성장 지원처럼 아이디어를 키우고 장기 과제를 발전시키는 역할과 잘 맞을 수 있습니다.',
  화:'소통·콘텐츠·기획·대외 활동처럼 표현과 추진력을 함께 쓰는 환경을 살펴볼 만합니다.',
  토:'운영·관리·조정처럼 기반을 다지고 사람과 자원을 꾸준히 연결하는 일에서 강점을 발휘할 수 있습니다.',
  금:'분석·품질·재무·기술처럼 기준을 세우고 세부를 다루는 업무가 적성 탐색에 도움이 됩니다.',
  수:'연구·상담·전략·정보 분야처럼 관찰하고 흐름을 읽어 여러 가능성을 연결하는 일을 살펴보세요.',
};
const BRANCH_RELATION = {
  子:'마음을 열기까지 관찰 시간이 필요할 수 있으니, 재촉하지 않고 생각을 나누는 대화가 좋습니다.',
  丑:'신뢰와 꾸준한 행동을 중요하게 여기는 편이라, 약속을 지키는 태도가 관계의 안정감을 줍니다.',
  寅:'함께 새로운 경험을 하거나 각자의 목표를 응원할 때 관계에 활기가 생깁니다.',
  卯:'말투와 분위기에 민감할 수 있어, 솔직함에 부드러운 표현을 더하면 오해를 줄일 수 있습니다.',
  辰:'관계의 변화를 유연하게 받아들이되 서로의 경계를 확인하는 대화가 도움이 됩니다.',
  巳:'호감과 관심을 표현하는 것이 중요하므로, 추측보다 직접 묻고 답하는 방식이 잘 맞습니다.',
  午:'활동과 표현을 함께 즐기되 각자 쉬는 시간도 존중하면 오래 편안하게 이어집니다.',
  未:'배려를 주고받는 방식이 중요합니다. 한쪽만 챙기지 않도록 필요를 구체적으로 말해 보세요.',
  申:'대화와 지적 자극이 관계를 풍성하게 합니다. 논쟁에서는 이기기보다 이해를 목표로 삼아 보세요.',
  酉:'분명한 기준과 세심한 배려를 함께 원할 수 있어, 기대하는 바를 구체적으로 나누면 좋습니다.',
  戌:'의리와 책임을 중요하게 여기는 경향이 있어, 갈등 뒤에도 대화를 이어가려는 노력이 신뢰를 쌓습니다.',
  亥:'정서적 교감과 각자의 자유를 함께 존중하면 관계의 편안함이 커집니다.',
};

const ELEMENT_FOR_STEM = {甲:'목',乙:'목',丙:'화',丁:'화',戊:'토',己:'토',庚:'금',辛:'금',壬:'수',癸:'수'};
const BRANCH_HANJA = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
const BRANCH_ELEMENTS = ['수','토','목','목','토','화','화','토','금','금','토','수'];
const BRANCH_ELEMENT = Object.fromEntries(BRANCH_HANJA.map((b,i)=>[b,BRANCH_ELEMENTS[i]]));
const GENERATES = {목:'화',화:'토',토:'금',금:'수',수:'목'};
const CONTROLS = {목:'토',토:'수',수:'화',화:'금',금:'목'};
const ELEMENT_NAMES = ['목','화','토','금','수'];

function deriveYearPillar(year, month, day){return calculateSaju({birthISO:`${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`,calendar:'양력',time:'12:00',timeKnown:true}).pillars.year}
function relation(a,b){if(a===b)return '같은';if(GENERATES[a]===b)return '생하는';if(GENERATES[b]===a)return '생을 받는';if(CONTROLS[a]===b)return '극하는';return '극을 받는'}

export function interpretSaju(chart, now = new Date()) {
  const pillars=chart.pillars;
  const dayStem=pillars.day[0], dayBranch=pillars.day[1];
  const stem=STEMS[dayStem]||STEMS.甲;
  const total=Object.values(chart.elements).reduce((sum,n)=>sum+n,0)||6;
  const bars=ELEMENT_NAMES.map(name=>({name,count:chart.elements[name]||0,percent:Math.round((chart.elements[name]||0)*100/total)}));
  const max=Math.max(...bars.map(x=>x.count));
  const dominant=bars.filter(x=>x.count===max).map(x=>x.name);
  const missing=bars.filter(x=>x.count===0).map(x=>x.name);
  const low=missing.length?missing:bars.filter(x=>x.count===Math.min(...bars.map(y=>y.count))).map(x=>x.name);
  const dominantText=dominant.join('·');
  const lowText=low.join('·');
  const distributionSummary=`${dominantText} 기운이 ${max}개로 가장 두드러지고, ${missing.length?`${lowText} 기운은 명식에 보이지 않습니다`:`${lowText} 기운은 상대적으로 적습니다`}. ${ELEMENT_TIPS[low[0]]}`;
  const branchText=BRANCHES[dayBranch]||'';
  const yearPillar=pillars.year, monthPillar=pillars.month, hourPillar=pillars.hour;
  const social=`연주 ${yearPillar}의 지지는 바깥 관계에서 참고할 만한 배경으로 풀이합니다. ${BRANCH_RELATION[yearPillar[1]]||'새로운 관계와 역할을 살피는 흐름이 있습니다.'} 월주 ${monthPillar}의 지지는 일과 가까운 관계에서 나타날 수 있는 성향을 보여 줍니다. ${BRANCHES[monthPillar[1]]||'자신의 방식을 조율하며 주변과 협력하는 경향이 있습니다.'} 일주 ${pillars.day}에서 읽는 대인관계 조언은 이렇습니다. ${BRANCH_RELATION[dayBranch]||'상대의 입장을 먼저 확인하는 대화가 관계에 도움이 됩니다.'}`;
  const career=`월주 ${monthPillar}에 나타난 기운과 ${dominantText}의 분포를 함께 보면, ${CAREER[dominant[0]]} 일을 맡을 때는 잘하는 역할과 보완이 필요한 역할을 초기에 나누면 부담을 줄일 수 있습니다. 수입과 지출은 감에만 맡기기보다 주기적으로 기록하고, 큰 결정은 충분히 비교한 뒤 진행해 보세요.`;
  const romance=`일주 ${pillars.day}의 지지는 가까운 관계에서의 소통 방식을 살펴볼 때 참고할 수 있습니다. ${BRANCH_RELATION[dayBranch]||'신뢰를 천천히 쌓는 태도가 잘 맞습니다.'} 일간 ${dayStem}은 ${stem.nature} 상대에게 바라는 점을 구체적으로 말하고 상대의 방식도 물어보면 서로의 차이를 이해하는 데 도움이 됩니다. 궁합은 두 사람의 명식 전체와 실제 관계 맥락을 함께 살펴야 합니다.`;
  const healthAdvice=low.slice(0,2).map(element=>HEALTH_TIPS[element]).join(' ');
  const health=`컨디션 관리 팁: ${healthAdvice} ${hourPillar?`시주 ${hourPillar}도 명식의 한 부분으로 참고하되 건강 상태를 단정하지는 않습니다.`:'시간을 모르는 상태라 시주는 빼고 여섯 글자 기준으로 풀이했습니다.'} 이 내용은 의학적 진단이 아니며 불편이 계속되면 의료 전문가와 상담하세요.`;
  const kstParts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(part=>[part.type,part.value]));
  const currentYear=Number(kstParts.year);
  const currentYearPillar=deriveYearPillar(currentYear,Number(kstParts.month),Number(kstParts.day));
  const yearElement=ELEMENT_FOR_STEM[currentYearPillar[0]];
  const dayElement=ELEMENT_FOR_STEM[dayStem];
  const yearRelation=relation(yearElement,dayElement);
  const currentAdvice=`${currentYear}년 간지 ${currentYearPillar}의 천간 오행(${yearElement})은 일간 ${dayStem}(${dayElement})을 ${yearRelation} 관계로 봅니다. ${yearElement===dayElement?'비슷한 관심사를 가진 사람과 협력하되 역할과 경계를 분명히 정해 보세요.':GENERATES[yearElement]===dayElement?'배우고 지원받을 기회를 활용하되 받은 도움을 실행 계획으로 연결해 보세요.':GENERATES[dayElement]===yearElement?'생각과 결과물을 나누기 좋은 때로 삼고, 무리한 확장보다 작은 완료 경험을 쌓아 보세요.':CONTROLS[yearElement]===dayElement?'외부 요구에 휩쓸리지 않도록 우선순위와 일정의 여유를 먼저 확보하세요.':'성과나 자원에 관한 제안은 조건을 꼼꼼히 비교하고 감당할 범위에서 선택하세요.'} ${hourPillar?'시주까지 포함한 여덟 글자를 참고해':'시간 미상으로 여섯 글자를 참고해'} 한 번에 크게 바꾸기보다 꾸준히 이어갈 한 가지 행동을 정해 보세요.`;
  return {
    total, bars, dominant, low, distributionSummary,
    corePersonality:`${dayStem} 일간은 ${stem.nature} ${stem.strength} ${stem.care} 일주 ${pillars.day}의 ${branchText}`,
    cards:[{title:'성격 및 대인관계',text:social},{title:'직업 및 재물운',text:career},{title:'연애 및 궁합 성향',text:romance},{title:'건강 및 컨디션 관리',text:health}],
    currentYear,currentYearPillar,currentAdvice,
  };
}
