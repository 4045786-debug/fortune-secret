import { TWELVE_HOURS, correctedBirthTimeLabel } from './compatibility.js';
import { calculateSaju } from './saju.js';

const CYCLES=[{key:'physical',label:'신체 리듬',english:'Physical',period:23,color:'#365b48'},{key:'emotional',label:'감성 리듬',english:'Emotional',period:28,color:'#ca7049'},{key:'intellectual',label:'지성 리듬',english:'Intellectual',period:33,color:'#657b8b'}];
const DAY_MS=86400000;
function localDate(now){return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
function dayNumber(iso){const [year,month,day]=iso.split('-').map(Number);return Math.floor(Date.UTC(year,month-1,day)/DAY_MS)}
function cycleValue(days,period){return Math.sin(2*Math.PI*days/period)*100}
function phase(value){if(Math.abs(value)<12)return '전환기';if(value>=78)return '고점';return value>0?'상승기':'휴식기'}
function advice(key,value){
  const messages={
    physical:{high:'몸의 활력이 좋은 편이에요. 산책이나 가벼운 운동을 하되 현재 컨디션에 맞춰 강도를 조절해 보세요.',rising:'몸을 움직이기 좋은 흐름이 점차 살아나요. 짧은 스트레칭이나 가벼운 외출부터 시작해 보세요.',transition:'몸의 리듬이 바뀌는 구간이에요. 운동 강도와 일정을 평소보다 세심하게 조절해 보세요.',rest:'체력이 평소보다 천천히 따라올 수 있어요. 쉬는 시간을 확보하고 무리한 일정은 줄여 보세요.',low:'에너지를 아끼는 편이 좋은 날이에요. 충분히 쉬고 몸에 부담이 되는 활동은 미뤄도 괜찮습니다.'},
    emotional:{high:'감정 표현과 교류가 활발해지기 쉬워요. 반가운 사람과 대화를 나누고 중요한 이야기는 차분히 이어가 보세요.',rising:'마음이 조금씩 가벼워지는 흐름이에요. 편안한 만남이나 좋아하는 취미로 기분을 환기해 보세요.',transition:'감정의 변화가 평소보다 크게 느껴질 수 있어요. 반응하기 전에 잠깐 생각을 정리하면 도움이 됩니다.',rest:'마음에 여유가 필요한 때예요. 혼자 쉬거나 믿을 만한 사람과 속마음을 나눠 보세요.',low:'감정 소모를 줄이고 편안한 환경을 만들어 보세요. 중요한 관계 문제는 컨디션이 나아진 뒤 이야기해도 좋습니다.'},
    intellectual:{high:'집중과 판단이 잘 발휘될 수 있어요. 계획 정리나 분석처럼 생각이 필요한 일을 처리해 보세요.',rising:'생각이 차츰 또렷해지는 흐름이에요. 미뤄 둔 공부나 문서 작업을 작은 단위로 시작해 보세요.',transition:'집중이 흔들릴 수 있는 구간이에요. 결론을 서두르기보다 내용을 다시 확인하고 짧게 쉬어 가세요.',rest:'복잡한 판단은 부담이 될 수 있어요. 단순한 일부터 정리하고 중요한 결정은 시간을 두고 살펴보세요.',low:'정보를 많이 받아들이기보다 우선순위를 줄여 보세요. 충분한 휴식 뒤 다시 검토하면 실수가 줄어듭니다.'},
  };
  const state=Math.abs(value)<12?'transition':value>=78?'high':value>0?'rising':value<=-60?'low':'rest';
  return messages[key][state];
}

export function buildBiorhythm(profile=null,now=new Date()){
  const today=localDate(now),hasBirth=Boolean(profile?.birthISO&&/^\d{4}-\d{2}-\d{2}$/.test(profile.birthISO));
  const days=hasBirth?dayNumber(today)-dayNumber(profile.birthISO):0;
  const values=Object.fromEntries(CYCLES.map(cycle=>[cycle.key,Math.round(cycleValue(days,cycle.period))]));
  const rhythms=CYCLES.map(cycle=>({key:cycle.key,label:cycle.label,period:cycle.period,color:cycle.color,value:values[cycle.key],status:phase(values[cycle.key]),advice:advice(cycle.key,values[cycle.key])}));
  const score=Math.round((values.physical+values.emotional+values.intellectual+300)/6);
  const summary=score>=70?'리듬이 고르게 흐르니 무리 없는 속도를 유지해 보세요.':score>=48?'활력과 휴식을 적절히 나누면 편안한 하루를 보내기 좋아요.':'에너지를 아껴 쓰고 중요한 일은 여유를 두고 살펴보세요.';
  const keywords=[values.physical>=0?'활력관리':'충분한휴식',values.emotional>=20?'감정여유':values.emotional<0?'마음돌봄':'안정리듬',values.intellectual>=20?'집중양호':values.intellectual<0?'천천히정리':'차분한판단'];
  const dates=Array.from({length:15},(_,index)=>index-7);
  const series=CYCLES.map(cycle=>({...cycle,points:dates.map(offset=>({offset,value:Math.round(cycleValue(days+offset,cycle.period))}))}));
  const lowest=[...rhythms].sort((a,b)=>a.value-b.value)[0];
  const periodIndex=Math.abs(days+lowest.period)%TWELVE_HOURS.length;
  const restPeriod=TWELVE_HOURS[periodIndex];
  const best=[...rhythms].sort((a,b)=>b.value-a.value)[0];
  const dateText=new Intl.DateTimeFormat('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'long'}).format(now);
  let chart=null;
  if(hasBirth&&profile?.time&&profile.time!=='시간 모름')try{chart=calculateSaju({birthISO:profile.birthISO,time:profile.time,timeKnown:true,calendar:profile.calendar||'양력',gender:profile.gender,birthPlace:profile.birthPlace||'seoul'})}catch{/* an incomplete legacy profile still gets its saved period label */}
  const birthTime=correctedBirthTimeLabel(chart,profile);
  return {date:today,dateText,birthISO:hasBirth?profile.birthISO:null,birthTime,timePeriodId:chart?.timeCorrection?.periodId||null,hasBirth,days,score,summary,keywords,rhythms,series,restPeriod:`${restPeriod.name} (${restPeriod.range})`,bestActivity:best.key==='physical'?'가벼운 산책이나 스트레칭':best.key==='emotional'?'편안한 대화나 취미 시간':'읽기·정리처럼 집중이 필요한 일',avoid:lowest.value<=-40?'과한 일정과 늦은 시간까지 이어지는 활동':'한 번에 여러 일을 몰아서 처리하기',tip:'몸의 신호를 살피며 할 일과 쉴 시간을 함께 계획해 보세요.'};
}
