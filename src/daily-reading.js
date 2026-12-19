import { TWELVE_HOURS } from './compatibility.js';

const READINGS=[
  {category:'마음가짐',quote:'조금 천천히 가도, 내가 바라보는 방향을 잃지 않으면 괜찮습니다.',lesson:'속도는 매일 같을 수 없어요. 오늘 할 수 있는 만큼을 알아차리면 조급함 대신 꾸준함을 선택하기 쉬워집니다. 작은 진전도 하루를 채우는 의미 있는 걸음입니다.',point:'오늘 꼭 할 일 하나를 정하고, 나머지는 여유 있게 살펴보세요.',question:'오늘 나를 조금 더 편안하게 만든 일은 무엇인가요?',checks:['따뜻한 물 한 잔 마시기','고마웠던 일 한 가지 떠올리기','5분 정도 화면에서 눈 떼기'],keywords:['차분한하루','작은여유','마음정돈']},
  {category:'관계',quote:'잘 들어주는 마음은 때로 가장 다정한 대답이 됩니다.',lesson:'상대의 말을 끝까지 듣는 순간 대화의 속도가 한결 부드러워집니다. 바로 해결책을 내놓지 않아도, 곁에서 들어주는 태도만으로 마음이 전해질 수 있어요.',point:'대화 중 한 번은 질문보다 상대의 말을 그대로 되짚어 보세요.',question:'오늘 누구의 이야기를 조금 더 귀 기울여 듣고 싶나요?',checks:['안부를 먼저 묻기','고마운 마음을 짧게 전하기','대화 중 잠시 휴대전화 내려두기'],keywords:['따뜻한경청','마음잇기','부드러운대화']},
  {category:'배움',quote:'작은 호기심 하나가 오늘의 시야를 넓혀 줍니다.',lesson:'새로운 것을 크게 시작하지 않아도 괜찮습니다. 궁금했던 단어를 찾아보거나 익숙한 길을 다르게 바라보는 일도 배움이 될 수 있어요.',point:'마음에 남은 질문 하나를 메모해 두고 짧게 알아보세요.',question:'요즘 새롭게 알고 싶어진 것은 무엇인가요?',checks:['궁금한 것 하나 찾아보기','배운 점 한 줄 기록하기','익숙한 일에서 다른 점 발견하기'],keywords:['작은호기심','새로운시선','꾸준한배움']},
  {category:'휴식',quote:'잠시 멈추어 숨을 고르는 시간도 앞으로 나아가는 일입니다.',lesson:'쉼은 해야 할 일을 피하는 시간이 아니라 다시 집중할 힘을 돌보는 시간입니다. 잠깐 창밖을 보거나 어깨를 펴는 것만으로도 생각이 정돈될 수 있습니다.',point:'일정 사이에 짧은 빈칸을 하나 마련해 보세요.',question:'오늘 내 몸과 마음이 바라는 휴식은 어떤 모습인가요?',checks:['창가에서 천천히 숨 쉬기','어깨와 목 가볍게 풀기','잠들기 전 화면 사용 줄이기'],keywords:['충분한쉼','호흡고르기','에너지돌봄']},
  {category:'일상',quote:'완벽한 하루보다, 다시 시작할 수 있는 하루를 만들어 보세요.',lesson:'계획이 어긋나는 날에도 다음 선택은 남아 있습니다. 작은 일을 하나 마무리하거나 잠시 쉬어 가는 것부터 다시 흐름을 만들 수 있어요.',point:'미뤄 둔 일 중 5분 안에 시작할 수 있는 것을 골라 보세요.',question:'오늘 다시 시작해 보고 싶은 작은 일은 무엇인가요?',checks:['작은 할 일 하나 끝내기','주변 한 곳 정돈하기','내일의 첫 순서를 적어두기'],keywords:['다시시작','작은완성','오늘의균형']},
];
function hash(text){let h=2166136261;for(const ch of text){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}

export function getDailyReading(index=0,now=new Date()){
  const dayText=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric',weekday:'long'}).format(now);
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const dateKey=`${parts.find(p=>p.type==='year').value}-${parts.find(p=>p.type==='month').value}-${parts.find(p=>p.type==='day').value}`;
  const current=READINGS[((Number(index)%READINGS.length)+READINGS.length)%READINGS.length];
  const hour=TWELVE_HOURS[hash(`${dateKey}|${index}|rest`)%TWELVE_HOURS.length];
  return {...current,index:Number(index),dateText:dayText,hourLabel:`${hour.name} (${hour.range})`};
}
