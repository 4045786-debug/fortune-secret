var UnseI18n = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/i18n/browser.js
  var browser_exports = {};
  __export(browser_exports, {
    getLanguage: () => getLanguage,
    setLanguage: () => setLanguage,
    subscribe: () => subscribe,
    t: () => t
  });

  // src/i18n/tojeong-copy-ko.js
  var tojeong_copy_ko_default = {
    overallHeadline: "버티는 해가 아니라, 쌓아 온 기반이 실제 결과로 굳는 해",
    overallGeneral: "丁未년은 말보다 실속과 신뢰가 힘을 얻는 흐름입니다. 돈은 일의 마무리와 정산에서, 일은 맡은 몫을 해낸 뒤 커지는 기회에서 붙기 쉽습니다. 가까운 관계에서는 약속을 지키는 태도가 가장 큰 편이 됩니다.",
    overallPersonal: "丁未년의 불과 흙 기운이 일간 {dayMaster}의 선택에 현실성을 더합니다. {element} 기운이 두드러진 명식이라면 익숙한 실력과 관계망을 계약·수입·책임 있는 자리로 연결할 때 결과가 선명해집니다. 크게 벌이기보다 성과가 남는 판을 고르는 해입니다.",
    areas: "분야별 운세",
    monthly: "2027년 월별 흐름",
    scoreLabel: "점수",
    line1: "흐름이 열리는 곳",
    line2: "브레이크를 밟을 때",
    categories: [
      { headline: "본업의 수입과 밀린 정산이 돈의 중심을 잡습니다.", a: "급여·성과급·외상 대금·계약 정산처럼 이미 만든 가치가 현금으로 돌아오는 통로가 유리합니다.", b: "지인 부탁에 이름을 빌려주거나 수익을 확인하기 전에 투자금을 키우면 돈이 묶이기 쉽습니다." },
      { headline: "새 판보다 맡은 일을 눈에 보이는 성과로 바꾸는 승부가 유리합니다.", a: "승진·핵심 프로젝트·기존 거래처 재계약처럼 실적과 책임 범위가 선명한 제안을 밀어 보세요.", b: "역할과 보상이 정해지지 않은 확장·이직 제안은 서두르지 말고 기준부터 맞추세요." },
      { headline: "말보다 약속을 실제로 지키는 사람이 귀인입니다.", a: "현실적인 조언을 주고 일이나 집안일을 함께 맡아 주는 동료·가족과 손발이 맞습니다.", b: "“알아서 해주겠지”라는 기대와 짧고 날 선 말이 쌓이면 가까운 사이일수록 서운함이 커집니다." },
      { headline: "일이 잘 풀릴수록 몸은 뒤늦게 피로를 청구할 수 있습니다.", a: "일정이 끝난 뒤 기운이 꺼지거나 잠드는 시간이 밀리는 패턴을 살펴보세요.", b: "늦은 밤까지 몰아붙이지 말고 수면 시간을 먼저 고정하세요. 증상이 이어지면 진료를 받으세요." }
    ],
    monthCopy: {
      high: ["연초 계획을 실제 일정과 담당자로 확정하세요. 첫 실행력이 뒤를 끌어줍니다.", "소개와 협업 제안이 실무로 이어지기 좋습니다. 다음 일정까지 잡으세요.", "미뤄 둔 업무가 결과로 바뀝니다. 평가·정산·협상에서 원하는 몫을 제시하세요.", "상반기 성과가 보입니다. 재계약이나 보상 이야기를 꺼내세요.", "새 제안 하나를 시험 실행하고 책임자와 마감일을 정하세요.", "협업 성과가 큽니다. 기여도와 보상 기준을 합의하세요.", "실적을 인정받기 좋은 달입니다. 승진·단가 조정·거래처 확대를 요청하세요.", "복잡한 계약을 매듭짓고 납품·대금·책임 범위를 확정하세요.", "효과가 확인된 변화는 바로 정착시키세요.", "올해 성과가 수입이나 자리로 굳습니다. 결과를 협상에 올리세요.", "도움을 주고받은 관계가 결실을 맺습니다. 다음 기회를 약속하세요.", "연말 결산과 내년 계약을 챙겨 성과를 다음 수입으로 연결하세요."],
      mid: ["올해 해야 할 일과 미뤄도 될 일을 가르세요.", "실무 정보를 얻었다면 필요한 연락과 다음 약속으로 이어가세요.", "집중할 일 한두 개에 시간을 모으고 곁가지 업무를 줄이세요.", "미완료 건을 닫으면 다음 단계가 보입니다.", "제안을 작게 시험하고 반응을 본 뒤 키우세요.", "중요한 약속 사이에 여유를 남겨두세요.", "누가 결정하고 실행하는지 정하면 협업이 편해집니다.", "계약·결제·대금 날짜를 확인해 불필요한 지출을 막으세요.", "익숙한 방식 하나를 바꾸고 효율을 확인하세요.", "쌓아 둔 결과를 보여주면 다음 평가의 근거가 됩니다.", "무리한 약속을 줄이고 연말 전에 체력을 회복하세요.", "성과와 남은 일을 구분하고 내년 첫 과제를 정하세요."],
      low: ["새 출발을 여러 개 잡지 말고 일정과 고정비부터 줄이세요.", "말로만 합의하지 말고 역할과 약속을 다시 확인하세요.", "판을 키우지 말고 진행 중인 일부터 마감하세요.", "새 지출보다 미완료 업무와 비용을 정리하세요.", "선금·위약금·책임 범위를 확인할 때까지 계약을 보류하세요.", "추가 일정을 줄이고 회복 시간을 먼저 비우세요.", "부탁을 전부 받지 말고 담당 범위를 나누세요.", "큰 계약과 충동구매를 늦추고 환불·회수 조건부터 챙기세요.", "불안해서 방향을 급히 바꾸지 말고 검증된 방식으로 손실을 막으세요.", "무리한 확장·투자를 얹지 말고 현재 성과를 마무리하세요.", "꼭 필요한 일만 남겨 컨디션과 약속을 지키세요.", "새 계획보다 미수금·남은 업무·지출 정리가 우선입니다."]
    },
    guides: [{ title: "밀어붙일 때: 보상과 책임이 분명한 제안", text: "성과가 누구 몫인지 정해진 승진·재계약·프로젝트 제안은 주도적으로 잡으세요. 일정과 보상이 붙은 일이 실속을 만듭니다." }, { title: "힘을 모을 때: 이미 신뢰가 쌓인 사람과 한 팀", text: "함께 결과를 내 본 동료·거래처와 다음 일을 구체화하세요. 역할과 정산 기준을 나누면 관계와 돈을 함께 지킬 수 있습니다." }],
    cautions: [{ title: "막을 것: 감정이 올라온 날의 큰 지출", text: "들뜬 날의 투자·선물·충동구매는 다음 날 다시 판단하세요. 보증이나 공동명의처럼 되돌리기 어려운 약속은 대신 서지 마세요." }, { title: "줄일 것: 끝이 정해지지 않은 추가 책임", text: "마감·담당·보상이 없는 일은 그대로 떠안지 마세요. 수면과 기존 일의 품질을 무너뜨릴 만큼 확장하면 성과도 흐려집니다." }],
    guaReading: {
      upper: [
        { body: "새로운 시작과 주도권이 올해의 흐름을 엽니다.", guide: "먼저 작은 시도를 시작하고 반응을 확인하세요.", caution: "준비가 덜 된 상태에서 일을 한꺼번에 벌이지 마세요." },
        { body: "사람 사이의 조율과 유연한 교류가 성과를 잇습니다.", guide: "상대의 사정을 듣고 합의점을 구체적으로 정하세요.", caution: "좋은 분위기만 믿고 중요한 조건을 넘기지 마세요." },
        { body: "밝게 드러나는 실력과 분명한 표현이 기회를 부릅니다.", guide: "결과와 의도를 알기 쉬운 말과 자료로 보여주세요.", caution: "자신감이 앞서 확인과 경청을 놓치지 않도록 하세요." },
        { body: "움직임과 변화 속에서 막힌 일을 풀 실마리를 찾습니다.", guide: "멈춘 과제의 첫 단계를 정해 바로 실행하세요.", caution: "변화를 서두르느라 기존 약속을 흔들지 마세요." },
        { body: "신뢰와 균형을 다질수록 꾸준한 결실이 쌓입니다.", guide: "반복 가능한 방식과 책임 범위를 먼저 세우세요.", caution: "안정에 기대어 필요한 결정을 미루지 마세요." },
        { body: "살피고 배우는 시간이 다음 기회를 준비합니다.", guide: "자료와 조언을 모아 선택 기준을 정리하세요.", caution: "걱정만 키우며 행동 시점을 계속 늦추지 마세요." },
        { body: "기초를 정돈하고 속도를 조절하면 기반이 단단해집니다.", guide: "우선순위를 좁혀 한 가지씩 마무리하세요.", caution: "익숙한 방식이 항상 맞다고 단정하지 마세요." },
        { body: "꾸준한 돌봄과 협력이 주변의 힘을 모읍니다.", guide: "필요한 도움을 나누고 서로 맡을 일을 합의하세요.", caution: "모두를 챙기느라 자신의 시간과 몫을 비우지 마세요." }
      ],
      middle: [
        { body: "재물과 자원은 현금 흐름과 계약 조건을 살필수록 안정됩니다.", guide: "수입·비용·정산 시점을 숫자로 확인하세요.", caution: "회수 계획 없는 지출이나 투자를 늘리지 마세요." },
        { body: "직업과 성취는 맡은 역할을 눈에 보이는 결과로 바꾸는 데 달렸습니다.", guide: "완료 기준과 담당자, 보상을 시작 전에 맞추세요.", caution: "역할과 보상이 모호한 제안을 덥석 맡지 마세요." },
        { body: "관계의 흐름은 기대를 나누고 약속을 지키는 데서 살아납니다.", guide: "서로 바라는 점을 먼저 묻고 다음 약속을 정하세요.", caution: "추측이나 서운함을 쌓아 둔 채 결론 내리지 마세요." },
        { body: "진행 속도는 순서를 단순하게 만들수록 힘을 얻습니다.", guide: "가장 중요한 한 단계부터 끝내고 다음으로 넘어가세요.", caution: "동시에 너무 많은 일을 시작해 집중을 흩뜨리지 마세요." },
        { body: "변화와 선택은 작은 시험을 거쳐 현실성을 확인해야 합니다.", guide: "감당 가능한 규모로 시험하고 결과를 기록하세요.", caution: "검증 전부터 큰 비용이나 장기 약속을 걸지 마세요." },
        { body: "몸과 일상의 리듬을 지키는 일이 다른 성과의 바탕입니다.", guide: "휴식과 수면 시간을 일정에 먼저 확보하세요.", caution: "피로 신호를 무시하고 일정을 계속 추가하지 마세요." }
      ],
      lower: [
        { body: "작은 실행을 꾸준히 이어가면 흐름이 구체적인 진전으로 이어집니다.", guide: "이번 주 안에 끝낼 한 가지 행동을 정해 시작하세요.", caution: "작은 성과를 확인하기 전에 방향을 자주 바꾸지 마세요." },
        { body: "주변의 조언과 확인을 거치면 선택의 빈틈을 줄일 수 있습니다.", guide: "결정 전에 믿을 만한 사람과 조건을 한 번 더 검토하세요.", caution: "확인되지 않은 말이나 낙관만으로 약속하지 마세요." },
        { body: "속도를 낮추고 정리할 것을 정리하면 손실을 막고 다음 기회를 맞습니다.", guide: "일정과 비용을 정돈한 뒤 여유를 두고 다음 수를 고르세요.", caution: "급한 만회 심리로 지출이나 책임을 더 키우지 마세요." }
      ]
    }
  };

  // src/i18n/new-year-copy-ko.js
  var new_year_copy_ko_default = {
    top: { high: "쌓아 온 실력이 기회와 보상으로 돌아오는 해", mid: "판을 키우기보다 내 몫과 기반을 단단히 굳히는 해", low: "새 출발보다 돈과 체력의 누수를 막아야 편해지는 해" },
    totalHeadline: "무리하게 판을 키우기보다, 돈이 새는 구멍을 막고 내 몫을 단단히 굳히는 해",
    personal: { wood: "丁未년의 불·흙 기운이 일간 {stem}의 성장성을 현실적인 성과로 끌어옵니다. 목 기운이 강한 명식은 아이디어를 계약·교육·기획 결과물로 묶을 때 돈과 신뢰가 함께 붙습니다. 약속만 앞선 확장보다 완성한 결과를 먼저 보여주세요.", fire: "丁未년의 열기가 일간 {stem}의 표현력에 힘을 보탭니다. 화 기운이 강한 명식은 발표·영업·프로젝트에서 존재감이 커지지만 속도가 과하면 지출과 말실수가 뒤따를 수 있습니다. 성과를 정산하고 쉬는 구간까지 잡아야 이득이 남습니다.", earth: "丁未년의 흙 기운이 일간 {stem}의 현실감과 버티는 힘을 키웁니다. 토 기운이 강한 명식은 맡은 업무와 자산을 정리해 안정된 수입으로 굳히기 좋습니다. 익숙한 기반을 지키되 책임만 늘고 보상은 없는 일은 선을 그으세요.", metal: "丁未년의 불 기운이 일간 {stem}의 기준과 전문성을 결과로 드러내게 합니다. 금 기운이 강한 명식은 계약·분석·기술처럼 정확도가 보상으로 연결되는 일에서 힘을 받습니다. 완벽을 기다리다 협상 시기를 놓치지 말고 조건이 선명할 때 제시하세요.", water: "丁未년의 흙 기운이 일간 {stem}의 넓은 시야에 현실적인 틀을 줍니다. 수 기운이 강한 명식은 정보·거래·기획을 실행 가능한 계약으로 바꾸면 기회가 커집니다. 고민만 길게 하기보다 결정 기준과 마감을 세우고, 확인 전 자금 투입은 늦추세요." },
    general: "丁未년은 아이디어보다 손에 잡히는 결과와 신뢰가 빛나는 해입니다. 돈은 완성한 일의 보상과 정산에서, 일은 역할과 책임이 명확한 기회에서 붙기 쉽습니다. 관계에서도 말보다 약속을 지키는 행동이 편을 만듭니다.",
    keywords: { wood: ["성장기회", "실행력", "기반확장"], fire: ["성과가시화", "관계의온도", "속도조절"], earth: ["실속점검", "기반다지기", "내몫확보"], metal: ["전문성보상", "조건선명", "완성도"], water: ["정보를기회로", "현실화", "자금관리"] },
    areas: "새해 4대 분야",
    quarters: "분기별 흐름",
    points: "새해 행운 포인트",
    resolutionTitle: "새해 다짐 한마디",
    scoreLabel: "점수",
    labels: { opportunity: "힘을 받을 지점", caution: "미리 막을 함정" },
    categories: [
      { headline: "큰 한 방보다 본업과 정산에서 실속이 쌓입니다.", opportunity: "밀린 대금·성과급·계약 갱신처럼 이미 해낸 일의 값을 받는 통로가 유리합니다. 현금 흐름이 안정될수록 장기 자산도 차분히 키울 수 있습니다.", caution: "가까운 사람의 급한 부탁, 분위기에 휩쓸린 소비, 수익을 확인하기 전의 투자금 확대가 누수 지점입니다." },
      { headline: "경력과 책임이 보상으로 연결되는 자리를 잡으세요.", opportunity: "승진·핵심 역할·기존 고객 재계약처럼 결과와 권한이 분명한 선택에 힘이 실립니다. 쌓은 경험을 새 직함이나 더 나은 계약 조건으로 바꾸기 좋습니다.", caution: "보상은 흐릿한데 책임만 커지는 제안, 준비 없이 뛰어드는 이직·확장은 피로와 비용을 함께 키울 수 있습니다." },
      { headline: "좋은 관계는 응원보다 실제 분담에서 드러납니다.", opportunity: "필요한 말을 솔직히 해주고 일정을 함께 책임지는 동료·연인·가족이 힘이 됩니다. 함께 계획을 실행할 때 관계의 신뢰가 쌓입니다.", caution: "상대가 알아서 해주길 바라는 마음과 서운함을 쌓아 둔 뒤 터뜨리는 말다툼은 감정 소모를 키웁니다." },
      { headline: "일정을 꽉 채우면 성과보다 피로가 먼저 남을 수 있습니다.", opportunity: "바쁜 날 뒤에 회복 시간을 확보하고, 잠드는 시간을 지키면 집중력과 체력이 더 오래 갑니다.", caution: "야근과 늦은 밤 화면 사용이 겹치면 수면 리듬이 깨지기 쉽습니다. 불편이 계속되면 운세 풀이 대신 의료 전문가와 상담하세요." }
    ],
    quarterCopy: { high: ["봄 기운이 올라옵니다. 미뤄 둔 지원·제안·첫 미팅을 잡고 실행 날짜까지 확정하세요.", "기회가 넓어지는 분기입니다. 성과가 보이는 프로젝트와 협업을 맡되 보상과 역할을 먼저 합의하세요.", "한 해의 승부처입니다. 완성한 결과를 평가·계약·정산에 올려 수입과 권한으로 바꾸세요.", "결실을 거두고 내년으로 넘길 것을 고르세요. 미수금과 성과를 마감하고 무리한 신규 투자는 줄이세요."], mid: ["봄 계획을 현실적인 일정과 비용으로 바꾸세요. 한 번에 여러 일을 시작하지 말고 핵심 한 가지부터 움직이세요.", "사람과 일이 늘 수 있습니다. 중요한 협업만 골라 마감과 담당을 분명히 하세요.", "진행 중인 일의 완성도를 끌어올리세요. 확장보다 재계약·정산·후속 제안에 힘을 주세요.", "올해 성과를 정리하고 내년의 첫 과제를 정하세요. 무리한 연말 일정은 비워 회복을 챙기세요."], low: ["새 계획을 더하기보다 기반을 확인하세요. 고정비와 미완료 일을 정리하고 봄의 체력을 아껴 두세요.", "확장과 감정적인 결정은 늦추세요. 계약 조건과 협업 책임을 다시 맞추면 손실을 줄일 수 있습니다.", "속도를 낮추고 결과가 확인된 일만 이어가세요. 큰 지출과 이직 결정을 서두르지 마세요.", "마감과 휴식이 우선입니다. 남은 돈·업무·약속을 정리하고 내년 계획은 작게 잡으세요."] },
    habit: { wood: "매주 금요일, 아이디어 하나를 담당자·마감일·예산이 적힌 실행안으로 바꾸세요.", fire: "중요한 약속 전후로 30분을 비워 말실수와 과열을 줄이고 성과를 정리하세요.", earth: "월급이나 매출이 들어온 날, 저축·고정비·쓸 돈을 먼저 나눠 자동으로 남기세요.", metal: "매주 하나의 결과물을 공개하거나 협상 테이블에 올려 전문성이 보상으로 이어지게 하세요.", water: "투자나 계약 전 하루 멈춤 규칙을 두고, 확인된 숫자와 책임 범위만으로 결정하세요." },
    resolution: { wood: "생각만 키우지 말고, 올해 키울 일 하나를 계약과 결과물로 완성한다.", fire: "속도보다 마감을 챙겨, 보이는 성과를 실제 보상으로 바꾼다.", earth: "내 몫과 내 체력을 지키며, 꾸준히 남는 결과를 만든다.", metal: "완벽한 때를 기다리지 않고, 준비된 실력을 제값에 제안한다.", water: "가능성에 머물지 않고, 확인된 기회를 실행과 수입으로 연결한다." }
  };

  // src/i18n/compatibility-copy-ko.js
  var compatibility_copy_ko_default = {
    balance: { headline: "서로 다른 기운을 생활의 장점으로 바꾸는 조합", noPairHeadline: "같은 강점을 함께 키우고, 빈자리는 역할로 메우는 조합", pair: "{giver}에게 비교적 많은 {element} 기운이 {receiver}의 부족한 부분을 보탭니다. {effect}", pairSingle: "{giver}에게 있는 {element} 기운이 {receiver}에게 없는 부분을 채워줍니다. {effect}", dailyLife: "이 기운은 함께 결정하거나 일상을 꾸릴 때 상대가 놓친 역할을 채워주는 식으로 드러납니다.", noPair: "뚜렷하게 채워주는 오행보다 함께 가진 {shared} 기운이 이 관계의 공통 기반입니다. 두 사람이 편한 방식은 빠르게 맞지만, 비슷한 약점도 동시에 드러날 수 있어 역할을 나누면 균형이 좋아집니다.", effects: { wood: "새로운 시도와 성장을 밀어줍니다.", fire: "감정과 의사를 밖으로 표현하는 데 힘을 보탭니다.", earth: "계획을 생활 속 실행과 안정으로 붙잡아 줍니다.", metal: "결정 기준과 마무리를 선명하게 해줍니다.", water: "상대의 입장을 듣고 상황에 맞게 조절하는 여유를 보탭니다." } },
    elementNames: { wood: "목", fire: "화", earth: "토", metal: "금", water: "수" },
    labels: { works: "잘 맞는 포인트", friction: "부딪히는 포인트" },
    cooperationByMode: {
      friends: {
        title: "친구·함께하는 계획",
        good: { same: "{first}와 {second}가 모임에서 익숙한 역할을 나누면 약속이 수월해집니다. 일정과 더치페이 기준을 미리 맞춰 두세요.", firstSupports: "{first}가 모임이나 여행 아이디어를 먼저 내고 {second}가 날짜와 이동 계획을 챙기면 준비가 편합니다.", secondSupports: "{second}가 친구들을 연결하고 {first}가 장소와 세부 일정을 정리하면 모두가 참여하기 쉽습니다.", firstControls: "{first}가 가고 싶은 곳을 제안하고 {second}가 가능한 날짜와 취향을 보태면 함께 만족할 계획이 됩니다.", secondControls: "{second}가 일정을 빠르게 잡고 {first}가 비용과 준비 부담을 확인하면 한쪽에 일이 몰리지 않습니다." },
        friction: { same: "한 사람이 예약과 준비를 계속 맡지 않도록 역할을 번갈아 보세요. 모임 비용은 시작 전에 기준을 맞추면 부담이 줄어듭니다.", firstSupports: "{first}가 장소와 시간을 모두 정하면 {second}는 초대받은 사람처럼 느낄 수 있습니다. {second}의 일정과 의견도 먼저 확인하세요.", secondSupports: "{second}가 사람을 모으고 {first}가 비용과 준비를 전부 맡으면 부담이 한쪽으로 기웁니다. 해야 할 일을 나눠 보세요.", firstControls: "{first}가 계획을 주도하더라도 {second}가 원하지 않는 활동은 조정할 여지를 두세요.", secondControls: "{second}가 빠르게 약속을 확정하면 {first}가 시간이나 비용을 맞추기 어려울 수 있습니다. 확정 전에 가능한 범위를 물어보세요." }
      },
      dating: {
        title: "데이트·시간 조율",
        good: { same: "두 사람이 데이트 코스와 지출 범위를 함께 정하면 기대가 잘 맞습니다. 바쁜 주에는 각자 가능한 시간을 먼저 공유해 보세요.", firstSupports: "{first}가 데이트 아이디어를 내고 {second}가 예약과 시간을 챙기면 만남이 자연스럽게 이어집니다.", secondSupports: "{second}가 만날 기회를 만들고 {first}가 이동과 세부 계획을 보태면 편안한 데이트가 됩니다.", firstControls: "{first}가 데이트 방향을 제안하고 {second}가 선호하는 장소와 속도를 말하면 서로 만족하는 계획을 세우기 좋습니다.", secondControls: "{second}가 먼저 약속을 추진하고 {first}가 일정과 지출을 확인하면 기대와 현실을 함께 맞출 수 있습니다." },
        friction: { same: "데이트 비용이나 연락 빈도를 당연히 같다고 여기지 말고, 서로 편한 기준을 말로 맞춰 보세요.", firstSupports: "{first}가 만남의 시간과 코스를 일방적으로 정하면 {second}는 맞추기만 한다고 느낄 수 있습니다. 선택지를 함께 고르세요.", secondSupports: "{second}가 약속을 잡고 {first}가 늘 시간과 이동을 맞추면 피로가 쌓입니다. 바쁜 시기에는 가능한 시간을 솔직히 나누세요.", firstControls: "{first}가 관계의 속도를 정하려 할수록 {second}는 부담을 느낄 수 있습니다. 미래 계획은 질문하고 함께 합의하세요.", secondControls: "{second}가 답이나 약속을 재촉하면 {first}가 압박을 느낄 수 있습니다. 연락이 늦는 이유와 서로 가능한 시간을 먼저 확인하세요." }
      },
      couples: {
        title: "공동 생활 분담",
        good: { same: "생활비와 저축 목표를 함께 확인하고 집안일을 익숙한 방식대로 나누면 일상이 안정됩니다. 육아 일정도 한눈에 공유해 보세요.", firstSupports: "{first}가 큰 생활 계획을 제안하고 {second}가 가사·육아 일정과 실행을 챙기면 공동 목표가 구체화됩니다.", secondSupports: "{second}가 필요한 변화를 먼저 살피고 {first}가 예산과 실천 계획을 정리하면 생활에 무리 없이 반영하기 좋습니다.", firstControls: "{first}가 우선순위를 정하더라도 {second}가 가사와 돌봄에서 맡을 몫을 함께 정하면 부담이 고르게 나뉩니다.", secondControls: "{second}가 가족 일정을 추진하고 {first}가 저축 목표와 생활비 흐름을 점검하면 안정과 실행을 함께 챙길 수 있습니다." },
        friction: { same: "생활비·저축·집안일을 한 사람이 알아서 맡는다고 생각하지 말고, 실제 부담을 정기적으로 다시 나눠 보세요.", firstSupports: "{first}가 가정의 결정을 대신 내리면 {second}는 동등한 의견을 내기 어렵습니다. 큰 지출과 양육 방침은 함께 결정하세요.", secondSupports: "{second}가 가사와 돌봄을 대부분 맡으면 지치기 쉽습니다. {first}와 보이지 않는 준비까지 구체적으로 나눠 보세요.", firstControls: "{first}가 모든 집안일과 양육 방식을 확인하면 {second}가 존중받지 못한다고 느낄 수 있습니다. 각자 맡은 영역을 믿고 조정하세요.", secondControls: "{second}가 지출이나 가족 일정을 빠르게 결정하면 {first}가 따라가기 어려울 수 있습니다. 저축 목표와 중요한 결정 기준을 미리 맞추세요." }
      },
      colleagues: {
        title: "업무·협업",
        good: { same: "업무 기준을 공유하고 자료 정리와 일정 관리를 나누면 협업이 매끄럽습니다. 마감과 담당자를 분명히 정하세요.", firstSupports: "{first}가 제안과 외부 소통을 맡고 {second}가 일정과 산출물을 관리하면 아이디어가 결과로 이어집니다.", secondSupports: "{second}가 기회를 연결하고 {first}가 세부 실행과 마감을 맡으면 성과를 만들기 좋습니다.", firstControls: "{first}가 목표와 우선순위를 정하고 {second}가 현장 실행과 점검을 맡을 때 강점이 살아납니다.", secondControls: "{second}가 협의와 추진을 맡고 {first}가 범위와 일정을 점검하면 속도와 품질을 함께 지킬 수 있습니다." },
        friction: { same: "두 사람이 같은 일을 중복하거나 마감 확인을 놓치지 않도록 담당 범위와 최종 검토자를 정하세요.", firstSupports: "{first}가 방향과 세부 방법을 모두 정하면 {second}의 책임감과 주도성이 줄 수 있습니다. 실행 방식은 맡긴 뒤 결과를 함께 점검하세요.", secondSupports: "{second}가 기회를 가져오고 {first}가 후속 작업을 모두 맡으면 성과와 부담이 어긋납니다. 공로와 마무리 일을 함께 나누세요.", firstControls: "{first}가 세부 작업까지 승인하면 {second}의 진행이 늦어질 수 있습니다. 보고 시점과 변경 권한을 먼저 정하세요.", secondControls: "{second}가 범위를 넓히고 {first}가 일정과 마감을 수습하면 마찰이 생깁니다. 우선순위와 변경 절차를 합의하세요." }
      }
    },
    cards: {
      communication: { headline: { same: "설명이 길지 않아도 통하는 편한 대화형", firstSupports: "{first}의 격려가 {second}의 말문과 자신감을 여는 조합", secondSupports: "{second}가 분위기를 풀고 {first}가 생각을 정리해 주는 조합", firstControls: "{first}는 결론이 빠르고 {second}는 자기 방식이 있어 조율이 핵심", secondControls: "{second}의 추진이 {first}의 신중함을 깨우지만 속도차가 생길 수 있음" }, good: { same: "비슷한 기준과 관심사에서 말이 잘 이어집니다. 함께 아는 주제를 정하면 금세 한편이 됩니다.", firstSupports: "{first}가 먼저 응원하면 {second}가 망설이던 이야기를 꺼내기 쉽습니다. 서로 장점을 알아봐 줄 때 대화가 살아납니다.", secondSupports: "{second}가 분위기를 부드럽게 열고 {first}가 핵심을 정리하면 대화가 길을 잃지 않습니다.", firstControls: "{first}가 방향을 잡는 힘이 있어 막힌 일을 정리하기 좋습니다. {second}가 원하는 선택지를 말할 자리를 주면 결론이 단단해집니다.", secondControls: "{second}가 먼저 움직여 대화를 열고 {first}가 현실적인 조건을 붙일 때 실행 가능한 합의가 나옵니다." }, friction: { same: "서로 알아서 알 거라 생각해 중요한 말을 생략할 수 있습니다. 말투가 짧아진 날에는 동의로 받아들이지 마세요.", firstSupports: "{first}가 도와주려는 마음으로 조언을 쏟으면 {second}는 평가받는다고 느낄 수 있습니다. 부탁받기 전 대신 결론 내리지 않는 것이 좋습니다.", secondSupports: "{second}가 분위기만 맞추고 불편을 삼키면 {first}는 문제가 없는 줄 압니다. 웃으며 넘긴 뒤 쌓아두지 마세요.", firstControls: "{first}가 답을 재촉할수록 {second}는 설명을 줄이고 버틸 수 있습니다. 압박은 결정 속도를 높이기보다 침묵을 부를 수 있습니다.", secondControls: "{second}의 빠른 결론이 {first}에게 일방 통보처럼 들릴 수 있습니다. 말이 없어도 동의한 것으로 여기지 마세요." } },
      friendship: { headline: { same: "편안한 공감과 믿음을 바탕으로 오래 이어지는 우정", firstSupports: "{first}의 응원이 {second}의 자신감과 시도를 북돋우는 친구", secondSupports: "{second}가 분위기를 열고 {first}가 든든히 받쳐 주는 우정", firstControls: "{first}가 방향을 제안하고 {second}가 자기 의견을 보태며 맞춰 가는 사이", secondControls: "{second}가 먼저 움직이고 {first}가 신중한 판단을 더하는 친구" }, good: { same: "공통 관심사를 함께 즐기면서도 각자의 시간을 존중하면 신뢰가 차곡차곡 쌓입니다.", firstSupports: "{first}가 먼저 응원과 초대를 건네면 {second}도 새로운 활동에 편하게 참여할 수 있습니다.", secondSupports: "{second}가 모임을 편하게 열고 {first}가 이야기를 차분히 들어 주면 서로 든든한 친구가 됩니다.", firstControls: "{first}가 활동의 방향을 제안하되 {second}가 원하는 선택지도 함께 정하면 둘 다 즐겁게 참여할 수 있습니다.", secondControls: "{second}가 먼저 일정을 제안하고 {first}가 현실적인 시간과 방법을 보태면 함께할 계획이 잘 이어집니다." }, friction: { same: "늘 같은 방식으로 만나다 보면 한쪽의 변화나 부담을 놓칠 수 있습니다. 약속과 비용은 편하게 다시 확인하세요.", firstSupports: "{first}가 도와주려는 마음으로 결정을 대신하면 {second}는 자기 선택을 존중받지 못한다고 느낄 수 있습니다.", secondSupports: "{second}가 늘 분위기를 맞추느라 불편을 숨기면 {first}는 알아차리기 어렵습니다. 부담을 솔직히 나눠 보세요.", firstControls: "{first}가 활동을 정하고 {second}의 의견을 듣지 않으면 함께하는 일이 의무처럼 느껴질 수 있습니다.", secondControls: "{second}가 계획을 빠르게 확정하면 {first}가 따라가기 벅찰 수 있습니다. 결정 전 서로 가능한 범위를 확인하세요." } },
      affection: { headline: { same: "익숙한 공감이 빨리 생기는 만큼 새로움도 챙겨야 하는 사이", firstSupports: "{first}가 표현을 열고 {second}가 애정을 키우는 상호 보완형", secondSupports: "{second}의 다정한 추진과 {first}의 안정감이 맞물리는 조합", firstControls: "{first}의 직진이 끌림을 만들고 {second}의 경계가 관계의 속도를 조절", secondControls: "{second}가 먼저 다가가고 {first}가 신뢰를 확인하며 깊어지는 사이" }, good: { same: "{first}의 일주 {firstDay}와 {second}의 일주 {secondDay}는 익숙한 감정 코드가 빨리 맞을 수 있습니다. 함께 보내는 일상이 애정 표현이 됩니다.", firstSupports: "{first}의 일주 {firstDay}가 먼저 호감과 응원을 드러내고 {second}의 일주 {secondDay}가 그 마음을 받아 키우는 흐름입니다.", secondSupports: "{second}의 일주 {secondDay}가 먼저 분위기를 만들면 {first}의 일주 {firstDay}는 관계를 안정적으로 이어갈 힘을 보탭니다.", firstControls: "{first}의 일주 {firstDay}가 솔직하게 다가가고 {second}의 일주 {secondDay}가 신뢰를 확인하며 깊어집니다. 서로 다른 속도가 오히려 긴장을 만듭니다.", secondControls: "{second}의 일주 {secondDay}가 먼저 다가가고 {first}의 일주 {firstDay}가 약속과 안정감을 더할 때 끌림이 오래 갑니다." }, friction: { same: "비슷한 방식만 고집하면 데이트가 익숙함에 갇힐 수 있습니다. 애정 표현은 당연히 알아주겠지 하고 넘기지 마세요.", firstSupports: "{first}가 계속 챙기고 {second}가 받기만 하면 한쪽이 연인보다 보호자처럼 느껴질 수 있습니다. {second}도 행동으로 답해야 합니다.", secondSupports: "{second}가 맞춰주는 역할만 하면 겉으론 평온해도 서운함이 누적됩니다. {first}는 상대의 거절과 피로 신호를 놓치지 마세요.", firstControls: "{first}는 빨리 확답을 원하고 {second}는 압박을 느껴 물러설 수 있습니다. 답을 재촉하는 순간 애정 확인이 힘겨루기로 변합니다.", secondControls: "{second}가 관계의 속도를 주도하고 {first}가 침묵하면 불만이 뒤늦게 터질 수 있습니다. 작은 서운함을 그날 풀어야 합니다." } },
      cooperation: { headline: { same: "일의 기준은 잘 맞지만 같은 구멍을 놓칠 수 있는 팀", firstSupports: "{first}가 판을 열고 {second}가 결과를 내는 추진·실행 조합", secondSupports: "{second}가 기회를 만들고 {first}가 실무로 굳히는 조합", firstControls: "{first}가 큰 방향을 잡고 {second}가 현장 감각을 더할 때 시너지가 큼", secondControls: "{second}가 속도를 내고 {first}가 리스크를 잡아주는 역할 분담형" }, good: { same: "{first}와 {second}가 익숙한 영역을 맡으면 결정이 빠르고 비용도 줄어듭니다. 함께 맡을 일은 기준을 맞추고, 필요한 정보와 준비를 미리 나누면 편합니다.", friends: "{first}가 사람과 아이디어를 연결하고 {second}가 일정과 정리를 맡으면 모임이나 여행이 매끄럽게 흘러갑니다.", dating: "{first}가 아이디어를 내고 {second}가 예약과 일정을 꼼꼼히 챙기면 함께하는 데이트나 여행이 훨씬 즐거워집니다.", firstSupports: "{first}는 제안·대외 협의, {second}는 일정·실행을 맡으면 일이 앞으로 나갑니다. {first}가 기회를 열고 {second}가 완성하는 흐름이 강합니다.", secondSupports: "{second}가 사람과 기회를 연결하고 {first}가 세부 실행과 마감을 맡으면 결과가 남습니다. 자료 정리와 일정 관리처럼 필요한 역할을 나누기 좋습니다.", firstControls: "{first}는 우선순위와 방향, {second}는 세부 실행과 현장 확인을 맡을 때 효율이 높습니다. 큰 결정 전 {second}의 리스크 감각을 들으면 실수가 줄어듭니다.", secondControls: "{second}는 추진과 협상, {first}는 시간·일정·최종 확인을 맡으면 균형이 맞습니다. {first}가 브레이크를 걸어야 할 때 설명할 권한도 보장하세요." }, friction: { same: "둘 다 익숙한 방식만 고집하면 새로운 문제를 놓칩니다. 약속이나 프로젝트 마감처럼 확인 책임자를 한 사람으로 정하세요.", friends: "{first}가 판을 벌리고 {second}가 뒷정리를 전부 맡으면 피로가 쌓입니다. 준비와 비용을 상황에 맞게 나누세요.", dating: "{first}가 제안만 하고 {second}가 준비와 정리를 전부 맡으면 서운함이 쌓입니다. 데이트 비용과 준비 역할을 자연스럽게 나누세요.", firstSupports: "{first}가 결정까지 대신하고 {second}가 실행만 하면 주도권 불만이 쌓입니다. 아이디어를 낸 사람과 최종 결정자를 따로 정하지 마세요.", secondSupports: "{second}가 기회를 가져오고 {first}가 뒷정리를 전부 맡으면 부담이 한쪽에 몰립니다. 성과와 후속 작업을 기여에 맞게 나누세요.", firstControls: "{first}가 모든 세부를 승인하려 하면 {second}는 손을 놓거나 반발할 수 있습니다. 시간·범위 같은 개입 기준만 먼저 합의하세요.", secondControls: "{second}가 빠르게 벌이고 {first}가 계속 수습하면 서로를 무책임하거나 답답하다고 느낍니다. 시간 범위와 중단 조건을 시작 전에 정하세요." } }
    },
    advice: { same: "대화가 술술 풀리는 날에도 중요한 합의는 한 문장으로 되짚으세요. “오늘 정할 것 하나”만 정하고 나머지는 다음 대화로 넘기면 같은 말을 다르게 이해하는 일을 줄일 수 있습니다.", firstSupports: "결론을 서두르는 쪽은 질문 하나만 던지고, 망설이는 쪽은 원하는 결과부터 말하세요. 이번 대화에서 결정할 한 가지를 정하면 지원이 간섭으로 바뀌지 않습니다.", secondSupports: "분위기를 살리느라 모두 맞춰주기 전에 불편한 조건 하나를 먼저 말하세요. 상대는 해결책부터 내기보다 그 조건을 받아들일 수 있는지 답하면 감정 소모가 줄어듭니다.", firstControls: "방향을 정하기 전에 상대가 선택지 두 개를 내고, 먼저 결론을 내리는 쪽은 그중 하나를 고르는 방식으로 합의하세요. 주도권을 다투지 않고도 결론이 납니다.", secondControls: "일정을 확정하기 전에 상대에게 일정이나 속도 중 가장 중요한 기준 하나를 물으세요. 말수가 적은 쪽도 침묵 대신 한계를 숫자나 날짜로 말해야 합니다." }
  };

  // src/i18n/ko.js
  var ko_default = {
    tojeongCopy: tojeong_copy_ko_default,
    newYearCopy: new_year_copy_ko_default,
    compatibilityCopy: compatibility_copy_ko_default,
    seo: { title: "2027 신년운세 무료 · 토정비결·사주 | 운세비결", description: "2027년 정미년 무료 신년운세, 토정비결, 전통 사주(만세력 2.0.0), 궁합, 오늘의 운세를 가입 없이 바로 확인하세요." },
    about: { button: "운세비결 소개", title: "운세비결 소개", subtitle: "계산 기준과 콘텐츠 안내", intro: "운세비결은 전통 명리와 달력 정보를 바탕으로 오늘과 한 해의 흐름을 살펴보는 참고용 서비스입니다.", featuresTitle: "주요 기능", engine: "검증된 만세력 엔진 manseryeok 2.0.0으로 사주 네 기둥을 계산합니다. 선택한 출생지의 시간대·경도(진태양시)·균시차·역사적 서머타임과 야자시(splitJasi) 보정을 적용하며, 주요 검증 명식 5개 테스트가 모두 일치했습니다.", terms: "24절기와 입춘 절입 기준을 반영하고, 음력·윤달 날짜 변환을 지원합니다.", hours: "출생 시각을 12시진 이름과 시간 범위로 안내합니다.", yearly: "매년 토정비결과 신년운세 콘텐츠를 제공합니다.", verified: "주요 명식 결과를 다섯 가지 기준 사례와 대조해 확인했습니다.", note: "운세와 해석은 재미와 참고를 위한 콘텐츠입니다." },
    language: { ko: "한국어", en: "영어" },
    sidebar: {
      brand: "운세비결",
      menu: "MENU",
      myPage: "MY PAGE",
      home: "홈",
      today: "오늘의 운세",
      saju: "전통 사주",
      compatibility: "전통 궁합",
      tarot: "오늘의 타로",
      dream: "꿈풀이",
      zodiac: "오늘의 띠별운세",
      tojeong: "토정비결",
      newYear: "신년운세",
      guide: "사주·타로 사전",
      profile: "내 정보 관리",
      profileNameDefault: "나의 운세",
      profileDateDefault: "정보를 등록해 주세요",
      saved: "저장한 운세",
      footer1: "오늘의 작은 힌트가",
      footer2: "좋은 하루의 시작이 되기를."
    },
    hero: {
      eyebrow: "TODAY'S FORTUNE",
      line1: "오늘의 흐름을 읽고,",
      line2: "좋은 기운을 만나보세요.",
      subtitle: "작은 선택이 모여 오늘의 운을 만듭니다.",
      keyword1: "차분한 집중",
      keyword2: "지금은 한 번 더 생각",
      keyword3: "따뜻한 대화",
      action: "오늘의 운세 자세히 보기　→"
    },
    navigation: { home: "오늘", notification: "알림", noNotifications: "새로운 알림이 없습니다", mobileToday: "오늘운세", mobileSaju: "사주", mobileCompatibility: "궁합", mobileProfile: "MY" },
    elements: { 목: "목", 화: "화", 토: "토", 금: "금", 수: "수" },
    ganji: {
      stems: { 甲: "갑", 乙: "을", 丙: "병", 丁: "정", 戊: "무", 己: "기", 庚: "경", 辛: "신", 壬: "임", 癸: "계" },
      branches: { 子: "자", 丑: "축", 寅: "인", 卯: "묘", 辰: "진", 巳: "사", 午: "오", 未: "미", 申: "신", 酉: "유", 戌: "술", 亥: "해" },
      animals: { 子: "쥐", 丑: "소", 寅: "호랑이", 卯: "토끼", 辰: "용", 巳: "뱀", 午: "말", 未: "양", 申: "원숭이", 酉: "닭", 戌: "개", 亥: "돼지" }
    },
    modal: {
      profile: { title: "내 정보", description: "운세 풀이에 사용할 기본 정보를 등록할 수 있어요." },
      common: {
        name: "이름",
        birthPlace: "출생 도시",
        customPlace: "직접 입력",
        customPlaceName: "도시 이름",
        timezone: "시간대",
        timezoneHint: "IANA 시간대 이름 (예: Asia/Seoul)",
        timezoneInvalid: "유효한 IANA 시간대를 입력해 주세요.",
        longitude: "경도",
        longitudeHint: "동경은 +, 서경은 −입니다.",
        gender: "성별",
        noSelection: "선택 안 함",
        male: "남자",
        female: "여자",
        birthDate: "생년월일",
        birthTime: "태어난 시간",
        timeUnknown: "시간 모름",
        timeCorrection: "입력 {input} → 보정 {solar} ({period})",
        timeCorrectionChanged: "진태양시 보정으로 적용 시진이 달라졌습니다.",
        calendar: "달력 기준",
        solar: "양력",
        lunar: "음력",
        leapMonth: "윤달",
        periodNames: { jasi: "자시", chuksi: "축시", inshi: "인시", myosi: "묘시", jinshi: "진시", sashi: "사시", oshi: "오시", mishi: "미시", shinshi: "신시", yushi: "유시", sulshi: "술시", haeshi: "해시" },
        savedHint: "입력한 정보는 이 기기에 저장되어 풀이 화면에 사용됩니다.",
        saveAndRead: "저장하고 운세 보기",
        share: "공유하기",
        shareApp: "앱 공유",
        appShareTitle: "운세비결 — 오늘의 흐름을 읽다",
        appShareText: "전통 사주, 오늘의 운세, 궁합, 타로를 무료로 확인해 보세요.",
        appCopied: "앱 링크가 복사되었습니다",
        copied: "링크가 복사되었습니다.",
        copyFailed: "복사에 실패했습니다.",
        partner: "상대방",
        done: "확인",
        close: "닫기",
        periods: { jasi: "자시 (23~01시)", chuksi: "축시 (01~03시)", inshi: "인시 (03~05시)", myosi: "묘시 (05~07시)", jinshi: "진시 (07~09시)", sashi: "사시 (09~11시)", oshi: "오시 (11~13시)", mishi: "미시 (13~15시)", shinshi: "신시 (15~17시)", yushi: "유시 (17~19시)", sulshi: "술시 (19~21시)", haeshi: "해시 (21~23시)" }
      },
      tarot: {
        title: "오늘의 타로",
        description: "마음속 질문을 떠올리고 카드 한 장으로 오늘의 흐름을 살펴보세요.",
        prompt: "마음속 질문을 떠올리고 카드를 골라보세요.",
        pick: "마음에 닿는 카드를 선택해 보세요.",
        retry: "다른 카드 다시 뽑기",
        done: "확인",
        fields: { relationship: "연애·대인", work: "일·학업", money: "금전·선택" },
        cards: {
          c0: { title: "바보 — 가벼운 첫걸음", keywords: "시작 · 호기심 · 가능성", reading: "새로운 기회가 가까이 있지만 모든 조건이 갖춰지기를 기다릴 필요는 없습니다. 작은 시도로 방향을 확인하고, 충동적인 결정은 한 번 더 살펴보세요." },
          c1: { title: "마법사 — 가진 것을 활용하기", keywords: "집중 · 기술 · 실행", reading: "지금 가진 경험과 도구를 잘 조합하면 막혀 있던 일을 움직일 수 있습니다. 생각을 계획으로 옮기고 오늘 처리할 한 가지를 분명히 해 보세요." },
          c2: { title: "여사제 — 조용히 살피기", keywords: "직관 · 관찰 · 보류", reading: "아직 드러나지 않은 정보가 있을 수 있으니 서둘러 결론 내리지 마세요. 사실과 추측을 구분하고, 필요한 질문을 준비해 보세요." },
          c3: { title: "여황제 — 돌봄과 풍요", keywords: "돌봄 · 성장 · 여유", reading: "정성 들여 쌓아온 관계나 일이 안정감을 얻을 수 있습니다. 결과를 재촉하기보다 꾸준히 돌보고 자신에게도 휴식을 허락해 보세요." },
          c4: { title: "황제 — 기준과 책임", keywords: "질서 · 책임 · 경계", reading: "할 일의 순서를 세우고 기준을 분명히 하면 흐름이 안정됩니다. 역할을 나누고 계획에 여유를 더해 변화에 대응해 보세요." },
          c5: { title: "교황 — 배움과 조언", keywords: "배움 · 전통 · 멘토", reading: "검증된 방법이나 경험자의 조언이 실마리가 될 수 있습니다. 배운 내용을 지금 상황에 맞춰 적용해 보세요." },
          c6: { title: "연인 — 마음을 나누는 선택", keywords: "소통 · 가치관 · 합의", reading: "중요한 선택 앞에서 자신의 마음과 우선순위를 살펴보세요. 충분히 듣고 합의할수록 결정에 대한 후회가 줄어듭니다." },
          c7: { title: "전차 — 방향을 정하고 전진", keywords: "추진력 · 목표 · 조율", reading: "목표를 분명히 하고 집중하면 진전이 빠릅니다. 가장 중요한 방향을 선택하고 중간 점검으로 속도를 조율해 보세요." },
          c8: { title: "힘 — 부드러운 용기", keywords: "인내 · 용기 · 자기조절", reading: "강하게 밀어붙이기보다 차분한 태도로 상황을 다루세요. 꾸준한 작은 행동은 생각보다 큰 변화를 만듭니다." },
          c9: { title: "은둔자 — 나만의 점검 시간", keywords: "성찰 · 정리 · 집중", reading: "잠시 생각을 정리하면 중요한 단서가 보일 수 있습니다. 지금까지의 진행 상황을 돌아보고 다음 단계를 정해 보세요." },
          c10: { title: "운명의 수레바퀴 — 변화의 흐름", keywords: "전환 · 기회 · 유연함", reading: "예상과 다른 변화가 생겨도 곧 나쁜 결과를 뜻하지는 않습니다. 조정할 수 있는 부분부터 살피고 조건을 확인하세요." },
          c11: { title: "별 — 천천히 빛나는 가능성", keywords: "희망 · 꾸준함 · 방향 점검", reading: "결과를 서두르기보다 방향을 다듬을 때입니다. 오늘 실천할 수 있는 작은 행동 하나를 정해 꾸준히 이어가 보세요." }
        },
        fieldRelationship: "상대의 마음을 살피고 솔직하고 편안한 대화를 이어가 보세요.",
        fieldWork: "우선순위를 정하고 필요한 준비를 작은 단계로 나누어 진행해 보세요.",
        fieldMoney: "비용과 조건을 확인하고 감당할 수 있는 범위에서 결정하세요."
      },
      compat: {
        title: "전통 궁합",
        description: "두 사람의 정보를 입력해 서로의 조화로운 점을 알아보세요.",
        partnerInfo: "상대방 정보",
        partnerHint: "이름과 성별은 선택 항목이며, 생년월일과 달력 기준은 명식 계산에 필요합니다.",
        partnerName: "이름 (선택)",
        partnerGender: "성별",
        partnerGenderSelect: "선택 안 함",
        modeSelector: "관계 유형 선택",
        modeFriends: "친구",
        modeDating: "연인",
        modeMarriage: "결혼",
        modeCouples: "부부",
        modeFocusTitle: "이 관계에서 살펴볼 점",
        modeFriendsDesc: "대화가 잘 통하는 지점과 편안한 거리감을 살펴보고, 의리와 배려를 나누는 방법 및 갈등이 생길 때 주의할 점을 확인해 보세요.",
        modeFriendsTopics: "대화 코드|편한 거리감|의리·배려|갈등 주의보",
        modeDatingDesc: "서로에게 끌리는 이유와 감정 표현 방식을 살펴보고, 오해나 답이 늦을 때 생기는 다툼을 줄이는 관계 팁을 확인해 보세요.",
        modeDatingTopics: "끌림 포인트|감정 표현|오해·읽씹 주의|관계 팁",
        modeMarriageDesc: "생활과 돈을 바라보는 기준, 현실적인 역할 분담을 살펴보고 오래 함께 지낼 때 안정감을 만드는 방법을 확인해 보세요.",
        modeMarriageTopics: "현실적인 합|경제·생활관|역할 분담|장기 안정성",
        modeCouplesDesc: "함께 사는 일상의 리듬과 스트레스를 푸는 방식을 살펴보고 서로의 기운을 북돋우는 태도와 실천 조언을 확인해 보세요.",
        modeCouplesTopics: "생활 리듬|스트레스 해소|서로를 살리는 태도|실천 조언",
        resultTitle: "두 사람의 사주 궁합 비교",
        resultIntro: "각자의 생년월일·달력·출생 시각으로 별도 명식을 계산했습니다.",
        personLabel: "성별 미선택",
        year: "연주",
        month: "월주",
        day: "일주",
        hour: "시주",
        dayMaster: "일간",
        elements: "오행",
        relationTitle: "일간 오행 관계",
        same: "비슷한 기준과 관심사를 바탕으로 편안한 공감대를 만들 수 있어요.",
        firstSupports: "첫 번째 사람의 기운이 상대방을 북돋워 함께 성장하기 좋은 조합이에요.",
        secondSupports: "상대방의 기운이 첫 번째 사람에게 힘을 보태는 조합이에요.",
        firstControls: "첫 번째 사람이 방향을 빠르게 잡을 수 있어, 상대의 의견을 확인하면 조화가 좋아져요.",
        secondControls: "상대방이 방향을 주도하기 쉬운 조합이라, 서로의 선택권을 존중하는 것이 중요해요.",
        scoreTitle: "궁합 점수와 한줄 요약",
        complementTitle: "오행 보완 분석",
        cardsTitle: "분야별 궁합",
        adviceTitle: "관계를 위한 조언",
        communicationTitle: "성격·소통",
        affectionTitle: "연애·애정",
        friendshipTitle: "우정·신뢰",
        cooperationTitle: "현실·협업",
        communication: "비슷한 기준이 공감대를 만들지만, 서로 같은 생각일 것이라 넘겨짚지 않는 편이 좋습니다. 궁금한 점은 직접 확인해 보세요.",
        affection: "가까운 관계에서는 서로의 소통 방식과 기대를 살피고, 원하는 바를 구체적으로 나누어 보세요.",
        cooperation: "함께 나타나는 오행은 익숙하게 협력할 수 있는 영역입니다. 강점에 따라 역할을 나누고 약한 부분은 계획으로 보완해 보세요.",
        complement: "두 사람의 오행 분포는 참고 자료로 보고, 실제 생활에서 서로의 강점을 나누어 쓰는 것이 중요합니다.",
        advice: "마음이 다를 때 상대의 의도를 추측하기보다 구체적으로 확인해 보세요. 정기적으로 일정과 기대를 맞추는 짧은 대화가 도움이 됩니다.",
        disclaimer: "점수와 풀이 문구는 두 사람의 일간·오행 분포를 요약한 참고 정보입니다. 관계의 결과를 단정하지 않습니다."
      },
      mindset: { title: "성격·스트레스 분석", description: "네 가지 선택과 사주 기질을 함께 살펴보는 자기이해 리포트입니다.", intro: "사주에서 살펴본 강점과 오행의 균형을 바탕으로, 잘 쓰는 사고 방식과 어울리는 직업, 흥미, 일하기 좋은 환경을 함께 정리합니다.", q1Title: "1. 일을 처리할 때 나는", plan: "계획을 세우고 루틴대로 진행하는 편", flow: "상황에 따라 즉흥적으로 몰입하는 편", bigPicture: "큰 그림과 아이디어를 먼저 그리는 편", details: "눈앞의 현실과 디테일부터 챙기는 편", stylePlan: "계획을 세워 순서대로 진행", styleFlow: "흐름에 따라 몰입", styleBigPicture: "큰 그림과 아이디어 우선", styleDetails: "현실과 세부부터 확인", styleWithdraw: "조용히 혼자 정리", styleAnalyze: "이유와 해결책을 분석", styleBurst: "감정을 표현하며 풀기", styleWork: "일에 집중해 해결", styleAlone: "혼자 몰입하며 회복", stylePeople: "사람들과 어울리며 회복", styleRecognition: "인정과 격려에서 힘을 얻음", q2Title: "2. 스트레스를 받으면 나는", withdraw: "말을 줄이고 혼자 피하는 편", analyze: "원인을 논리적으로 분석하는 편", burst: "참다가 한 번에 표현하는 편", work: "일에 더 몰두하는 편", q3Title: "3. 에너지가 차오를 때는", q4Title: "4. 중요한 결정을 내릴 때 나는", evidence: "데이터와 근거를 따져 결정하는 편", feelings: "내 마음과 상대 기분을 살피는 편", act: "일단 정해서 빠르게 실행하는 편", wait: "여러 가능성을 열어 두고 지켜보는 편", styleEvidence: "근거와 데이터를 확인", styleFeelings: "내 마음과 상대 기분을 살핌", styleAct: "정한 뒤 빠르게 실행", styleWait: "가능성을 열어 두고 지켜봄", alone: "혼자 깊이 파고들 때", people: "사람들과 어울릴 때", recognition: "노력을 인정받을 때", typeBase: "차분히 흐름을 살피는 탐구자", answerPrompt: "문항을 선택할수록 참고 경향이 구체화됩니다.", defenseBase: "스트레스를 받으면 스스로 기준을 세우고 버티다 지치기 쉬워요.", tipBase: "지금 당장 할 일 하나만 남기고, 5분만 쉬며 호흡을 고르세요.", choosePrompt: "네 문항을 모두 선택하면 사주 기질과 교차한 결과가 나타납니다.", summaryTitle: "나의 심리 유형", stressTitle: "스트레스 반응과 실전 팁", bigFiveTitle: "성격 5요인 추정 그래프", opennessNote: "새로운 시도와 아이디어에 열려 있는 정도", conscientiousnessNote: "계획성, 책임감, 끝까지 해내는 힘", extraversionNote: "사람과 외부 활동에서 에너지를 얻는 정도", agreeablenessNote: "타인에게 맞추고 공감·협력하는 정도", neuroticismNote: "걱정과 스트레스에 반응하는 민감도", estimateNote: "선택 답변과 오행 분포를 조합한 참고용 추정치입니다.", typeAlone: "고독한 실전형 탐구자", typePeople: "관계 중심 조율자", typeRecognition: "인정 속에서 성장하는 추진자", jLike: "계획 선호 (J 유사 경향)", pLike: "유연한 진행 선호 (P 유사 경향)", defenseWithdraw: "스트레스를 받으면 말을 줄이고 혼자 정리하려는 편이에요.", defenseAnalyze: "스트레스를 받으면 원인을 따져 보느라 생각이 길어질 수 있어요.", defenseBurst: "참고 넘기다 감정이 한꺼번에 올라올 수 있어요.", defenseWork: "일을 더 붙잡고 쉬는 일을 미루기 쉬워요.", tipWithdraw: "믿을 만한 사람에게 지금 필요한 것 한 가지를 말해 보세요.", tipAnalyze: "분석은 10분만 하고, 바로 할 작은 일 하나를 고르세요.", tipBurst: "답하기 전 5분 자리를 비우고, 하고 싶은 말을 한 문장으로 정리하세요.", tipWork: "작업을 하나 마치면 5분 쉬고, 오늘 마칠 시간을 정해 보세요.", openness: "개방성", conscientiousness: "성실성", extraversion: "외향성", agreeableness: "우호성", neuroticism: "신경성", clash: "충", punishment: "형(刑)", wonjin: "원진", noBranchSignal: "뚜렷한 충·형·원진 조합 없음", mbtiLike: "MBTI 유사 경향: {style}", disclaimer: "본 분석은 전통 명리학과 현대 심리학 이론(성격 5요인, MBTI, 방어기제 등)을 참고해 재구성한 자기이해·참고용 리포트." },
      career: { title: "강점·직업 리포트", description: "사주 기질을 일터에서 잘 쓰는 방법을 살펴보세요.", intro: "사주에서 살펴본 강점과 오행의 균형을 바탕으로, 잘 쓰는 사고 방식과 어울리는 직업, 흥미, 일하기 좋은 환경을 함께 정리합니다.", roleTitle: "나의 기본 포지션", strengthTitle: "잘 쓰는 실무 무기 · 강점 키워드", intelligenceTitle: "다중지능 · 잘 쓰는 사고 방식", interestTitle: "어울리는 역할", recommendedCareersTitle: "추천 직업", strongestTenGodTag: "강한 십신", environmentTitle: "나를 살리는 업무 환경 · 치트키", booster: { wood: "성장과 배움이 있는 환경 (부족한 나무 기운 채우기)", fire: "활기와 표현이 살아있는 환경 (부족한 불 기운 채우기)", earth: "안정감과 리듬이 있는 환경 (부족한 흙 기운 채우기)", metal: "기준과 정리가 분명한 환경 (부족한 쇠 기운 채우기)", water: "유연한 생각과 휴식이 있는 환경 (부족한 물 기운 채우기)" }, practiceLabel: "오늘의 실천 팁", practice: { wood: "식물·초록색·원목 소품 가까이 두기, 아침 계획·공부, 가벼운 산책", fire: "밝은 조명·햇볕, 따뜻한 색 소품, 아이디어 말로 표현하기", earth: "일정한 루틴 지키기, 정돈된 책상, 따뜻한 차·식사 챙기기", metal: "깔끔한 미니멀 정리, 우선순위 문서화, 흰색·메탈 소품", water: "조용한 몰입 시간, 충분한 수분 섭취, 네이비·블랙 계열 소품}" }, gyeokgukTag: "격국 참고", geonrokLabel: "건록격", yanginLabel: "양인격", tenGodTag: "십신 참고", yongshinTag: "보완 오행 참고", disclaimer: "본 분석은 전통 명리학과 현대 심리학 이론(강점, 다중지능, 직업, 흥미 등)을 참고해 재구성한 자기이해·참고용 리포트입니다.", done: "확인", tips: { wood: "배울 기회와 작은 실험이 있는 환경에서 계획을 한 단계씩 키워 보세요.", fire: "햇빛과 움직임, 빠른 피드백이 있는 환경에서 짧은 목표를 나눠 추진해 보세요.", earth: "정돈된 일정과 꾸준한 루틴을 만들고 할 일을 작은 단위로 마무리해 보세요.", metal: "기준과 우선순위가 분명한 환경을 만들고 집중을 깨는 일을 덜어 보세요.", water: "조용히 생각할 여백을 두고 정보를 정리한 뒤 한두 가지 우선순위에 집중해 보세요." }, profiles: { maker: { role: "메이커·제작자", strengths: "아이디어 구체화|표현과 설득|끝까지 완성", intelligences: "언어 지능|공간 지능", interests: "예술형|나만의 감각과 창의력을 발휘하는 일|현실형|직접 몸과 손을 써서 결과를 만드는 일", examples: "마케팅·광고, 영상·미디어, 영업·PR, 콘텐츠 기획·제작" }, operator: { role: "운영자", strengths: "자원 배분|실행 관리|기회 포착", intelligences: "논리·수학 지능|대인관계 지능", interests: "진취형|목표를 세우고 사람과 일을 이끄는 일|현실형|직접 몸과 손을 써서 결과를 만드는 일", examples: "사업 운영, 영업 기획, 프로젝트 관리, 고객·파트너 운영" }, manager: { role: "관리자", strengths: "기준 세우기|조율과 책임|일정한 실행", intelligences: "대인관계 지능|자기이해 지능", interests: "사회형|사람을 돕고 가르치며 소통하는 일|진취형|목표를 세우고 사람과 일을 이끄는 일", examples: "팀 리딩, 조직 운영, 인사·교육, 품질·프로세스 관리" }, analyst: { role: "분석가", strengths: "정보 정리|원인 분석|깊이 있는 학습", intelligences: "논리·수학 지능|언어 지능", interests: "탐구형|원인을 분석하고 깊이 탐구하는 일|관습형|기준과 절차에 따라 정확히 정리하는 일", examples: "리서치, 데이터 분석, 전략 지원, 문서·정책 검토" }, solo: { role: "독립 플레이어", strengths: "자기 주도|빠른 시도|차별화된 관점", intelligences: "자기이해 지능|공간 지능", interests: "현실형|직접 몸과 손을 써서 결과를 만드는 일|예술형|나만의 감각과 창의력을 발휘하는 일", examples: "프리랜스 전문직, 1인 사업, 현장 전문 역할, 독립 프로젝트" } } },
      today: {
        title: "오늘의 운세",
        description: "생년월일을 바탕으로 오늘의 흐름을 확인해 보세요.",
        resultTitle: "{name}님의 오늘의 운세",
        dayPillar: "일진 {pillar}",
        dayElements: "오늘의 오행 {stem}·{branch}",
        userElement: "일간 {stem}({element})",
        categoriesTitle: "분야별 오늘의 운세",
        luckyTitle: "오늘의 행운 포인트",
        adviceTitle: "오늘의 한마디",
        categoryMoney: "재물·금전운",
        categoryPeople: "대인·연애운",
        categoryWork: "직장·학업운",
        categoryHealth: "건강·컨디션",
        stars: "{score}점",
        luckyColor: "행운의 색",
        luckyObject: "행운의 소품",
        luckyNumber: "행운의 숫자",
        luckyTime: "추천 시간대",
        colors: { 목: "초록색", 화: "따뜻한 주황색", 토: "베이지색", 금: "흰색", 수: "짙은 남색" },
        objects: { 목: "작은 화분", 화: "손수건", 토: "메모장", 금: "금속 펜", 수: "텀블러" },
        hour0: "오전 7~9시",
        hour1: "오전 9~11시",
        hour2: "오전 11시~오후 1시",
        hour3: "오후 1~3시",
        hour4: "오후 3~5시",
        hour5: "오후 5~7시",
        hour6: "오후 7~9시",
        summary: {
          same: "익숙한 리듬을 살리면 성과가 나는 하루예요.",
          fromSupports: "도움을 주고받으며 기회를 넓히기 좋은 하루예요.",
          toSupports: "먼저 움직일수록 흐름이 살아나는 하루예요.",
          fromControls: "속도를 조절하고 우선순위를 정하면 편안한 하루예요.",
          toControls: "기준을 분명히 세우면 변화를 잘 활용할 수 있는 하루예요."
        },
        relations: { same: "오늘의 기운이 나의 일간과 같은 결을 이룹니다.", fromSupports: "오늘의 기운이 나의 일간을 북돋우는 흐름입니다.", toSupports: "나의 기운이 오늘의 흐름을 이끄는 날입니다.", fromControls: "외부 흐름이 강하게 느껴질 수 있어 속도 조절이 도움이 됩니다.", toControls: "내 기준을 세우면 주변의 변화를 잘 다룰 수 있습니다." },
        overview: "오늘의 일진은 {pillar}({stem}·{branch})이고, {relation} 오전에는 중요한 일을 정리하고 오후에는 주변과 조율하면 무리가 적겠습니다. {timeNote} 오늘의 흐름을 살펴본 참고 운세입니다.",
        timeKnown: "시주까지 반영한 여덟 글자 기준으로",
        timeUnknown: "태어난 시간을 모르는 경우라 여섯 글자 기준으로",
        moneyLow: "충동구매보다 필요한 지출을 먼저 가려내는 편이 좋습니다.",
        moneyHigh: "가격과 조건을 비교하면 알뜰한 선택을 하기 좋습니다.",
        moneyNormal: "작은 지출을 기록하면 예산을 지키기 수월합니다.",
        moneyFinish: "큰 결제나 약속은 한 번 더 확인해 보세요.",
        peopleSupport: "먼저 건넨 친절이 좋은 대화로 이어질 수 있습니다.",
        peopleCaution: "상대의 말에 바로 반응하기보다 의도를 확인하면 오해를 줄일 수 있습니다.",
        peopleOther: "가벼운 안부와 경청이 관계를 편안하게 만듭니다.",
        peopleFinish: "가까운 사람과는 원하는 바를 솔직하고 부드럽게 나눠 보세요.",
        workLow: "새 일을 늘리기보다 진행 중인 과제를 마무리하는 데 집중해 보세요.",
        workHigh: "아이디어를 제안하거나 새로운 방법을 시도하기 좋습니다.",
        workNormal: "우선순위를 한두 가지로 좁히면 집중력이 살아납니다.",
        workFinish: "제출·공유 전에는 세부 내용을 한 번 더 점검하면 좋습니다.",
        healthLow: "수분과 휴식 시간을 의식적으로 챙길수록 안정되기 쉽습니다.",
        healthKnown: "활동과 휴식의 간격을 적절히 두면 무리 없이 리듬을 이어갈 수 있습니다.",
        healthUnknown: "시간 정보 없이 본 흐름이니 몸의 신호를 살피며 일정을 여유 있게 잡아 보세요.",
        healthFinish: "가벼운 스트레칭이나 산책으로 긴장을 풀어 보세요.",
        advice: "오늘의 일진 {pillar}과 일간 {stem}의 관계를 참고해, 한 번에 여러 일을 벌이기보다 가장 중요한 한 가지를 먼저 끝내 보세요.",
        disclaimer: "점수와 해석은 만세력으로 계산한 오늘의 일진과 입력한 명식의 간단한 오행 관계를 바탕으로 구성한 참고용 콘텐츠입니다."
      },
      saju: {
        title: "전통 사주",
        description: "태어난 정보를 입력하고 나의 타고난 기운을 살펴보세요.",
        resultTitle: "{name}님의 사주 명식",
        robWealthHelper: "함께 나누는 재물 기운",
        yearPillar: "연주",
        monthPillar: "월주",
        dayPillar: "일주",
        hourPillar: "시주",
        dayMaster: "일간(일원)",
        elementsLabel: "오행 개수",
        converted: "음력 날짜를 양력 {date}로 변환했습니다.",
        elementDistribution: "오행 분포",
        core: "핵심 성향 · {pillar}",
        detailed: "분야별 상세 풀이",
        personality: "성격 및 대인관계",
        career: "직업 및 재물운",
        romance: "연애 및 궁합 성향",
        health: "건강 및 컨디션 관리",
        detailSignature: "가장 많은 십신 {tenGod}{tenGodObjectParticle} 기준으로 본 해석입니다.",
        detailDayPillar: "일주 {day} 기준",
        detailFirstImpression: "첫인상",
        detailStrength: "관계에서 빛나는 점",
        detailFriction: "틀어지기 쉬운 지점",
        detailFields: "맞는 분야",
        detailMoney: "돈이 붙는 방식",
        detailCaution: "재물 누수 주의",
        detailPartner: "끌리는 상대",
        detailPace: "연애 스타일",
        detailTurningPoint: "갈등을 줄이는 포인트",
        detailPattern: "컨디션 경향",
        detailRecovery: "회복 포인트",
        details: {
          personality: { headline: { wood: "부드러워 보여도 속으로는 자기 기준이 분명한 성장형", fire: "표현은 시원하고 반응은 빠른 분위기 주도형", earth: "믿음을 먼저 쌓고 쉽게 흔들리지 않는 중심형", metal: "첫인상부터 선이 분명하고 속으로는 완성도를 따지는 기준형", water: "조용히 살피다가 핵심을 짚는 관찰·판단형" }, firstImpression: { wood: "말을 부드럽게 건네고 가능성을 찾는 사람으로 보입니다.", fire: "솔직하고 활기차며 모임의 분위기를 살리는 사람으로 보입니다.", earth: "차분하고 믿음직해 중요한 일을 맡겨도 되는 사람으로 비칩니다.", metal: "단정하고 야무지며 허술한 부분을 잘 찾아내는 인상을 줍니다.", water: "말수가 적어도 눈치가 빠르고 흐름을 잘 읽는 사람으로 느껴집니다." }, strength: { wood: "사람을 키우고 연결할 때 힘이 납니다. 월주 {month}의 월간 십신 {tenGod}{tenGodSubjectParticle} 일과 관계에서 쓰는 방식을 더 구체화합니다.", fire: "생각을 말과 결과물로 꺼내야 존재감이 살아납니다. 월주 {month}의 월간 십신 {tenGod}{tenGodSubjectParticle} 일의 표현 방식을 보여줍니다.", earth: "흩어진 일을 정리하고 약속을 지킬 때 신뢰가 쌓입니다. 월주 {month}의 월간 십신 {tenGod}{tenGodSubjectParticle} 사회적 역할의 결을 더합니다.", metal: "기준을 세우고 품질을 끌어올릴 때 실력이 선명합니다. 월주 {month}의 월간 십신 {tenGod}{tenGodSubjectParticle} 일의 추진 방식을 보여줍니다.", water: "정보와 사람 사이의 연결고리를 찾아낼 때 빛납니다. 월주 {month}의 월간 십신 {tenGod}{tenGodSubjectParticle} 사회적 대응 방식을 더합니다." }, friction: { wood: "맞는 방향을 확신하면 상대의 속도까지 앞서갈 수 있습니다. 결론을 밀기 전 상대가 감당할 속도를 확인하면 관계가 오래 갑니다.", fire: "답답함을 참다가 한 번에 쏟아내거나 말이 너무 직선적으로 들릴 수 있습니다. 감정이 뜨거울 때는 쟁점을 하나씩 나누는 편이 효과적입니다.", earth: "참고 맞추다가 서운함이 쌓인 뒤 마음을 닫기 쉽습니다. 작은 불편을 초기에 말해야 묵직한 신뢰가 깨지지 않습니다.", metal: "정확한 지적이 평가나 냉정함처럼 들릴 수 있습니다. 먼저 의도를 인정하고 개선점을 말하면 장점이 살아납니다.", water: "상대의 속뜻을 오래 추측하다 표현 시점을 놓칠 수 있습니다. 추측 대신 짧은 질문으로 확인하는 것이 가장 빠른 해법입니다." } },
          career: { headline: { wood: "사람과 아이디어를 키워 수익으로 잇는 확장형 재물운", fire: "표현력과 속도를 성과로 바꾸는 프로젝트형 재물운", earth: "기반을 다져 묵직하게 현금을 쥐는 실속형 재물운", metal: "전문성과 정확도를 단가로 바꾸는 기술·전문직형 재물운", water: "정보와 흐름을 읽어 기회를 연결하는 기획·거래형 재물운" }, fields: { wood: "교육·인재개발, 브랜드·상품기획, 출판·콘텐츠, 친환경·조경 산업군이 잘 맞습니다.", fire: "마케팅·광고, 영상·미디어, 영업·PR, 행사·엔터테인먼트처럼 결과가 빠르게 보이는 분야에 강점이 있습니다.", earth: "회계·운영관리, 부동산·건설, 물류·구매, 공공·복지처럼 기반과 자원을 관리하는 분야가 어울립니다.", metal: "엔지니어링·IT, 데이터·품질관리, 금융·회계, 법무·정밀제조처럼 전문성과 기준이 보상으로 이어지는 일이 맞습니다.", water: "리서치·전략, 무역·유통, 상담·심리, 여행·물류처럼 정보와 사람·자원을 연결하는 분야를 살펴볼 만합니다." }, money: { wood: "장기 고객·교육·브랜드를 키우는 안정적 확장형입니다. 월주 {month}와 월간 십신 {tenGod}이 보여주는 사회적 역할을 수익으로 묶을 때 힘이 실립니다.", fire: "성과급·프로젝트·영업처럼 결과가 보상에 연결되는 방식이 맞습니다. 한 번의 큰 승부보다 반복 가능한 성과 구조가 유리합니다.", earth: "고정 수입과 꾸준한 축적에 강한 안정형입니다. 자산·운영을 오래 관리할수록 실속이 붙고 현금 흐름이 단단해집니다.", metal: "자격·기술·분석력을 바탕으로 단가를 높이는 전문직형입니다. 실력을 증명할 포트폴리오와 책임 범위가 수입을 좌우합니다.", water: "정보 격차와 네트워크를 활용하는 사업·기획형 성향이 있습니다. 거래처와 유통 경로가 넓어질수록 기회가 늘지만 변동성도 커집니다." }, caution: { wood: "친분만 믿은 동업과 계획 없는 인력·사업 확장은 경계하세요. 역할·지분·정산 기준을 먼저 확정해야 합니다.", fire: "흥분한 상태의 충동투자와 매출을 확인하기 전 고정비 확대가 누수 포인트입니다. 보증과 단기 레버리지도 피하는 편이 안전합니다.", earth: "안전하다는 말만 믿고 한 자산에 과도하게 묶거나 가족·지인 보증을 서는 일을 조심하세요. 유동성을 남겨 두는 것이 실속을 지킵니다.", metal: "잘 아는 분야라는 이유로 확신이 과해져 몰빵 투자할 수 있습니다. 계약·세금·책임 조항을 확인하고 보증은 선을 그으세요.", water: "정보가 빠른 만큼 검증 전 투자와 동업 제안에 끌릴 수 있습니다. 출처가 불분명한 고수익 약속, 연대보증, 과도한 레버리지는 거르세요." } },
          romance: { headline: { wood: "함께 성장하되 서로의 속도를 존중하는 연애가 맞습니다.", fire: "호감이 생기면 표현부터 나오는 솔직·직진형입니다.", earth: "말보다 꾸준한 행동으로 신뢰를 확인하는 안정형입니다.", metal: "존중과 약속이 분명한 관계에서 마음을 엽니다.", water: "대화의 깊이와 정서적 안전을 확인한 뒤 가까워집니다." }, partner: { wood: "자기 삶의 방향이 있고 서로의 도전을 응원하는 사람에게 끌립니다.", fire: "반응이 분명하고 같이 움직이며 즐길 줄 아는 사람과 잘 맞습니다.", earth: "약속을 지키고 생활 감각이 안정된 사람에게 마음이 갑니다.", metal: "자기 기준과 책임감이 있으며 말과 행동이 일치하는 상대를 선호합니다.", water: "대화를 깊게 나누면서도 혼자만의 시간을 존중하는 상대가 편합니다." }, pace: { wood: "초반에는 호기심으로 빨리 가까워져도 오래 가려면 각자의 성장 시간을 보장해야 합니다.", fire: "마음이 움직이면 속도가 빠릅니다. 표현은 장점이지만 상대의 반응을 기다리는 여유가 관계를 지켜줍니다.", earth: "천천히 확인하고 일상을 나누며 깊어집니다. 확신이 생긴 뒤에는 쉽게 놓지 않는 편입니다.", metal: "상대를 꼼꼼히 살피고 신뢰가 확인되어야 깊어집니다. 완벽한 조건만 기다리면 좋은 인연을 늦출 수 있습니다.", water: "대화와 정서 교류가 쌓여야 마음을 엽니다. 혼자 해석만 하기보다 원하는 관계를 말로 밝혀야 합니다." }, turningPoint: { wood: "한쪽이 성장 방향을 정해 끌고 가지 말고, 중요한 선택은 두 사람이 합의한 속도로 진행하세요.", fire: "답장을 재촉하거나 말다툼에서 결론을 빨리 내리지 마세요. 잠깐 식힌 뒤 사실과 감정을 나눠 말하는 것이 결정적입니다.", earth: "참고만 있으면 상대는 문제를 모릅니다. 서운함이 작을 때 구체적으로 말하고 행동으로 확인받으세요.", metal: "잘잘못을 가리는 대화보다 무엇을 바꾸면 되는지 합의하세요. 기준을 사람 평가로 만들지 않는 게 핵심입니다.", water: "상대가 알아주길 기다리지 말고 질문과 요청을 분명히 하세요. 불안을 추측으로 키우지 않는 것이 중요합니다." } },
          health: { headline: { wood: "목 기운이 적다면 긴장과 정체가 쌓이지 않게 리듬을 깨우는 관리가 우선입니다.", fire: "화 기운이 적다면 활력과 체온감이 처지지 않도록 낮 시간의 움직임을 살펴보세요.", earth: "토 기운이 적다면 일정이 흔들릴 때 식사·소화와 체력 리듬이 함께 흐트러지기 쉽습니다.", metal: "금 기운이 적다면 건조한 환경과 얕은 호흡, 긴장성 피로를 세심히 살펴보세요.", water: "수 기운이 적다면 회복 여유가 부족해 피로와 수면 리듬이 먼저 흔들릴 수 있습니다." }, pattern: { wood: "전통 오행 해석상 목은 긴장 완화와 유연한 움직임에 연결해 봅니다. 오래 앉아 몸이 뻣뻣해지거나 급하게 몰아붙이는 패턴을 살피세요.", fire: "화가 약한 쪽으로 읽히면 의욕이 떨어지거나 몸이 차고 처지는 느낌을 호소할 수 있습니다. 반대로 화가 두드러지면 열감·초조·긴장으로 쉬기 어려운 패턴을 살펴볼 수 있습니다.", earth: "토는 식사와 소화, 일상의 중심 리듬에 비유합니다. 끼니가 밀리거나 과로 뒤 기력이 급히 떨어지는지 관찰하세요.", metal: "금은 호흡과 피부·건조함, 긴장된 경계와 연결해 참고합니다. 건조한 공간이나 긴장으로 호흡이 얕아지는 때를 살펴보세요.", water: "수는 휴식·수면·저장된 에너지의 비유로 봅니다. 잠이 얕거나 쉬어도 피로가 남는 날이 이어지는지 확인하세요." }, recovery: { wood: "한 자세를 오래 유지하지 말고 짧은 가동성 운동과 편한 산책을 나눠 하세요. 통증이 있으면 무리한 스트레칭보다 전문가 안내를 우선하세요.", fire: "낮에 가볍게 걷고 취침 전 자극을 낮춰 회복 시간을 확보하세요. 열감이나 두근거림이 지속되면 진료를 받아 확인하세요.", earth: "식사 간격을 일정하게 하고 과로 뒤에는 일정을 비우세요. 소화 불편이 반복되면 식단을 과도하게 제한하지 말고 상담을 받으세요.", metal: "실내 습도와 환기를 챙기고 화면·업무 사이 호흡을 천천히 고르세요. 호흡기나 피부 증상이 계속되면 진료를 받아 확인하세요.", water: "수면 시간을 일정하게 두고 늦은 시간의 과한 자극을 줄이세요. 물은 무리하게 많이 마시기보다 갈증에 맞춰 나눠 마시고, 피로가 지속되면 확인을 받으세요." } }
        },
        distribution: "{elements} 기운이 {count}개로 가장 두드러집니다. {lowElements} 기운의 분포도 함께 살펴보고 생활 속 균형을 챙겨 보세요.",
        barCount: "{count}개 · {percent}%",
        coreText: "일간 {stem}은 {element} 기운과 연결됩니다. 일주 {day}와 함께 살펴보며 타고난 성향과 균형을 돌아보는 전통 해석입니다.",
        currentYear: "{year}년 현재 흐름과 조언 · {pillar}",
        currentAdvice: "올해의 간지 {pillar}와 일간 {stem}({element})의 관계를 참고해 우선순위와 일정을 차분히 살펴보세요. 작은 행동을 꾸준히 이어가는 편이 도움이 됩니다.",
        tenGodsTitle: "기둥별 십신",
        strengthTitle: "십신으로 보는 강점",
        mainWeapon: "첫 번째 무기",
        secondWeapon: "두 번째 무기",
        tenGodStrengths: { "비견": "독립심과 자기 기준을 바탕으로 꾸준히 협력하는 힘입니다.", "겁재": "기회를 빠르게 포착하고 사람들과 함께 실행하는 추진력입니다.", "식신": "기술과 아이디어를 차분히 키워 결과물로 나누는 힘입니다.", "상관": "익숙한 틀을 새롭게 보고 생각을 분명하게 표현하는 힘입니다.", "편재": "사람과 자원을 연결해 현실적인 기회를 발견하는 감각입니다.", "정재": "계획과 책임감을 바탕으로 안정적인 결과를 쌓는 힘입니다.", "편관": "압박 속에서도 용기 있게 판단하고 움직이는 추진력입니다.", "정관": "분명한 기준과 신뢰를 바탕으로 질서 있게 일을 이루는 힘입니다.", "편인": "깊이 탐구하고 남들이 놓친 흐름을 알아차리는 통찰력입니다.", "정인": "배움을 차곡차곡 쌓고 지식과 도움을 나누는 힘입니다." },
        secondaryFallback: "명식에서 한 가지 십신이 두드러집니다. 이 강점을 꾸준히 살펴보세요.",
        tenGods: { "비견": "비견", "겁재": "겁재", "식신": "식신", "상관": "상관", "편재": "편재", "정재": "정재", "편관": "편관", "정관": "정관", "편인": "편인", "정인": "정인", "일간": "일간" },
        pillarYear: "연주",
        pillarMonth: "월주",
        pillarDay: "일주",
        pillarHour: "시주",
        stemLabel: "천간",
        branchLabel: "지지",
        daeunTitle: "대운 흐름",
        daeunCount: "대운수 {age}세",
        forward: "순행",
        reverse: "역행",
        currentLuck: "현재 대운",
        ageRange: "{start}–{end}세",
        luckNoGender: "성별을 입력하면 대운 흐름을 계산할 수 있습니다.",
        yearlyTitle: "세운 흐름 · 향후 5년",
        yearlyLine: "{year}년 · {pillar} · {tenGod}",
        samjaeTitle: "올해 삼재 확인",
        samjaeYears: "삼재 연도: {years}",
        samjaeEntering: "들삼재 · 1년차",
        samjaePressing: "눌삼재 · 2년차",
        samjaeExiting: "날삼재 · 3년차",
        samjaeNone: "올해는 삼재에 해당하지 않습니다.",
        starsTitle: "핵심 신살과 귀인",
        starNobleman: "천을귀인",
        starPeach: "도화살",
        starTravel: "역마살",
        starCanopy: "화개살",
        starExplainNobleman: "도움을 주는 인연과 기회를 상징합니다.",
        starExplainPeach: "매력과 사교성을 살피는 전통 표지입니다.",
        starExplainTravel: "이동과 변화의 흐름을 살피는 표지입니다.",
        starExplainCanopy: "배움과 사색, 예술적 관심을 상징합니다.",
        starYes: "명식에서 확인 · {branches}",
        starNo: "명식에서 확인되지 않음",
        gyeokgukTitle: "월지 기준 격국",
        geonrokLabel: "건록격",
        yanginLabel: "양인격",
        gyeokgukTenGod: "월지 지장간 십신 · {tenGod}",
        favorableTitle: "보완하면 좋은 기운",
        favorableElement: "가장 부족한 기운 · {element}",
        favorableNote: "오행 분포에서 가장 적게 나타나 생활 속에서 보완해 볼 만한 기운입니다.",
        favorableColor: "추천 색상",
        favorableDirection: "추천 방향",
        favorableNumbers: "참고 숫자",
        favorableTip: "실천 팁",
        favorableValues: { wood: "초록색", fire: "빨강·주황", earth: "노랑·베이지", metal: "흰색·회색", water: "검정·남색" },
        directions: { wood: "동쪽", fire: "남쪽", earth: "중앙·남서쪽", metal: "서쪽", water: "북쪽" },
        numbers: { wood: "3·8", fire: "2·7", earth: "5·10", metal: "4·9", water: "1·6" },
        tips: { wood: "새로운 배움을 짧게 시작하고 계획을 한 단계씩 키워 보세요.", fire: "햇빛과 가벼운 움직임을 더하고 따뜻한 대화를 나눠 보세요.", earth: "생활 공간과 일정을 정돈하고 꾸준한 루틴을 만들어 보세요.", metal: "물건과 할 일을 정리해 우선순위를 간결하게 세워 보세요.", water: "잠깐 멈춰 생각을 기록하고 휴식과 수분을 챙겨 보세요." },
        watchTitle: "주의 신호",
        watchTag: "충·형·원진",
        watchChung: "충 (沖)",
        watchHyeong: "형 (刑)",
        watchWonjin: "원진 (怨嗔)",
        watchInteractionLine: "{firstSource} {first}{firstParticle} {secondSource} {second}{secondParticle} 만나 {signal} 작용을 만들 수 있습니다.",
        watchNoInteraction: "원국, 대운, 올해 세운 사이에서 뚜렷한 해당 작용이 확인되지 않았습니다.",
        watchSourceNatal: "원국의",
        watchSourceDaeun: "현재 대운의",
        watchSourceAnnual: "올해 세운",
        currentAge: "현재 나이 {age}세",
        yearFlow: { "비견": "주도성과 협업의 균형을 살펴볼 해입니다.", "겁재": "경쟁과 지출을 차분히 조율해 보세요.", "식신": "꾸준한 표현과 실천이 결실로 이어질 수 있습니다.", "상관": "새로운 아이디어를 신중하게 다듬어 보세요.", "편재": "기회와 자원은 조건을 확인하며 활용하세요.", "정재": "계획을 세우고 안정적으로 실속을 쌓아 보세요.", "편관": "책임이 커질수록 속도와 휴식을 조절하세요.", "정관": "정해진 절차와 약속을 차근히 지켜 보세요.", "편인": "배움과 재정비에 시간을 들여 보세요.", "정인": "도움과 지식을 받아 실행으로 연결해 보세요." },
        note: "절기 경계는 절입 시각 기준, 일주는 자정 경계 기준입니다. 오행은 입력된 명식의 천간·지지 본기 기준으로 단순 집계합니다. 전통 해석은 참고용이며 건강 진단이나 미래를 확정하는 예측이 아닙니다."
      }
    },
    explore: {
      weekly: { title: "주간 로또운", description: "이번 주의 숫자와 행운 테마를 가볍게 살펴보세요.", scoreHigh: "이번 주 흐름을 가볍게 확인해 보기 좋은 때예요.", scoreMid: "기대는 가볍게 두고 주간 테마를 즐겨 보세요.", scoreLow: "예측이 아닌 작은 재미로 참고해 주세요.", numbers: "추천 숫자", bonus: "보너스", refresh: "번호 다시 뽑기", copy: "번호 복사하기", keywords: "행운 키워드", points: "이번 주 행운 포인트", weekday: "행운의 요일", time: "여유가 있는 시간", color: "행운의 색상", direction: "행운의 방향", keyword1: "새로운 시도", keyword2: "천천히 성장", keyword3: "가벼운 계획", weekdayMonday: "월요일", weekdayTuesday: "화요일", weekdayWednesday: "수요일", weekdayThursday: "목요일", weekdayFriday: "금요일", weekdaySaturday: "토요일", weekdaySunday: "일요일", directionEast: "동쪽", directionSouth: "남쪽", directionCenter: "중앙 (남서쪽)", directionWest: "서쪽", directionNorth: "북쪽", tipWood: "무리하지 않는 범위에서 새로운 경험을 즐겨 보세요.", tipFire: "감당할 수 있는 금액 안에서 가볍게 즐겨 보세요.", tipEarth: "정해 둔 예산 안에서 즐겨 보세요.", tipMetal: "번호를 고른 뒤에는 처음 정한 기준을 지켜 보세요.", tipWater: "결과에 기대기보다 한 주의 작은 즐거움으로 남겨 두세요.", interpretation: "숫자는 이번 주를 재미로 살펴보기 위한 조합입니다. 복권 결과는 무작위이며 어떤 번호도 결과를 예측하거나 보장하지 않습니다.", tip: "무리하지 않는 범위에서 가볍게 즐겨 보세요.", copied: "숫자를 복사했어요", copyFailed: "복사할 수 없어요. 숫자를 직접 적어 주세요.", week: "{start} – {end} 주간", hasChart: "입력한 명식을 개인 참고 정보로 반영했습니다.", noChart: "균형 잡힌 일반 기준으로 표시합니다." },
      dream: { title: "꿈풀이", description: "꿈에서 기억나는 상징을 입력해 의미를 살펴보세요.", inputLabel: "꿈에서 기억나는 단어나 상징", placeholder: "예: 물, 꽃, 길", search: "꿈풀이 보기", resultTitle: "{word} 꿈의 참고 풀이", positive: "긍정 테마", neutral: "마음 돌아보기", caution: "조심스럽게 살필 때", score: "마음 돌아보기 지수", tag1: "꿈의 상징", tag2: "마음 돌아보기", tag3: "일상", keywords: "꿈의 테마", categoryTitle: "생활 영역별 흐름", money: "재물과 기회", work: "일과 학업", wellbeing: "마음과 건강", relationships: "대인관계", moneyText: "새로운 가능성을 살펴보되, 약속이나 선택의 조건을 확인해 보세요.", workText: "우선순위를 정하고 한 가지씩 차분히 마무리해 보세요.", wellbeingText: "휴식 시간을 챙기고 최근 마음 상태를 돌아보세요.", relationshipsText: "열린 질문으로 마음을 확인하고 생각을 부드럽게 나눠 보세요.", scenarios: "장면을 돌아보는 방법", scene1: "기억에 남은 장면", scene2: "꿈속에서 느낀 감정", scene3: "주변 사람과 상황", scene4: "오늘의 작은 실천", sceneText1: "그 장면이 요즘 생활의 어떤 일과 닿아 있는지 떠올려 보세요. 꿈은 최근 감정이나 경험을 비출 수 있습니다.", sceneText2: "편안함, 호기심, 불안 중 어떤 감정이었는지 돌아보고 현재 상황과 연결해 보세요.", sceneText3: "꿈속의 사람이나 장소가 요즘 생각하는 관계 또는 상황과 닮았는지 살펴보세요.", sceneText4: "꿈을 정해진 예언으로 보기보다 마음을 돌아보는 계기로 삼고, 필요하다면 작은 실천을 해 보세요.", chartTitle: "사주와 오행 참고", chartText: "저장된 명식을 전통적인 성찰의 참고 정보로 반영했습니다. 미래를 확정하는 예측은 아닙니다.", noChart: "등록된 생년월일이 없어 일반적인 상징 풀이로 안내합니다.", actionTitle: "오늘의 행동 제안", action: "꿈에 남은 감정을 한 단어로 적고 오늘 마음을 편안하게 할 일을 생각해 보세요.", related: "연관 테마", related1: "마음 돌아보기", related2: "변화", related3: "관계", related4: "일상", related5: "감정", disclaimer: "꿈의 상징은 전통적인 성찰과 재미를 위한 참고 풀이입니다.", done: "확인", symbols: { water: "물", flower: "꽃", pig: "돼지", snake: "뱀", fire: "불", home: "집", road: "길", custom: "꿈의 상징" } },
      tojeong: { title: "2027년 토정비결", description: "한 해의 흐름을 전통 상징으로 살펴봅니다.", headline: "{year}년 토정비결 · 丁未年 (정미년, 붉은 양의 해)", birth: "출생 프로필 · {name} · {date} · 연주 {yearPillar} · 월주 {monthPillar} · 일주 {dayPillar} · 시주 {hourPillar} · {time}", noBirth: "출생 프로필 · {name} · 명식 정보 없이 {year}년의 일반 흐름으로 풀이합니다.", timeUnknown: "태어난 시간 정보 없음", overallTitle: "올해의 흐름 한눈에", gua: "{number} · {name}", guaUnavailable: "괘 정보를 계산할 수 없습니다", high: "차분한 준비가 기회를 안정적으로 키우는 한 해예요.", mid: "익숙한 기반을 다지며 작은 변화를 시도하기 좋은 흐름이에요.", low: "생활의 균형과 꾸준한 점검이 도움이 되는 한 해예요.", yearSummary: "2027년 丁未년의 온화하고 조화로운 기운을 참고해 안정된 기반과 꾸준한 결실을 살펴보세요. 중요한 선택은 여유를 두고 조건을 확인하며, 이 풀이는 미래를 확정하는 예측이 아닌 참고용입니다.", personalSummary: "2027년 丁未년의 온화한 흐름과 입력한 명식의 {element} 기운을 전통적인 개인 참고 정보로 반영했습니다. 계획은 현실적인 단계로 나누고 중요한 선택은 충분히 확인해 보세요.", areas: "분야별 운세", monthly: "월별 흐름", month: "{number}월", monthKeywords: ["계획", "관계", "집중", "정리", "기회", "균형", "협력", "점검", "전환", "수확", "휴식", "마무리"], monthAdvice: ["작고 분명한 목표를 세워 시작해 보세요.", "먼저 안부를 전하면 협력이 쉬워질 수 있어요.", "중요한 일의 순서를 정해 진행해 보세요.", "미뤄 둔 일을 하나씩 마무리해 보세요.", "새로운 제안은 조건을 확인한 뒤 움직이세요.", "일정에 여유를 두고 컨디션을 살펴보세요.", "역할과 기대를 미리 나누면 도움이 됩니다.", "계약과 지출 내역을 꼼꼼히 살펴보세요.", "익숙한 방식에 작은 변화를 더해 보세요.", "꾸준히 쌓아 온 노력의 결과를 확인해 보세요.", "속도를 낮추고 회복 시간을 마련해 보세요.", "올해를 돌아보고 다음 계획을 세워 보세요."], guidance: "도움이 되는 태도", guide1: "큰 목표를 실천 가능한 단계로 나누어 꾸준히 이어가 보세요.", guide2: "기회가 오면 주변과 상의하고 확인할 수 있는 조건부터 살펴보세요.", cautions: "주의해서 살필 점", caution1: "급한 결정이나 감정적인 지출은 시간을 두고 다시 확인해 보세요.", caution2: "바쁜 시기에는 역할과 일정을 미리 나누고 조정해 보세요.", disclaimer: "토정비결은 전통 상징을 바탕으로 한 재미와 참고용 콘텐츠입니다.", done: "확인", theme1: "계획", theme2: "꾸준한 성장", theme3: "신중한 선택", monthKeyword1: "계획", monthKeyword2: "관계", monthKeyword3: "집중", monthKeyword4: "정리", monthKeyword5: "기회", monthKeyword6: "균형", monthKeyword7: "협력", monthKeyword8: "점검", monthKeyword9: "전환", monthKeyword10: "수확", monthKeyword11: "휴식", monthKeyword12: "마무리", monthAdvice1: "작고 분명한 목표를 세워 시작해 보세요.", monthAdvice2: "먼저 안부를 전하면 협력이 쉬워질 수 있어요.", monthAdvice3: "중요한 일의 순서를 정해 진행해 보세요.", monthAdvice4: "미뤄 둔 일을 하나씩 마무리해 보세요.", monthAdvice5: "새로운 제안은 조건을 확인한 뒤 움직이세요.", monthAdvice6: "일정에 여유를 두고 컨디션을 살펴보세요.", monthAdvice7: "역할과 기대를 미리 나누면 도움이 됩니다.", monthAdvice8: "계약과 지출 내역을 꼼꼼히 살펴보세요.", monthAdvice9: "익숙한 방식에 작은 변화를 더해 보세요.", monthAdvice10: "꾸준히 쌓아 온 노력의 결과를 확인해 보세요.", monthAdvice11: "속도를 낮추고 회복 시간을 마련해 보세요.", monthAdvice12: "올해를 돌아보고 다음 계획을 세워 보세요.", category0Title: "재물·금전", category0Text: "수입과 지출을 기록하고 새로운 제안의 조건과 위험을 확인해 보세요.", category1Title: "직업·사업", category1Text: "경험을 바탕으로 계획을 작은 단계로 나누고 역할을 분명히 해 보세요.", category2Title: "대인·가정", category2Text: "기대하는 바를 구체적으로 나누면 오해를 줄이는 데 도움이 됩니다.", category3Title: "건강·컨디션", category3Text: "휴식과 수면을 먼저 챙기고 꾸준히 이어갈 생활 리듬을 만들어 보세요.", categories: [{ title: "재물·금전", text: "수입과 지출을 기록하고 새로운 제안의 조건과 위험을 확인해 보세요." }, { title: "직업·사업", text: "쌓아 온 경험을 바탕으로 계획을 작은 단계로 나누고 역할을 분명히 해 보세요." }, { title: "대인·가정", text: "기대하는 바를 구체적으로 나누면 오해를 줄이는 데 도움이 됩니다." }, { title: "건강·컨디션", text: "휴식과 수면을 먼저 챙기고 꾸준히 이어갈 생활 리듬을 만들어 보세요." }] },
      newYear: { title: "신년운세", description: "새해 흐름을 살펴보고 한 해의 계획을 돌아보세요.", headline: "{year}년 신년운세 · {pillar}", birth: "출생 프로필 · {name} · {date} · 연주 {yearPillar} · 월주 {monthPillar} · 일주 {dayPillar} · 시주 {hourPillar} · {time}", noBirth: "출생 프로필 · {name} · 명식 정보 없이 새해의 일반 흐름으로 풀이합니다.", overview: "새해 흐름 한눈에", high: "꾸준히 쌓아 온 노력이 새로운 기회로 이어질 수 있는 한 해예요.", mid: "실속 있는 변화를 시도하며 꾸준히 나아가기 좋은 흐름이에요.", low: "기반을 살피고 속도를 조절하면 안정감을 높일 수 있어요.", personal: "입력한 명식의 {element} 기운을 전통적인 개인 참고 정보로 반영했습니다.", general: "전통적인 연운의 상징을 바탕으로 한 일반 흐름입니다.", total: "{year}년 총운", areas: "새해 4대 분야", quarters: "분기별 흐름", q1: "기반 다지기", q2: "관계와 확장", q3: "결실과 정리", q4: "회복과 재정비", spring: "봄", summer: "여름", autumn: "가을", winter: "겨울", advice1: "올해의 우선순위를 정하고 작은 준비부터 시작해 보세요.", advice2: "협업 기회는 역할과 기대를 나눈 뒤 차분히 넓혀 보세요.", advice3: "진행한 일을 점검하고 성과와 보완점을 기록해 보세요.", advice4: "속도를 조절하고 다음 해에 이어갈 계획을 골라 보세요.", points: "새해 행운 포인트", color: "행운의 색상", direction: "행운의 방향", season: "행운의 계절", habit: "추천 습관", tag1: "안정과 기반", tag2: "새해의 흐름", tag3: "꾸준한 걸음", theme1: "계획", theme2: "관계", theme3: "차분한 선택", resolution: "새해 다짐 한마디", resolutionText: "실천할 수 있는 목표 하나를 정하고 매달 작은 진전을 확인해 보세요.", disclaimer: "전통 상징을 바탕으로 한 재미와 참고용 운세입니다.", done: "확인", category0Title: "재물·자산", category0Text: "큰 금전 선택은 지출을 살피고 조건을 비교해 결정해 보세요.", category1Title: "커리어·일", category1Text: "경험을 바탕으로 계획을 세우고 협업의 역할을 분명히 해 보세요.", category2Title: "인간관계·연애", category2Text: "따뜻한 대화를 나누고 서로의 기대를 구체적으로 표현해 보세요.", category3Title: "건강·컨디션", category3Text: "휴식과 수면을 꾸준히 챙기고 무리하지 않는 활동을 이어가 보세요.", quarter1: "기반 다지기", quarter2: "관계와 확장", quarter3: "결실과 정리", quarter4: "회복과 재정비", season1: "봄", season2: "여름", season3: "가을", season4: "겨울", quarterAdvice1: "올해의 우선순위를 정하고 작은 준비부터 시작해 보세요.", quarterAdvice2: "협업 기회는 역할과 기대를 나눈 뒤 차분히 넓혀 보세요.", quarterAdvice3: "진행한 일을 점검하고 성과와 보완점을 기록해 보세요.", quarterAdvice4: "속도를 조절하고 다음 해에 이어갈 계획을 골라 보세요.", categories: [{ title: "재물·자산", text: "큰 금전 선택은 지출을 살피고 조건을 비교해 결정해 보세요." }, { title: "커리어·일", text: "경험을 바탕으로 계획을 세우고 협업의 역할을 분명히 해 보세요." }, { title: "인간관계·연애", text: "따뜻한 대화를 나누고 서로의 기대를 구체적으로 표현해 보세요." }, { title: "건강·컨디션", text: "휴식과 수면을 꾸준히 챙기고 무리하지 않는 활동을 이어가 보세요." }], colors: { 목: "초록색 계열", 화: "따뜻한 주황색 계열", 토: "베이지·황토색 계열", 금: "흰색·회색 계열", 수: "짙은 남색 계열" }, directions: { 목: "동쪽", 화: "남쪽", 토: "중앙 (남서쪽)", 금: "서쪽", 수: "북쪽" }, seasonsByElement: { 목: "봄", 화: "여름", 토: "환절기", 금: "가을", 수: "겨울" }, habits: { 목: "매주 할 일을 세 가지로 정리하기", 화: "하루 중 잠깐 휴대전화를 내려두고 쉬기", 토: "주간 지출과 일정을 한 번씩 점검하기", 금: "하루 업무를 마치며 다음 날 우선순위 적기", 수: "일정 사이에 짧은 휴식과 물 마시는 시간 두기" } },
      bio: { title: "오늘의 바이오리듬", description: "신체·감성·지성 리듬을 가볍게 살펴보세요.", today: "오늘의 바이오리듬", noBirth: "생년월일 정보 없음 · 기본 기준으로 표시", score: "오늘의 균형", summaryHigh: "리듬이 고르게 흐르니 무리 없는 속도를 유지해 보세요.", summaryMid: "활력과 휴식을 적절히 나누면 편안한 하루를 보내기 좋아요.", summaryLow: "에너지를 아끼고 중요한 일은 여유를 두고 살펴보세요.", birthLine: "{date} · {time}", daysLine: "태어난 날과 오늘 사이 {days}일 기준으로 산출했습니다.", noBirthLine: "생년월일을 등록하면 개인 리듬을 확인할 수 있어요.", chartTitle: "3대 리듬 · 전후 7일", before: "7일 전", todayLabel: "오늘", after: "7일 후", areas: "영역별 오늘의 리듬", points: "오늘의 컨디션 포인트", physical: "신체 리듬", emotional: "감성 리듬", intellectual: "지성 리듬", statusHigh: "고점", statusRising: "상승기", statusTransition: "전환기", statusRest: "휴식기", statusLow: "낮은 흐름", advicePhysical: "몸의 상태에 맞춰 가볍게 움직이고 쉴 시간을 함께 확보해 보세요.", adviceEmotional: "편안한 대화나 좋아하는 활동으로 마음을 돌봐 주세요.", adviceIntellectual: "집중이 필요한 일은 작은 단계로 나누고 세부를 확인하세요.", bestPhysical: "가벼운 산책이나 스트레칭", bestEmotional: "편안한 대화나 취미 시간", bestIntellectual: "읽기나 정리처럼 집중이 필요한 일", restTime: "회복에 좋은 시간대", avoidBusy: "과한 일정이나 늦은 시간의 활동", avoidSeveral: "여러 일을 한꺼번에 처리하기", tip: "몸의 신호를 살피며 할 일과 쉴 시간을 함께 계획해 보세요.", disclaimer: "바이오리듬은 자기 점검과 재미를 위한 참고 콘텐츠이며 의학적 조언이 아닙니다.", done: "확인" },
      zodiac: { title: "오늘의 띠별운세", description: "띠를 선택해 오늘의 흐름을 가볍게 살펴보세요.", yourSign: "내 띠", defaultSign: "선택한 띠", birthYear: "출생연도 {year}년", noBirth: "기본 선택", score: "오늘의 점수", summaryHigh: "차분히 움직이면 작은 성과를 만들기 좋은 하루예요.", summaryMid: "주변과 호흡을 맞추며 실속을 살피기 좋은 날이에요.", summaryLow: "속도를 낮추고 중요한 일부터 정리하면 한결 편안해요.", traits: "오늘의 성향", areas: "분야별 오늘의 운세", birthYears: "출생연도별 참고 조언", points: "오늘의 행운 포인트", time: "행운의 시간대", color: "행운의 색상", direction: "행운의 방향", activity: "추천 행동", health: "건강·컨디션", money: "재물·금전", work: "일·학업", relationships: "대인·연애", moneyText: "지출을 먼저 살피고 좋은 기회도 서두르지 말고 확인해 보세요.", workText: "우선순위를 정하고 한 가지씩 차분히 마무리해 보세요.", socialText: "안부를 나누고 상대의 이야기를 세심히 들어 보세요.", healthText: "짧게 쉬어 가며 현재 에너지에 맞는 활동을 선택하세요.", yearAdviceHigh: "쌓아 온 경험으로 중요한 선택을 차분히 살펴보세요.", yearAdviceMid: "새로운 선택지는 조건을 살핀 뒤 작은 단계부터 시작하세요.", yearAdviceLow: "계획을 정리하고 여유를 두고 움직여 보세요.", keywords: "오늘의 테마", disclaimer: "띠별운세는 가벼운 참고와 재미를 위한 콘텐츠입니다.", done: "확인", signs: { rat: "쥐", ox: "소", tiger: "호랑이", rabbit: "토끼", dragon: "용", snake: "뱀", horse: "말", goat: "양", monkey: "원숭이", rooster: "닭", dog: "개", pig: "돼지" }, qualities: { rat: "관찰력과 유연함", ox: "꾸준함과 신뢰", tiger: "용기와 추진력", rabbit: "배려와 조화", dragon: "큰 시야와 자신감", snake: "통찰과 신중함", horse: "활력과 개방성", goat: "온화함과 협력", monkey: "재치와 응용력", rooster: "정확함과 정돈", dog: "책임감과 의리", pig: "너그러움과 여유" }, keywordsBySign: { rat: "유연한 소통 · 작은 성취 · 속도 조절", ox: "꾸준한 실행 · 신뢰 쌓기 · 실속 점검", tiger: "새로운 시도 · 분명한 목표 · 여유 있는 속도", rabbit: "부드러운 대화 · 관계의 온도 · 균형 찾기", dragon: "기회 포착 · 방향 점검 · 차분한 확인", snake: "꼼꼼한 확인 · 집중 · 한 걸음씩", horse: "활기 있는 교류 · 기분 전환 · 속도 조절", goat: "협력의 기회 · 마음 돌봄 · 실속 있는 선택", monkey: "유연한 소통 · 아이디어 정리 · 작은 성취", rooster: "기준 정리 · 꼼꼼한 확인 · 마무리 집중", dog: "약속 지키기 · 따뜻한 관계 · 균형 있는 책임", pig: "마음의 여유 · 좋은 인연 · 차분한 판단" }, colors: { rat: "짙은 남색", ox: "베이지색", tiger: "초록색", rabbit: "연분홍색", dragon: "금색", snake: "보라색", horse: "주황색", goat: "연두색", monkey: "하늘색", rooster: "흰색", dog: "황토색", pig: "짙은 초록색" }, directions: { rat: "북쪽", ox: "북동쪽", tiger: "동북쪽", rabbit: "동쪽", dragon: "동남쪽", snake: "남동쪽", horse: "남쪽", goat: "남서쪽", monkey: "서남쪽", rooster: "서쪽", dog: "북서쪽", pig: "북북서쪽" }, activities: { rat: "새 정보를 정리하고 우선순위를 정해 보세요.", ox: "미뤄 둔 일 하나를 끝까지 마무리해 보세요.", tiger: "생각해 둔 계획을 작은 첫 단계로 옮겨 보세요.", rabbit: "편안한 안부와 감사 인사를 건네 보세요.", dragon: "중요한 목표를 구체적인 일정으로 나눠 보세요.", snake: "조용히 집중할 시간을 정해 중요한 일을 처리해 보세요.", horse: "가벼운 산책이나 짧은 만남으로 활력을 더해 보세요.", goat: "혼자 맡은 일은 주변과 나누어 진행해 보세요.", monkey: "아이디어를 메모하고 하나를 골라 실행해 보세요.", rooster: "일정이나 문서를 검토하고 빠진 부분을 정리해 보세요.", dog: "중요한 약속을 챙기고 부담은 나누어 보세요.", pig: "가까운 사람과 편안한 식사나 대화를 나눠 보세요." } },
      reflection: { title: "오늘은", description: "짧은 글과 작은 배움, 오늘의 질문을 만나보세요.", author: "오늘의 기록", learnTitle: "오늘의 작은 배움", practiceTitle: "오늘의 적용", questionTitle: "오늘의 질문", flowTitle: "오늘의 흐름 한눈에", calmTime: "마음이 편안해지는 시간대", copy: "문장 복사하기", next: "다른 글 보기", disclaimer: "하루를 가볍게 돌아보는 참고 콘텐츠입니다.", done: "확인", copied: "오늘의 문장을 복사했어요", copyFailed: "복사할 수 없어요.", category1: "마음가짐", category2: "관계", category3: "배움", category4: "휴식", category5: "일상", quote1: "조금 천천히 가도, 내가 바라보는 방향을 잃지 않으면 괜찮습니다.", quote2: "잘 들어주는 마음은 때로 가장 다정한 대답이 됩니다.", quote3: "작은 호기심 하나가 오늘의 시야를 넓혀 줍니다.", quote4: "잠시 멈추어 숨을 고르는 시간도 앞으로 나아가는 일입니다.", quote5: "완벽한 하루보다, 다시 시작할 수 있는 하루를 만들어 보세요.", lesson1: "오늘 할 수 있는 만큼을 알아차리면 조급함 대신 꾸준함을 선택하기 쉬워집니다. 작은 진전도 의미 있는 걸음입니다.", lesson2: "상대의 말을 끝까지 들으면 대화가 부드러워질 수 있습니다. 곁에서 들어주는 태도만으로도 마음이 전해져요.", lesson3: "궁금한 단어를 찾아보거나 익숙한 길을 다르게 바라보는 일도 배움이 될 수 있어요.", lesson4: "쉼은 다시 집중할 힘을 돌보는 시간입니다. 잠깐 창밖을 보거나 어깨를 펴 보세요.", lesson5: "계획이 어긋나도 다음 선택은 남아 있습니다. 작은 일을 하나 마무리하며 흐름을 만들어 보세요.", point1: "오늘 꼭 할 일 하나를 정하고 나머지는 여유 있게 살펴보세요.", point2: "대화 중 한 번은 상대의 말을 그대로 되짚어 보세요.", point3: "마음에 남은 질문 하나를 메모하고 짧게 알아보세요.", point4: "일정 사이에 짧은 빈칸을 하나 마련해 보세요.", point5: "미뤄 둔 일 중 5분 안에 시작할 수 있는 것을 골라 보세요.", question1: "오늘 나를 조금 더 편안하게 만든 일은 무엇인가요?", question2: "오늘 누구의 이야기를 조금 더 귀 기울여 듣고 싶나요?", question3: "요즘 새롭게 알고 싶어진 것은 무엇인가요?", question4: "오늘 내 몸과 마음이 바라는 휴식은 어떤 모습인가요?", question5: "오늘 다시 시작해 보고 싶은 작은 일은 무엇인가요?", check11: "따뜻한 물 한 잔 마시기", check12: "고마웠던 일 한 가지 떠올리기", check13: "5분 정도 화면에서 눈 떼기", check21: "안부를 먼저 묻기", check22: "고마운 마음을 짧게 전하기", check23: "대화 중 잠시 휴대전화 내려두기", check31: "궁금한 것 하나 찾아보기", check32: "배운 점 한 줄 기록하기", check33: "익숙한 일에서 다른 점 발견하기", check41: "창가에서 천천히 숨 쉬기", check42: "어깨와 목 가볍게 풀기", check43: "잠들기 전 화면 사용 줄이기", check51: "작은 할 일 하나 끝내기", check52: "주변 한 곳 정돈하기", check53: "내일의 첫 순서를 적어두기", keyword1: "차분한 하루", keyword2: "작은 여유", keyword3: "마음 정돈", keyword4: "따뜻한 경청", keyword5: "마음 잇기", keyword6: "부드러운 대화", keyword7: "작은 호기심", keyword8: "새로운 시선", keyword9: "꾸준한 배움", keyword10: "충분한 쉼", keyword11: "호흡 고르기", keyword12: "에너지 돌봄", keyword13: "다시 시작", keyword14: "작은 완성", keyword15: "오늘의 균형" },
      auspicious: { title: "오늘은 어떤 날일까?", description: "날짜를 선택해 전통 달력의 참고 정보를 확인해 보세요.", today: "좋은 날 알아보기", dateLabel: "날짜 선택", lunarDate: "음력 날짜", solarDate: "양력 날짜", dayPillar: "일진", noHands: "손 없는 날", regularDay: "일반일", summaryHigh: "차분히 정리하고 약속을 잡기 무난한 날이에요.", summaryMid: "계획을 살피며 작은 일을 진행하기 좋은 흐름이에요.", summaryLow: "서두르기보다 여유를 두고 일정을 조정하면 편안해요.", keywords: "오늘의 테마", areas: "목적별 좋은 날 적합도", points: "전통 달력 포인트", luckyTime: "추천 시간대", avoidTime: "피하면 좋은 시간대", direction: "좋은 방향", mindset: "참고할 마음가짐", moving: "이사·이동", documents: "계약·문서", meetings: "만남·약속", organizing: "정리·시작", good: "좋음", fair: "무난", reference: "참고", field0: "이동 계획은 여유를 두고 확인하면 좋습니다. 준비물과 시간을 미리 살펴보세요.", field1: "문서의 세부 조건과 날짜를 꼼꼼히 확인하세요.", field2: "편안한 대화와 안부를 나누고 서로의 기대를 맞춰 보세요.", field3: "주변을 정돈하고 작은 일을 시작해 보세요.", tip1: "중요한 약속은 이동 시간까지 넉넉히 잡아 보세요.", tip2: "결정 전에는 조건과 일정을 한 번 더 확인해 보세요.", tip3: "할 일을 작은 순서로 정리하면 마음이 가벼워집니다.", tip4: "변수에 대비해 여유 시간을 남겨 두세요.", disclaimer: "전통 달력 정보는 재미와 참고를 위한 콘텐츠입니다.", done: "확인", directions: { East: "동쪽", Southeast: "남동쪽", South: "남쪽", Southwest: "남서쪽", West: "서쪽", Northwest: "북서쪽", North: "북쪽", Northeast: "북동쪽" } }
    },
    home: {
      sectionTitle: "오늘, 이런 건 어때요?",
      sectionSubtitle: "궁금한 운세를 골라 가볍게 살펴보세요.",
      more: "전체 보기　→",
      quickToday: "오늘의 운세",
      quickTodayDesc: "오늘 하루의 종합 흐름",
      quickStrengths: "강점·직업 리포트",
      quickStrengthsDesc: "사주 × 강점·직업으로 찾는 내 무기",
      quickMindset: "성격·스트레스 분석",
      quickMindsetDesc: "사주 × 성격·방어기제로 보는 내 마음",
      quickTarot: "오늘의 타로",
      quickTarotDesc: "마음이 끌리는 카드 한 장",
      quickCompatibility: "사주 궁합",
      quickCompatibilityDesc: "친구 · 연인 · 부부",
      quickSaju: "전통 사주",
      quickSajuDesc: "나의 타고난 기운과 성향",
      dailyTitle: "오늘의 운세 한눈에",
      dailyPillar: "일진 {pillar} · 오늘의 기운",
      summary: {
        same: "익숙한 리듬을 살리면 성과가 나는 하루예요.",
        fromSupports: "도움을 주고받으며 기회를 넓히기 좋은 하루예요.",
        toSupports: "먼저 움직일수록 흐름이 살아나는 하루예요.",
        fromControls: "속도를 조절하고 우선순위를 정하면 편안한 하루예요.",
        toControls: "기준을 분명히 세우면 변화를 잘 활용할 수 있는 하루예요."
      },
      relation: {
        same: "오늘의 기운이 나의 일간과 같은 결을 이룹니다.",
        fromSupports: "오늘의 기운이 나의 일간을 북돋우는 흐름입니다.",
        toSupports: "나의 기운이 오늘의 흐름을 이끄는 날입니다.",
        fromControls: "외부 흐름이 강하게 느껴질 수 있어 속도 조절이 도움이 됩니다.",
        toControls: "내 기준을 세우면 주변의 변화를 잘 다룰 수 있습니다."
      },
      overviewTemplate: "오늘의 일진은 {pillar}({stem}·{branch})이고, {relation} 오전에는 중요한 일을 정리하고 오후에는 주변과 조율하면 무리가 적겠습니다. {timeNote} 오늘의 흐름을 살펴본 참고 운세입니다.",
      timeKnown: "시주까지 반영한 여덟 글자 기준으로",
      timeUnknown: "태어난 시간을 모르는 경우라 여섯 글자 기준으로",
      dailySummary: "천천히 살피면 좋은 날이에요.",
      dailyOverview: "서두르기보다 주변의 이야기를 잘 들어보세요. 차분한 판단이 좋은 결과로 이어집니다.",
      noteLabel: "DAILY NOTE",
      noteTitle: "오늘의 한마디",
      noteText: "마음에 여유를 두면, 보이지 않던 길도 조금씩 보이기 시작해요.",
      noteSave: "☆ 마음에 담아두기",
      noteSaved: "오늘의 한마디를 저장했어요",
      exploreTitle: "운세 둘러보기",
      exploreSubtitle: "나에게 필요한 이야기를 찾아보세요",
      weekly: "주간 로또운",
      weeklyDesc: "한 주의 행운 숫자",
      dream: "꿈풀이",
      dreamDesc: "꿈에 담긴 상징 찾기",
      tojeong: "토정비결",
      tojeongDesc: "한 해의 흐름 살펴보기",
      newYear: "신년운세",
      newYearDesc: "새해를 여는 운세",
      bio: "바이오리듬",
      bioDesc: "오늘의 컨디션 흐름",
      zodiac: "오늘의 띠별운세",
      zodiacDesc: "띠로 알아보는 오늘",
      reading: "오늘은",
      readingDesc: "좋은 글과 작은 배움",
      calendar: "오늘은 어떤 날일까?",
      calendarDesc: "좋은 날을 살펴보기",
      footerTitle: "운세비결 · 오늘의 작은 길잡이",
      footerNote: "운세 콘텐츠는 가벼운 참고와 재미를 위한 안내입니다."
    },
    exploreLauncher: {
      title: "운세 둘러보기",
      subtitle: "원하는 운세를 선택해 바로 확인해 보세요.",
      items: { today: "오늘의 운세", saju: "전통 사주", compat: "전통 궁합", tarot: "오늘의 타로", dream: "꿈풀이", weekly: "주간 로또운", tojeong: "2027년 토정비결", year: "2027년 신년운세", bio: "오늘의 바이오리듬", zodiac: "오늘의 띠별운세", reading: "오늘은", calendar: "오늘의 길일" }
    },
    shareCard: { save: "이미지로 저장", share: "공유하기", compatibility: "궁합 카드", today: "오늘의 운세", zodiac: "띠별 오늘의 운세", score: "궁합", points: "점", luckyColor: "행운의 색", luckyNumber: "행운의 숫자", todayEnergy: "오늘의 기운", watermark: "운세비결 | ifortuneguide.com", shareText: "운세비결 결과 카드", saved: "카드를 저장했어요.", fallback: "카드를 저장하고 링크를 복사했어요.", failed: "카드를 만들지 못했어요. 다시 시도해 주세요." },
    install: {
      button: "앱 설치하기",
      title: "운세비결 앱 설치",
      subtitle: "홈 화면에 추가해 앱처럼 이용해 보세요.",
      ios: "Safari 하단의 공유 버튼(□↑)을 누른 뒤 '홈 화면에 추가'를 선택하면 앱처럼 사용할 수 있습니다.",
      other: "브라우저 메뉴(⋮)에서 '앱 설치' 또는 '홈 화면에 추가'를 선택해 주세요.",
      done: "확인"
    }
  };

  // src/i18n/tojeong-copy-en.js
  var tojeong_copy_en_default = {
    overallHeadline: "A year to turn the foundation you built into visible results",
    overallGeneral: "The 2027 Fire Goat theme favors substance and trust over big talk. Money is more likely to come through completed work and settlements; work opportunities grow when your contribution is clear. In close relationships, keeping your word carries real weight.",
    overallPersonal: "The 2027 Fire Goat mix of Fire and Earth brings a practical edge to choices made by your {dayMaster} day master. With a strong {element} influence, familiar skills and trusted connections can turn into contracts, income, or greater responsibility. Choose work that leaves a real result instead of opening too many new fronts.",
    areas: "Fortune by Area",
    monthly: "2027 Month-by-Month",
    scoreLabel: "Score",
    line1: "Where momentum opens",
    line2: "When to ease off",
    categories: [
      { headline: "Main income and overdue settlements anchor your finances.", a: "Pay, performance bonuses, invoices, and contract settlements are the clearest routes for work already done to turn into cash.", b: "Lending your name for a friend or adding money to an investment before returns are real can tie up your funds." },
      { headline: "Turn work already in your hands into visible results before starting a new venture.", a: "Push for a promotion, a high impact project, or a renewal with an existing client when performance and responsibility are clear.", b: "Slow down on expansion or job offers where the role and reward have not been agreed." },
      { headline: "Your most helpful people are the ones who follow through.", a: "You work well with a colleague or family member who gives practical advice and shares real tasks at work or at home.", b: "Unspoken expectations and a brief, sharp remark can sting more in close relationships. Say what you need before resentment builds." },
      { headline: "When things are going well, fatigue may catch up afterward.", a: "Notice whether your energy drops after a busy stretch or bedtime keeps slipping later.", b: "Set a regular sleep window instead of pushing late into the night. Get persistent symptoms checked by a health professional." }
    ],
    monthCopy: {
      high: ["Turn your early-year plan into dates and owners. A strong start can carry the next steps.", "Introductions and partnership offers can turn into real work. Set the next meeting before you leave.", "Delayed work can pay off. Ask clearly for your share in a review, settlement, or negotiation.", "Your first-half results are visible. Bring up renewal terms or compensation.", "Test one promising offer and name the owner and deadline.", "Teamwork can lift results. Agree how credit and rewards will be shared.", "Your results can get noticed. Ask directly about promotion, rates, or new clients.", "Close complicated agreements and settle delivery, payment, and responsibility.", "Make a successful change part of your regular process.", "Results can translate into income or a stronger role. Bring them to the negotiating table.", "Supportive relationships can pay off. Make a concrete plan for the next opportunity.", "Close the books and line up next year’s contracts so this year’s work keeps paying."],
      mid: ["Separate this year’s must-do work from what can wait.", "Turn useful conversations into the one follow-up or next meeting that matters.", "Give your best time to one or two priorities and trim side tasks.", "Close unfinished work to make the next step clearer.", "Try an offer on a small scale and expand only if the response is real.", "Leave breathing room between important commitments.", "Name who decides and who delivers to make collaboration easier.", "Check payment and due dates to avoid unnecessary costs.", "Change one familiar process and see whether it saves time.", "Show the results you have built; they can support your next review.", "Decline excess commitments and recover before year-end.", "Separate completed results from open work and choose next year’s first task."],
      low: ["Do not launch several new things at once. Cut schedule pressure and fixed costs first.", "Do not rely on verbal agreement alone. Reconfirm roles and promises before deciding.", "Avoid scaling up for a quick win. Finish the work already underway.", "Clear unfinished work and expenses before adding new spending.", "Hold off until upfront costs, penalties, and liability are clear.", "Reduce extra plans and block recovery time first.", "Do not accept every request. Define who owns each task.", "Delay big contracts and impulse purchases; check refund and recovery terms first.", "Do not change direction out of anxiety. Use a proven approach to limit losses.", "Avoid adding a risky expansion or investment. Finish current results safely.", "Keep only essential commitments so you can protect your energy and promises.", "Clear unpaid invoices, unfinished work, and spending before making new plans."]
    },
    guides: [{ title: "Push forward: offers with clear rewards and responsibility", text: "Take the lead on a promotion, renewal, or project when ownership of results is clear. A real schedule and reward bring more value than a vague promise." }, { title: "Build together: people who have earned your trust", text: "Make the next plan with a colleague or client you have already delivered results with. Clear roles and settlement terms protect both the relationship and the money." }],
    cautions: [{ title: "Avoid: major spending on an emotional high", text: "Revisit an investment, gift, or impulse purchase the next day. Do not guarantee someone else’s debt or make a hard-to-reverse joint commitment for them." }, { title: "Limit: open-ended extra responsibility", text: "Do not take on work without a deadline, owner, or reward. Expansion that damages sleep or the quality of existing work can blur the results you have earned." }],
    guaReading: {
      upper: [
        { body: "Initiative and a fresh start open the year’s larger pattern.", guide: "Begin with a small trial and check the response.", caution: "Do not launch several commitments before the groundwork is ready." },
        { body: "Flexible exchange and coordination with others connect effort to results.", guide: "Hear the other person out and make shared terms specific.", caution: "Do not let a pleasant atmosphere replace clear terms." },
        { body: "Visible skill and clear expression attract useful opportunities.", guide: "Show your intent and results with clear words and evidence.", caution: "Keep confidence from crowding out careful checks and listening." },
        { body: "Movement and change can reveal a way through a stalled matter.", guide: "Choose the first step in a delayed task and act on it.", caution: "Do not unsettle existing promises while rushing a change." },
        { body: "Steady trust and balance make lasting results more likely.", guide: "Set a repeatable process and clear responsibilities first.", caution: "Do not use stability as a reason to postpone a needed choice." },
        { body: "Time spent observing and learning prepares the next opening.", guide: "Gather useful facts and advice, then set your decision criteria.", caution: "Do not let concern keep pushing the moment to act further away." },
        { body: "A sound foundation and measured pace strengthen what you have built.", guide: "Narrow your priorities and finish them one at a time.", caution: "Do not assume a familiar method is always the right one." },
        { body: "Care and cooperation bring the people around you together.", guide: "Ask for the help you need and agree on who will do what.", caution: "Do not give away all your time and share while caring for others." }
      ],
      middle: [
        { body: "Money and resources become steadier when cash flow and contract terms are clear.", guide: "Check income, costs, and settlement dates in concrete figures.", caution: "Do not increase spending or investment without a recovery plan." },
        { body: "Work and achievement depend on turning your role into a visible result.", guide: "Agree on the owner, completion standard, and reward before starting.", caution: "Do not take on an offer with unclear responsibility or compensation." },
        { body: "Relationships improve when expectations are shared and promises are kept.", guide: "Ask what each person needs and agree on the next commitment.", caution: "Do not reach a conclusion while guesses or hurt feelings are unspoken." },
        { body: "Progress gains strength when you simplify the order of your work.", guide: "Finish the most important next step before moving to another.", caution: "Do not scatter your focus by starting too many things at once." },
        { body: "A change or choice needs a small trial to test whether it works in practice.", guide: "Test it at a manageable scale and record what happens.", caution: "Do not commit major costs or a long-term promise before checking." },
        { body: "Protecting your daily rhythm gives other efforts a stronger base.", guide: "Reserve time for rest and sleep before filling the schedule.", caution: "Do not keep adding tasks while ignoring signs of fatigue." }
      ],
      lower: [
        { body: "Consistent small steps can turn the current flow into visible progress.", guide: "Choose one action to finish this week and get started.", caution: "Do not change direction repeatedly before checking what has improved." },
        { body: "A second look and trusted advice can close gaps in a decision.", guide: "Review the terms once more with someone you trust before deciding.", caution: "Do not make a promise based only on an unverified claim or optimism." },
        { body: "Slowing down and clearing loose ends can limit losses and prepare the next opening.", guide: "Tidy the schedule and costs, then choose your next step with room to think.", caution: "Do not add spending or responsibility in an anxious attempt to catch up." }
      ]
    }
  };

  // src/i18n/new-year-copy-en.js
  var new_year_copy_en_default = {
    top: { high: "The skill you have built can turn into opportunity and reward", mid: "A year to protect your foundation and secure your share before scaling up", low: "Protect your money and energy before starting something new" },
    totalHeadline: "Close the leaks and secure what is yours before trying to scale up",
    personal: { wood: "The 2027 Fire Goat blend brings your {stem} day master’s growth drive into practical results. With strong Wood, ideas can become income and trust when you turn them into a contract, course, or finished plan. Show what you have completed before promising a bigger expansion.", fire: "The 2027 Fire Goat energy gives your {stem} day master’s expression extra force. With strong Fire, presentations, sales, and projects can raise your profile, but moving too fast can bring spending and sharp words. Leave time to settle the reward and recover so the win stays yours.", earth: "The 2027 Earth theme reinforces your {stem} day master’s realism and staying power. With strong Earth, organizing responsibilities and assets can make income more dependable. Keep your solid base, but draw a line around work that adds responsibility without pay.", metal: "The 2027 Fire theme can make your {stem} day master’s standards and expertise visible. With strong Metal, contracts, analysis, and technical work can reward accuracy. Do not wait for perfect conditions; state your terms while the opportunity is clear.", water: "The 2027 Earth theme gives your {stem} day master’s broad outlook a practical frame. With strong Water, information, trade, and planning can open doors when you turn them into workable agreements. Set a decision date, and delay funding until the facts are checked." },
    general: "In 2027, tangible results and trust carry more weight than big ideas alone. Money is likelier to come from completed work and settlements; work can grow through opportunities with clear roles and responsibilities. In relationships, following through matters more than promises.",
    keywords: { wood: ["Growth in Motion", "Follow Through", "Build on Strength"], fire: ["Visible Results", "Warm Connections", "Pace Yourself"], earth: ["Practical Gains", "Strong Foundation", "Claim Your Share"], metal: ["Expertise Pays", "Clear Terms", "Quality Work"], water: ["Turn Insight to Action", "Make It Real", "Protect Cash"] },
    areas: "Four Areas for the Year",
    quarters: "Quarterly Outlook",
    points: "Lucky Highlights",
    resolutionTitle: "A Word for the New Year",
    scoreLabel: "Score",
    labels: { opportunity: "Where momentum can help", caution: "The trap to avoid" },
    categories: [
      { headline: "Steady income and settlements build more than a big bet.", opportunity: "Overdue invoices, bonuses, and contract renewals are clear ways to get paid for value already delivered. A steadier cash flow can support long-term assets.", caution: "A friend’s urgent request, mood-driven spending, or increasing an investment before returns are proven can drain money." },
      { headline: "Choose a role where experience and responsibility are rewarded.", opportunity: "A promotion, a high-impact role, or a renewal with an existing client can pay off when results and authority are clear. Turn experience into a stronger title or contract.", caution: "Offers that add responsibility without clear compensation, or a rushed move or expansion, can increase fatigue and costs." },
      { headline: "The relationships that help are the ones that share the load.", opportunity: "A colleague, partner, or family member who speaks honestly and takes responsibility for real tasks can be a strong ally. Trust grows when you act on plans together.", caution: "Expecting someone to simply know what you need, then speaking up only after resentment builds, can drain the relationship." },
      { headline: "When your schedule is packed, fatigue may outlast the progress.", opportunity: "Protect recovery time after busy days and keep a steady bedtime to preserve focus and stamina.", caution: "Late work combined with screen time can disrupt sleep. For ongoing symptoms, consult a health professional rather than relying on a reading." }
    ],
    quarterCopy: { high: ["Spring energy is rising. Set the first meeting for a delayed pitch or application and lock in the action date.", "Opportunities widen this quarter. Take visible projects and partnerships, with roles and rewards agreed up front.", "This is a strong window to compete. Bring finished results to reviews, contracts, and settlements to turn them into pay or authority.", "Harvest the year’s results and choose what to carry forward. Close invoices and avoid risky new investments."], mid: ["Turn spring plans into realistic dates and costs. Start with one priority instead of several new fronts.", "More people and work may come in. Choose the partnerships that matter and define owners and deadlines.", "Improve the work already underway. Put energy into renewals, settlements, and follow-up offers before expanding.", "Close out the year and choose next year’s first task. Leave space to recover instead of overbooking the holidays."], low: ["Check your base before adding plans. Clear fixed costs and unfinished work, and save energy for spring.", "Delay expansion and emotional decisions. Revisit contract terms and shared responsibilities to limit losses.", "Slow down and continue only what has proven itself. Do not rush into a major purchase or job change.", "Prioritize closure and rest. Settle money, work, and commitments; keep next year’s plan small."] },
    habit: { wood: "Each Friday, turn one idea into an action plan with an owner, deadline, and budget.", fire: "Leave 30 minutes around important meetings to cool down, avoid rushed words, and capture the result.", earth: "On payday, divide savings, fixed costs, and spending first so money is set aside automatically.", metal: "Each week, share one finished result or put it on the negotiation table so expertise can earn its value.", water: "Use a one-day pause before investing or signing, and decide only from verified numbers and clear responsibilities." },
    resolution: { wood: "Stop growing the idea alone; finish one meaningful project as a signed agreement and a real result.", fire: "Protect the deadline as much as the pace, and turn visible performance into real reward.", earth: "Protect your share and your energy, and build results that remain in your hands.", metal: "Do not wait for a perfect moment; put your prepared skill forward at its fair value.", water: "Move beyond possibility and turn verified opportunities into action and income." }
  };

  // src/i18n/compatibility-copy-en.js
  var compatibility_copy_en_default = {
    balance: { headline: "A pairing that turns different energies into practical strengths", noPairHeadline: "A shared foundation, with roles filling the gaps", pair: "{giver} has relatively strong {element} energy, which can support an area that is lighter in {receiver}’s chart. {effect}", pairSingle: "{giver} has the {element} element that {receiver} lacks. {effect}", dailyLife: "In daily life, this can show up when making plans or sharing responsibilities: one person naturally covers what the other tends to miss.", noPair: "There is no strong element handoff, so your shared {shared} influence is the common ground. You may get comfortable quickly, but similar blind spots can show up at once; clear role sharing restores balance.", effects: { wood: "It brings initiative and room to grow.", fire: "It helps feelings and intentions come out more openly.", earth: "It gives plans a practical structure and steadier follow-through.", metal: "It sharpens standards, decisions, and finishing.", water: "It adds flexibility and more room to hear the other person." } },
    elementNames: { wood: "Wood", fire: "Fire", earth: "Earth", metal: "Metal", water: "Water" },
    labels: { works: "Where you click", friction: "Where friction can build" },
    cooperationByMode: {
      friends: {
        title: "Friends & Shared Plans",
        good: { same: "When you share familiar roles for a meetup, plans tend to come together easily. Agree on timing and how to split costs upfront.", firstSupports: "{first} can suggest a meetup or trip while {second} checks dates and travel details, making preparation easier.", secondSupports: "When {second} brings friends together and {first} organizes the place and schedule, it is easier for everyone to join.", firstControls: "If {first} suggests an activity and {second} adds availability and preferences, you can make a plan both enjoy.", secondControls: "When {second} sets a date and {first} checks costs and prep, the work is less likely to fall on one person." },
        friction: { same: "Take turns handling reservations and preparation so one person is not always responsible. Agree on how to split group costs before you go.", firstSupports: "If {first} chooses the place and time alone, {second} may feel like a guest in the plan. Check {second}’s schedule and ideas too.", secondSupports: "If {second} gathers people while {first} handles all the costs and preparation, the load becomes uneven. Share the tasks.", firstControls: "Even when {first} leads the plan, leave room to change an activity {second} does not enjoy.", secondControls: "If {second} confirms plans quickly, {first} may struggle with timing or costs. Ask what works before locking it in." }
      },
      dating: {
        title: "Dates & Timing",
        good: { same: "Planning a date and its spending range together helps you share expectations. On busy weeks, compare the times each of you is free.", firstSupports: "{first} can suggest a date idea while {second} handles booking and timing, helping the plan come together naturally.", secondSupports: "When {second} creates an opportunity to meet and {first} adds travel and other details, the date can feel relaxed.", firstControls: "If {first} suggests a date and {second} shares preferred places and pace, it is easier to plan something you both enjoy.", secondControls: "When {second} initiates plans and {first} checks schedules and spending, you can balance hopes with practical limits." },
        friction: { same: "Do not assume you share the same expectations for date costs or how often to text. Talk through what feels comfortable to each of you.", firstSupports: "If {first} always chooses the time and date plan, {second} may feel they only have to go along. Choose from options together.", secondSupports: "If {second} makes the plans and {first} always adjusts their time and travel, fatigue can build. Share availability honestly during busy periods.", firstControls: "The more {first} sets the pace of the relationship, the more pressure {second} may feel. Ask and agree together on future plans.", secondControls: "If {second} pushes for quick replies or commitments, {first} may feel pressured. Check why a reply is late and when each of you is available." }
      },
      couples: {
        title: "Shared Home & Responsibilities",
        good: { same: "Review household spending and savings goals together, then divide chores in a familiar way. Keep childcare plans visible to both of you.", firstSupports: "{first} can propose a household goal while {second} organizes chores, childcare, and follow-through to make it concrete.", secondSupports: "When {second} notices a needed change and {first} works out the budget and steps, it is easier to fit into daily life.", firstControls: "If {first} sets priorities and you agree together on each person’s share of chores and care, the load can stay balanced.", secondControls: "When {second} moves family plans forward and {first} tracks savings and household spending, you can support both stability and action." },
        friction: { same: "Do not assume one person will take care of household spending, savings, and chores by default. Revisit how the work is divided.", firstSupports: "If {first} makes household decisions for both, {second} may struggle to have an equal say. Decide major spending and parenting choices together.", secondSupports: "If {second} handles most chores and care, fatigue can build. Share even the less visible preparation with {first}.", firstControls: "If {first} checks every chore and parenting choice, {second} may not feel trusted. Respect each person’s area and adjust together.", secondControls: "If {second} makes spending or family schedule decisions quickly, {first} may have trouble keeping up. Agree on savings goals and decision rules." }
      },
      colleagues: {
        title: "Work & Collaboration",
        good: { same: "Sharing work standards and dividing research, documentation, and scheduling makes collaboration smoother. Name owners and deadlines clearly.", firstSupports: "{first} can handle proposals and external communication while {second} manages timelines and deliverables, turning ideas into results.", secondSupports: "When {second} connects opportunities and {first} handles details and deadlines, it is easier to deliver outcomes.", firstControls: "If {first} sets goals and priorities while {second} handles execution and checks, both strengths can contribute.", secondControls: "When {second} leads discussion and momentum while {first} checks scope and schedule, you can protect both pace and quality." },
        friction: { same: "Clarify ownership and the final reviewer so tasks are not duplicated and deadlines are not missed.", firstSupports: "If {first} decides both direction and every detail, {second} may lose ownership. Let them choose how to execute, then review results together.", secondSupports: "If {second} brings in opportunities and {first} handles all follow-up, credit and workload can drift apart. Share recognition and closing tasks.", firstControls: "If {first} approves every detail, {second}’s work may slow down. Agree on reporting points and who can make changes.", secondControls: "If {second} expands the scope and {first} has to rescue the schedule, friction can build. Agree on priorities and a change process." }
      }
    },
    cards: {
      communication: { headline: { same: "Easy conversation with a shared shorthand", firstSupports: "{first}’s encouragement helps {second} open up and find confidence", secondSupports: "{second} warms up the room while {first} helps make sense of the point", firstControls: "{first} reaches conclusions quickly; {second} has their own way, so pacing matters", secondControls: "{second}’s drive can bring {first} out of caution, but the pace may feel uneven" }, good: { same: "Shared standards and interests keep conversation moving. {first} familiar topic can quickly make you feel like a team.", firstSupports: "When {first} offers encouragement, {second} may find it easier to say what has been on their mind. Conversation flows when you notice each other’s strengths.", secondSupports: "{second} can open the conversation warmly while {first} helps bring it back to the main point.", firstControls: "{first} is good at setting a direction when things are stuck. Give {second} room to name preferred options and the decision will be stronger.", secondControls: "{second} can get things moving while {first} adds practical limits, making agreement easier to act on." }, friction: { same: "You may skip important words because you assume the other person already knows. Do not take a short reply as agreement on a tense day.", firstSupports: "If {first} gives advice before {second} asks, {second} may feel judged instead of supported. Avoid deciding on {second}’s behalf.", secondSupports: "If {second} hides discomfort to keep things pleasant, {first} may think everything is fine. Do not smile through an issue and store it up.", firstControls: "The more {first} presses for an answer, the more {second} may go quiet or dig in. Pressure can create silence instead of speed.", secondControls: "{second}’s quick conclusion may sound like a one-sided announcement to {first}. Silence is not the same as agreement." } },
      friendship: { headline: { same: "A steady friendship built on trust and easy common ground", firstSupports: "{first}’s encouragement helps {second} feel confident trying something new", secondSupports: "{second} opens the conversation while {first} offers steady support", firstControls: "{first} suggests a direction and {second} adds their own point of view", secondControls: "{second} gets things moving while {first} adds thoughtful perspective" }, good: { same: "Enjoying shared interests while respecting time apart can build trust over time.", firstSupports: "When {first} offers encouragement or an invitation, {second} may feel more comfortable joining a new activity.", secondSupports: "When {second} makes it easy to get together and {first} listens with care, both can feel supported.", firstControls: "If {first} suggests an activity and makes room for {second}’s choice, both are more likely to enjoy it.", secondControls: "When {second} suggests a plan and {first} adds a practical time or option, it is easier to follow through together." }, friction: { same: "Always meeting the same way can hide a change or burden. Check plans and costs openly.", firstSupports: "If {first} makes decisions on {second}’s behalf while trying to help, {second} may not feel their choices are respected.", secondSupports: "If {second} keeps discomfort quiet to maintain a good mood, {first} may not notice. Share concerns plainly.", firstControls: "If {first} chooses every activity without hearing {second}, time together can start to feel like an obligation.", secondControls: "If {second} locks in plans quickly, {first} may struggle to keep up. Check what works for both before deciding." } },
      affection: { headline: { same: "Quick familiarity needs a little freshness to stay close", firstSupports: "{first} opens up with expression; {second} helps affection grow", secondSupports: "{second}’s warmth and initiative meet {first}’s steadiness", firstControls: "{first}’s directness creates attraction while {second}’s boundaries set the pace", secondControls: "{second} makes the first move; {first} deepens the bond as trust builds" }, good: { same: "{first}’s day pillar {firstDay} and {second}’s {secondDay} may share familiar emotional cues. Everyday time together can feel affectionate.", firstSupports: "{first}’s day pillar {firstDay} may show interest and encouragement first, while {second}’s {secondDay} receives and builds on it.", secondSupports: "When {second}’s day pillar {secondDay} sets a warm tone, {first}’s {firstDay} can help make the relationship feel steady.", firstControls: "{first}’s day pillar {firstDay} approaches directly, while {second}’s {secondDay} checks for trust before going deeper. The different pace can create a spark.", secondControls: "{second}’s day pillar {secondDay} may initiate, while {first}’s {firstDay} brings reliability. Attraction lasts when both are present." }, friction: { same: "If you keep choosing only familiar routines, dates can feel stale. Do not assume your affection is automatically understood.", firstSupports: "If {first} keeps caring and {second} only receives, {first} may start to feel more like a caretaker than a partner. {second} needs to show care through actions too.", secondSupports: "If {second} always accommodates, things may look calm while resentment grows. {first} should notice signs of fatigue or a quiet no.", firstControls: "{first} may want a quick answer while {second} feels pressured and pulls back. {first} request for reassurance can turn into a power struggle.", secondControls: "If {second} sets the pace and {first} stays quiet, frustration may surface later. Clear small hurts the same day." } },
      cooperation: { headline: { same: "Shared standards make work easy, but you may miss the same blind spot", firstSupports: "{first} opens the door and {second} turns it into results", secondSupports: "{second} finds the opportunity and {first} makes it workable", firstControls: "{first} sets direction; {second} adds ground-level judgment", secondControls: "{second} drives momentum while {first} keeps an eye on risk" }, good: { same: "When you each take familiar work, decisions are quick and costs stay down. Set shared standards for tasks, and agree on how to share information and preparation.", friends: "When {first} connects people and ideas while {second} keeps plans and details organized, meetups and trips go smoothly.", dating: "When {first} brings ideas and {second} takes care of bookings and plans, dates and trips become much more enjoyable.", firstSupports: "{first} can handle pitches and outside conversations while {second} owns timelines and delivery. {first} opens the opportunity; {second} finishes it.", secondSupports: "{second} can connect people and opportunities while {first} handles details and deadlines. It also helps to divide research, scheduling, and follow-up tasks.", firstControls: "Efficiency is strongest when {first} sets priorities and {second} handles execution and on-the-ground checks. Hear {second}’s risk read before a major choice.", secondControls: "{second} can lead on momentum and negotiation while {first} checks time and schedule. Make sure {first} has a real say when a brake is needed." }, friction: { same: "If both insist on the familiar way, you can miss a new problem. Assign one person to check the plan or deadline.", friends: "If {first} starts the plan and {second} handles all the cleanup, it can wear one person out. Share prep and costs based on what each can take on.", dating: "If {first} makes suggestions while {second} handles all the planning and cleanup, resentment can build. Share date costs and prep naturally.", firstSupports: "If {first} makes every decision and {second} only executes, resentment about control can build. Keep the idea owner and final decision maker clear.", secondSupports: "If {second} brings opportunities and {first} handles all the cleanup, the load becomes one-sided. Share credit and follow-up tasks in line with each person’s contribution.", firstControls: "If {first} approves every detail, {second} may disengage or push back. Agree on limits such as timing and scope instead.", secondControls: "If {second} expands quickly and {first} keeps cleaning up, each may see the other as careless or obstructive. Set a time limit and a point to pause upfront." } }
    },
    advice: { same: "Even when conversation flows, repeat an important agreement in one sentence. Decide just one thing today and save the rest for later; that keeps you from hearing the same words differently.", firstSupports: "The person pushing for a conclusion should ask one question; the person hesitating should say what outcome they want. Pick one decision for this conversation so support does not become interference.", secondSupports: "Before agreeing just to keep the mood light, name one uncomfortable condition. The other person should say whether they can accept it before offering a fix; that cuts emotional drain.", firstControls: "Before setting the direction, have the other person offer two options; then choose one together. You can reach a decision without fighting over control.", secondControls: "Before locking in a plan, ask the other person for the most important limit: schedule or pace. The quieter partner should state that limit as a number or date instead of staying silent." }
  };

  // src/i18n/en.js
  var en_default = {
    tojeongCopy: tojeong_copy_en_default,
    newYearCopy: new_year_copy_en_default,
    compatibilityCopy: compatibility_copy_en_default,
    seo: { title: "Free 2027 Korean Fortune · Saju & Tojeong | Fortune Secret", description: "Explore free 2027 Korean New Year fortune, traditional Saju Four Pillars (Manseryeok 2.0.0), Tojeong reading, compatibility, and daily fortune." },
    about: { button: "About", title: "About Fortune Secret", subtitle: "Calculation methods and content", intro: "Fortune Secret offers reference readings about the day and year ahead, drawing on traditional East Asian calendrical and fortune concepts.", featuresTitle: "Features", engine: "Four Pillars are calculated with the verified Manseryeok engine, manseryeok 2.0.0. Calculations apply the selected birthplace’s time zone, longitude (true solar time), equation of time, historical daylight saving rules, and split Zi-hour (splitJasi) correction. All five key reference charts match their expected results.", terms: "The calculation follows the 24 solar terms and Start of Spring boundary, and supports lunar and leap-month date conversion.", hours: "Birth times are shown with the names and ranges of the twelve traditional double-hours.", yearly: "Provides annual Tojeong Reading and New Year Fortune contents.", verified: "Core chart results have been checked against five reference cases.", note: "Readings are for reference and enjoyment." },
    language: { ko: "Korean", en: "English" },
    sidebar: {
      brand: "Fortune Secret",
      menu: "MENU",
      myPage: "MY PAGE",
      home: "Home",
      today: "Today's Fortune",
      saju: "Traditional Saju",
      compatibility: "Compatibility",
      tarot: "Daily Tarot",
      dream: "Dream Reading",
      zodiac: "Daily Zodiac",
      tojeong: "Tojeong Reading",
      newYear: "New Year Reading",
      guide: "Saju & Tarot Guide",
      profile: "My Profile",
      profileNameDefault: "My Fortune",
      profileDateDefault: "Add your details",
      saved: "Saved Readings",
      footer1: "A small hint for today",
      footer2: "to help you begin a brighter day."
    },
    hero: {
      eyebrow: "TODAY'S FORTUNE",
      line1: "Read today's flow,",
      line2: "and welcome good fortune.",
      subtitle: "Small choices come together to shape your day.",
      keyword1: "Calm focus",
      keyword2: "Pause and consider",
      keyword3: "Warm conversations",
      action: "Explore today's fortune　→"
    },
    navigation: { home: "Today", notification: "Notifications", noNotifications: "No new notifications", mobileToday: "Fortune", mobileSaju: "Saju", mobileCompatibility: "Match", mobileProfile: "MY" },
    elements: { 목: "Wood", 화: "Fire", 토: "Earth", 금: "Metal", 수: "Water" },
    ganji: {
      stems: { 甲: "Gap", 乙: "Eul", 丙: "Byeong", 丁: "Jeong", 戊: "Mu", 己: "Gi", 庚: "Gyeong", 辛: "Sin", 壬: "Im", 癸: "Gye" },
      branches: { 子: "Ja", 丑: "Chuk", 寅: "In", 卯: "Myo", 辰: "Jin", 巳: "Sa", 午: "O", 未: "Mi", 申: "Sin", 酉: "Yu", 戌: "Sul", 亥: "Hae" },
      animals: { 子: "Rat", 丑: "Ox", 寅: "Tiger", 卯: "Rabbit", 辰: "Dragon", 巳: "Snake", 午: "Horse", 未: "Goat", 申: "Monkey", 酉: "Rooster", 戌: "Dog", 亥: "Pig" }
    },
    modal: {
      profile: { title: "My Profile", description: "Save the basic details used for your readings." },
      common: {
        name: "Name",
        birthPlace: "Birth city",
        customPlace: "Enter manually",
        customPlaceName: "City name",
        timezone: "Time zone",
        timezoneHint: "IANA format, for example Asia/Seoul",
        timezoneInvalid: "Enter a valid IANA time zone.",
        longitude: "Longitude",
        longitudeHint: "East is positive; west is negative.",
        gender: "Gender",
        noSelection: "Prefer not to say",
        male: "Male",
        female: "Female",
        birthDate: "Date of birth",
        birthTime: "Birth time",
        timeUnknown: "Unknown",
        timeCorrection: "Input {input} → Solar {solar} ({period})",
        timeCorrectionChanged: "Solar-time correction shifted the traditional hour.",
        calendar: "Calendar",
        solar: "Solar",
        lunar: "Lunar",
        leapMonth: "Leap month",
        periodNames: { jasi: "Jasi", chuksi: "Chuksi", inshi: "Insi", myosi: "Myosi", jinshi: "Jinsi", sashi: "Sasi", oshi: "Osi", mishi: "Misi", shinshi: "Sinsi", yushi: "Yusi", sulshi: "Sulsi", haeshi: "Haesi" },
        savedHint: "Your information is saved on this device and used for your readings.",
        saveAndRead: "Save and read my fortune",
        share: "Share app",
        shareApp: "Share",
        appShareTitle: "Fortune Secret",
        appShareText: "Check your daily fortune, traditional Saju, compatibility, and tarot for free.",
        appCopied: "App link copied",
        copied: "Link copied.",
        copyFailed: "Could not copy the link.",
        partner: "Partner",
        done: "Done",
        close: "Close",
        periods: { jasi: "Rat hour (23:00–01:00)", chuksi: "Ox hour (01:00–03:00)", inshi: "Tiger hour (03:00–05:00)", myosi: "Rabbit hour (05:00–07:00)", jinshi: "Dragon hour (07:00–09:00)", sashi: "Snake hour (09:00–11:00)", oshi: "Horse hour (11:00–13:00)", mishi: "Goat hour (13:00–15:00)", shinshi: "Monkey hour (15:00–17:00)", yushi: "Rooster hour (17:00–19:00)", sulshi: "Dog hour (19:00–21:00)", haeshi: "Pig hour (21:00–23:00)" }
      },
      tarot: {
        title: "Daily Tarot",
        description: "Hold a question in mind and choose one card for a light reading.",
        prompt: "Think of a question and choose a card.",
        pick: "Choose the card that speaks to you.",
        retry: "Draw another card",
        done: "Done",
        fields: { relationship: "Love and relationships", work: "Work and study", money: "Money and choices" },
        cards: {
          c0: { title: "The Fool — A Fresh Start", keywords: "Beginnings · Curiosity · Possibility", reading: "A new opportunity may be near, but you do not need to wait until every condition is perfect. Try a small step to see where it leads, and pause before making an impulsive commitment." },
          c1: { title: "The Magician — Use What You Have", keywords: "Focus · Skill · Action", reading: "Combining the experience and tools you already have can get things moving. Turn an idea into a plan and choose one concrete task to complete today." },
          c2: { title: "The High Priestess — Observe Quietly", keywords: "Intuition · Observation · Pause", reading: "Some information may not be clear yet, so avoid rushing to a conclusion. Separate facts from assumptions and prepare the questions you need to ask." },
          c3: { title: "The Empress — Care and Abundance", keywords: "Care · Growth · Ease", reading: "A relationship or project you have tended with care may begin to feel more settled. Keep nurturing it, and make room for rest and enjoyment too." },
          c4: { title: "The Emperor — Standards and Responsibility", keywords: "Order · Responsibility · Boundaries", reading: "Clear priorities and standards can steady the day. Share responsibilities and leave some flexibility in your plan so you can respond to change." },
          c5: { title: "The Hierophant — Learning and Guidance", keywords: "Learning · Tradition · Mentor", reading: "A proven approach or advice from someone experienced may offer a useful clue. Adapt what you learn to the situation in front of you." },
          c6: { title: "The Lovers — A Choice from the Heart", keywords: "Communication · Values · Agreement", reading: "Take a moment to understand what matters most before making an important choice. Listening and reaching an agreement can help you feel at peace with the decision." },
          c7: { title: "The Chariot — Choose a Direction", keywords: "Drive · Goals · Coordination", reading: "Clear goals and focus can bring quick progress. Choose the direction that matters most and check in along the way to keep your pace balanced." },
          c8: { title: "Strength — Gentle Courage", keywords: "Patience · Courage · Self-control", reading: "A calm response may serve you better than pushing harder. Small, steady actions can create more change than you expect." },
          c9: { title: "The Hermit — Time to Reflect", keywords: "Reflection · Clarity · Focus", reading: "A little quiet time may help an important clue come into view. Review how far you have come and decide on one useful next step." },
          c10: { title: "Wheel of Fortune — The Flow of Change", keywords: "Turning Point · Opportunity · Flexibility", reading: "An unexpected change does not automatically mean a bad outcome. Start with what you can adjust, and check the details of any new offer." },
          c11: { title: "The Star — A Hopeful Path", keywords: "Hope · Consistency · Direction", reading: "This is a good time to refine your direction instead of rushing the outcome. Choose one small action you can take today and keep at it." }
        },
        fieldRelationship: "Notice how the other person feels and keep the conversation open and honest.",
        fieldWork: "Set priorities and break the preparation into manageable steps.",
        fieldMoney: "Check the costs and terms, then choose what fits your means."
      },
      compat: {
        title: "Compatibility",
        description: "Enter both birth profiles to explore where your energies align.",
        partnerInfo: "Partner Information",
        partnerHint: "Name and gender are optional; birth date and calendar details are needed for the chart.",
        partnerName: "Name (optional)",
        partnerGender: "Gender",
        partnerGenderSelect: "Prefer not to say",
        modeSelector: "Choose a relationship type",
        modeFriends: "Friends",
        modeDating: "Dating",
        modeMarriage: "Marriage",
        modeCouples: "Couples",
        modeFocusTitle: "What to explore in this relationship",
        modeFriendsDesc: "Explore how conversation flows and what distance feels comfortable, along with loyalty, consideration, and ways to handle friction.",
        modeFriendsTopics: "Conversation code|Comfortable space|Loyalty & care|Conflict watch",
        modeDatingDesc: "Look at what draws you together and how you express feelings, then find practical ways to prevent misunderstandings or tension around delayed replies.",
        modeDatingTopics: "What attracts you|Emotional style|Misunderstandings|Relationship tips",
        modeMarriageDesc: "Explore practical fit, attitudes toward money and daily life, sharing responsibilities, and what can support long-term stability.",
        modeMarriageTopics: "Practical fit|Money & lifestyle|Shared roles|Long-term stability",
        modeCouplesDesc: "Compare everyday rhythms and ways of unwinding from stress, with suggestions for how you can support and restore each other.",
        modeCouplesTopics: "Daily rhythm|Stress relief|How to lift each other|Practical advice",
        resultTitle: "Saju Compatibility Overview",
        resultIntro: "Each chart is calculated separately using its birth date, calendar, and birth time.",
        personLabel: "Gender not provided",
        year: "Year",
        month: "Month",
        day: "Day",
        hour: "Hour",
        dayMaster: "Day master",
        elements: "Elements",
        relationTitle: "Day Master Element Relationship",
        same: "Shared values and interests may make it easy to find common ground.",
        firstSupports: "The first person’s energy may encourage the second person’s growth.",
        secondSupports: "The second person’s energy may offer support to the first person.",
        firstControls: "The first person may set the direction quickly; checking in can help keep both perspectives in view.",
        secondControls: "The second person may tend to lead, so respecting each other’s choices is especially helpful.",
        scoreTitle: "Compatibility Score and Summary",
        complementTitle: "Element Balance",
        cardsTitle: "Compatibility by Area",
        adviceTitle: "A Note for the Relationship",
        communicationTitle: "Communication and Temperament",
        affectionTitle: "Love and Affection",
        friendshipTitle: "Friendship and Trust",
        cooperationTitle: "Work and Daily Life",
        communication: "Shared standards can create understanding, but avoid assuming you always think alike. Ask directly when something is unclear.",
        affection: "In close relationships, notice each other’s communication styles and expectations, and share what you need clearly.",
        cooperation: "Shared elements can point to familiar areas for teamwork. Divide roles around each person’s strengths and use a plan to support weaker areas.",
        complement: "Treat the element balance as a reference. In daily life, it matters most to recognize and share each other’s strengths.",
        advice: "When you disagree, ask what the other person means instead of guessing. Short check-ins about plans and expectations can prevent small misunderstandings.",
        disclaimer: "The score and reading summarize the two day masters and element distributions for reference. They do not determine the outcome of a relationship."
      },
      mindset: { title: "Mindset & Triggers", description: "A self-reflection report combining four quick choices with your Saju temperament.", intro: "This report uses your Saju strengths and element balance to describe how you think, the kinds of work that may interest you, and the environments where you may work comfortably.", q1Title: "1. When handling a task, I tend to", plan: "Make a plan and follow a routine", flow: "Improvise and become absorbed in the moment", bigPicture: "Start with the big picture and ideas", details: "Focus on what is real and the small details", stylePlan: "Plan the steps and follow through", styleFlow: "Get absorbed and adjust as I go", styleBigPicture: "Start with ideas and the big picture", styleDetails: "Check the facts and small details first", styleWithdraw: "Get quiet and sort things out alone", styleAnalyze: "Look for causes and practical solutions", styleBurst: "Let feelings out after holding them in", styleWork: "Focus on tasks to work through it", styleAlone: "Recharge with quiet, deep focus", stylePeople: "Recharge around other people", styleRecognition: "Feel energized by appreciation", q2Title: "2. Under stress, I tend to", withdraw: "Go quiet and keep some distance", analyze: "Analyze the cause logically", burst: "Hold it in, then express it all at once", work: "Put even more focus into work", q3Title: "3. I recharge when I", q4Title: "4. When making an important decision, I", evidence: "Check the facts and evidence first", feelings: "Consider how I feel and how others may feel", act: "Choose a direction and act quickly", wait: "Keep options open and see how things unfold", styleEvidence: "Check the facts and evidence", styleFeelings: "Consider my feelings and other people", styleAct: "Choose a direction and act", styleWait: "Keep options open a little longer", alone: "Explore something deeply on my own", people: "Spend time with people", recognition: "Feel that my effort is recognized", typeBase: "Reflective Explorer", answerPrompt: "Your reflection becomes more specific as you answer.", defenseBase: "Under stress, you may set a high bar and keep pushing until you feel worn out.", tipBase: "Keep just one task for now, then take five minutes to pause and breathe.", choosePrompt: "Choose one option for all four questions to see a reflection with your Saju temperament.", summaryTitle: "A possible personality pattern", stressTitle: "Stress response and a practical tip", bigFiveTitle: "Estimated Big Five profile", opennessNote: "How open you are to new ideas and trying new things", conscientiousnessNote: "How you plan, take responsibility, and follow through", extraversionNote: "How much you recharge through people and activities", agreeablenessNote: "How readily you listen, empathize, and work with others", neuroticismNote: "How strongly worry and stress affect you", estimateNote: "A reflection estimate based on your answers and element balance.", typeAlone: "Independent Explorer", typePeople: "People-Centered Coordinator", typeRecognition: "Motivated Builder", jLike: "Planning-oriented (J-like tendency)", pLike: "Flexible-flow (P-like tendency)", defenseWithdraw: "When stressed, you may go quiet and try to sort it out alone.", defenseAnalyze: "You may spend a long time tracing the cause and thinking it through.", defenseBurst: "You may hold things in until your feelings come out all at once.", defenseWork: "You may keep working and put off taking a break.", tipWithdraw: "Tell someone you trust one thing you need right now.", tipAnalyze: "Give the analysis ten minutes, then choose one small next step.", tipBurst: "Step away for five minutes before replying, then write one clear sentence.", tipWork: "After one task, take five minutes off and set a time to stop for the day.", openness: "Openness", conscientiousness: "Conscientiousness", extraversion: "Extraversion", agreeableness: "Agreeableness", neuroticism: "Emotional sensitivity", clash: "Chung (clash)", punishment: "Punishment (刑)", wonjin: "Wonjin (friction)", noBranchSignal: "No notable branch interaction detected", mbtiLike: "MBTI-like tendency: {style}", disclaimer: "This report blends traditional Saju with concepts from modern psychology (Big Five, MBTI, defense mechanisms) for self-reflection and entertainment." },
      career: { title: "Strengths & Career", description: "Explore how to use your Saju temperament at work.", intro: "This report uses your Saju strengths and element balance to describe how you think, the kinds of work that may interest you, and the environments where you may work comfortably.", roleTitle: "Best-Fit Role", strengthTitle: "Core Work Strengths · Gallup-Style Keywords", intelligenceTitle: "Multiple Intelligences · Ways You Think", interestTitle: "Best-Fit Roles", recommendedCareersTitle: "Recommended Careers", strongestTenGodTag: "Leading Ten God", environmentTitle: "Work Environment · Lucky Booster", booster: { wood: "A place to learn and grow (add a little more wood)", fire: "A lively place to share and express (add a little more fire)", earth: "A steady place with a comfortable rhythm (add a little more earth)", metal: "A clear and organized place (add a little more metal)", water: "A flexible place with room to rest (add a little more water)" }, practiceLabel: "Try this today", practice: { wood: "Keep a plant or wood item nearby, plan or study in the morning, and take an easy walk.", fire: "Use bright light or sunlight, add a warm color, and say your ideas out loud.", earth: "Keep a steady routine, tidy your desk, and make time for a warm drink or meal.", metal: "Clear extra clutter, write down your priorities, and add a white or metal item.", water: "Set quiet focus time, drink enough water, and add a navy or black item." }, gyeokgukTag: "Gyeokguk reference", geonrokLabel: "Geonrok structure", yanginLabel: "Yangin structure", tenGodTag: "Ten-God reference", yongshinTag: "Balancing element reference", disclaimer: "This report blends traditional Saju with concepts from modern psychology (strengths, multiple intelligences, career interests) for self-reflection and entertainment.", done: "Done", tips: { wood: "Choose a setting with room to learn and test small ideas; grow plans one step at a time.", fire: "Look for movement, daylight, and quick feedback; break goals into short, visible wins.", earth: "Create a steady routine and clear schedule, then finish work in manageable pieces.", metal: "Set clear standards and priorities, and reduce distractions that interrupt focused work.", water: "Leave quiet space to think, organize information, and focus on one or two priorities." }, profiles: { maker: { role: "Builder / Creator", strengths: "Turn ideas into things|Express and persuade|Finish what you start", intelligences: "Linguistic|Spatial", interests: "Creative|Use your own ideas and make something original|Practical|Work with your hands and see what you have made", examples: "Marketing and advertising, video and media, sales and PR, content strategy and production" }, operator: { role: "Operator", strengths: "Allocate resources|Manage execution|Spot opportunities", intelligences: "Logical-mathematical|Interpersonal", interests: "Enterprising|Set goals and guide people and projects|Practical|Work with your hands and see what you have made", examples: "Business operations, sales planning, project management, customer or partner operations" }, manager: { role: "Manager", strengths: "Set clear standards|Coordinate and own outcomes|Execute consistently", intelligences: "Interpersonal|Intrapersonal", interests: "Social|Help people, teach, and share ideas|Enterprising|Set goals and guide people and projects", examples: "Team leadership, organization, people development, quality and process management" }, analyst: { role: "Analyst", strengths: "Organize information|Find root causes|Learn in depth", intelligences: "Logical-mathematical|Linguistic", interests: "Investigative|Look for causes and explore questions deeply|Organized|Follow clear steps and keep details in order", examples: "Research, data analysis, strategy support, document and policy review" }, solo: { role: "Independent Player", strengths: "Self-direction|Try things quickly|Offer a distinct point of view", intelligences: "Intrapersonal|Spatial", interests: "Practical|Work with your hands and see what you have made|Creative|Use your own ideas and make something original", examples: "Freelance expertise, solo business, field specialist work, independent projects" } } },
      today: {
        title: "Today's Fortune",
        description: "Explore the flow of your day based on your birth details.",
        resultTitle: "{name}'s Daily Fortune",
        dayPillar: "Day pillar {pillar}",
        dayElements: "Today's elements: {stem} and {branch}",
        userElement: "Day master {stem} / {element}",
        categoriesTitle: "Today's Fortune by Area",
        luckyTitle: "Lucky Highlights",
        adviceTitle: "A Note for Today",
        categoryMoney: "Money",
        categoryPeople: "Relationships",
        categoryWork: "Work and Study",
        categoryHealth: "Health and Well-being",
        stars: "{score} pts",
        luckyColor: "Lucky color",
        luckyObject: "Lucky item",
        luckyNumber: "Lucky number",
        luckyTime: "Favorable time",
        colors: { 목: "Green", 화: "Warm orange", 토: "Beige", 금: "White", 수: "Navy" },
        objects: { 목: "Small potted plant", 화: "Handkerchief", 토: "Notebook", 금: "Metal pen", 수: "Tumbler" },
        hour0: "7–9 AM",
        hour1: "9–11 AM",
        hour2: "11 AM–1 PM",
        hour3: "1–3 PM",
        hour4: "3–5 PM",
        hour5: "5–7 PM",
        hour6: "7–9 PM",
        summary: { same: "A familiar rhythm can help you make steady progress today.", fromSupports: "A good day to share support and open up new opportunities.", toSupports: "Taking the first step can help today’s momentum grow.", fromControls: "A gentler pace and clear priorities can make today easier.", toControls: "Clear standards can help you make the most of change." },
        relations: { same: "Today’s energy follows a rhythm similar to your day master.", fromSupports: "Today’s energy supports and strengthens your day master.", toSupports: "Your energy can help guide the flow of the day.", fromControls: "Outside pressures may feel stronger, so adjusting your pace can help.", toControls: "A clear sense of your priorities can help you handle change." },
        overview: "Today’s day pillar is {pillar}. {relation} Take care of important tasks in the morning and coordinate with others in the afternoon. {timeNote} This is a light reading of the day ahead.",
        timeKnown: "The reading includes all eight pillars, including your birth hour.",
        timeUnknown: "Your birth hour is unknown, so the reading uses six pillars.",
        moneyLow: "Focus on essential purchases before considering impulse buys.",
        moneyHigh: "Comparing prices and terms can help you make a smart purchase.",
        moneyNormal: "Track small expenses to help stay within your budget.",
        moneyFinish: "Double-check large payments and commitments.",
        peopleSupport: "A kind gesture may lead to a warm conversation.",
        peopleCaution: "Check what someone means before reacting to avoid misunderstandings.",
        peopleOther: "A friendly check-in and attentive listening can put others at ease.",
        peopleFinish: "Share what you need with people close to you, honestly and gently.",
        workLow: "Focus on finishing current tasks before adding new ones.",
        workHigh: "It may be a good time to share an idea or try a new approach.",
        workNormal: "Narrowing your focus to one or two priorities can help you concentrate.",
        workFinish: "Review the details once more before submitting or sharing your work.",
        healthLow: "Make a point of drinking water and taking breaks.",
        healthKnown: "A good balance of activity and rest can help you keep a steady rhythm.",
        healthUnknown: "Since your birth time is unknown, leave room in your schedule and listen to your body.",
        healthFinish: "Ease tension with a light stretch or walk.",
        advice: "Use the relationship between today’s pillar {pillar} and your day master {stem} as a prompt. Finish your most important task before taking on more.",
        disclaimer: "This light reading is based on today’s calculated day pillar and a simplified comparison with your chart."
      },
      saju: {
        title: "Traditional Saju",
        titleHelper: "Saju reads your birth year, month, day and hour as four pillars — a map of your nature and life flow.",
        dayPillarHelper: "This pillar is you.",
        elementsHelper: "Five energies. Balance is harmony.",
        robWealthHelper: "Shared money, not theft.",
        description: "Enter your birth details to explore your natural energy and tendencies.",
        resultTitle: "{name}'s Saju Chart",
        yearPillar: "Year",
        monthPillar: "Month",
        dayPillar: "Day",
        hourPillar: "Hour",
        dayMaster: "Day master",
        elementsLabel: "Five elements",
        converted: "Lunar date converted to solar date: {date}.",
        elementDistribution: "Element Balance",
        core: "Key Traits · {pillar}",
        detailed: "Detailed Readings by Area",
        personality: "Personality and Relationships",
        career: "Career and Finances",
        romance: "Love and Compatibility",
        health: "Health and Well-being",
        detailSignature: "This reading is based on your most frequent Ten God: {tenGod}.",
        detailDayPillar: "Based on day pillar {day}",
        detailFirstImpression: "First impression",
        detailStrength: "Where you shine with people",
        detailFriction: "Where tension can build",
        detailFields: "Strong-fit fields",
        detailMoney: "How money tends to build",
        detailCaution: "Where money can leak",
        detailPartner: "Partner you tend to like",
        detailPace: "Relationship style",
        detailTurningPoint: "Key to easing conflict",
        detailPattern: "Energy pattern",
        detailRecovery: "Recovery focus",
        details: {
          personality: { headline: { wood: "Gentle on the surface, with a clear inner standard and a growth drive", fire: "Expressive, quick to respond, and often the one who lifts the room", earth: "A steady center who builds trust before making a move", metal: "Clear boundaries upfront and high standards underneath", water: "A quiet observer who spots the point others miss" }, firstImpression: { wood: "People often see you as approachable and good at finding potential.", fire: "You come across as candid, lively, and able to energize a group.", earth: "You seem calm and dependable, someone others can trust with responsibility.", metal: "You appear composed, capable, and quick to notice what is missing.", water: "Even when quiet, you seem perceptive and tuned in to the room." }, strength: { wood: "You are strongest when helping people or ideas grow. The month pillar {month} and its Ten God, {tenGod}, add context to how that plays out at work and in relationships.", fire: "Your presence sharpens when you turn ideas into words and visible work. The month pillar {month} and its Ten God, {tenGod}, add context to your work style.", earth: "You build trust by organizing loose ends and keeping promises. The month pillar {month} and its Ten God, {tenGod}, add context to your role in the wider world.", metal: "Your skill is clearest when setting standards and improving quality. The month pillar {month} and its Ten God, {tenGod}, add context to how you pursue results.", water: "You shine when connecting information and people. The month pillar {month} and its Ten God, {tenGod}, add context to how you respond to the world." }, friction: { wood: "Once you see the right direction, you may move faster than others can follow. Check their pace before pushing for a decision.", fire: "You may hold frustration in and then let it out all at once, or sound sharper than intended. Separate one issue at a time when emotions run hot.", earth: "You can keep accommodating until disappointment builds and you shut down. Raise small concerns early to protect trust.", metal: "A precise correction can sound like a personal judgment. Acknowledge intent first, then name what should change.", water: "You may spend too long reading between the lines and miss the moment to speak. A short, direct question is often the quickest answer." } },
          career: { headline: { wood: "A growth-led money style that turns people and ideas into durable value", fire: "Project-led earnings powered by expression and momentum", earth: "A practical wealth style built by laying solid foundations and holding cash steadily", metal: "A specialist path that turns expertise and accuracy into higher value", water: "A planning and trade-oriented path that connects information with opportunity" }, fields: { wood: "Consider education and talent development, brand or product planning, publishing and content, or sustainability and landscaping.", fire: "Marketing and advertising, video and media, sales and PR, or events and entertainment reward visible results and quick execution.", earth: "Operations and accounting, real estate and construction, logistics and procurement, or public and social services suit resource management.", metal: "Engineering and IT, data and quality control, finance and accounting, or legal and precision manufacturing reward expertise and standards.", water: "Research and strategy, trade and distribution, counseling, or travel and logistics use information to connect people and resources." }, money: { wood: "A steady-growth model fits: build loyal clients, education, or a brand over time. The month pillar {month} and Ten God {tenGod} point to the social role you can turn into repeatable income.", fire: "Project fees, sales, or performance-based pay can fit when results are visible. Repeatable wins are safer than betting on one big break.", earth: "Stable income and gradual accumulation are strengths. Long-term asset or operations management can make cash flow more resilient.", metal: "A specialist model fits: raise your rate through credentials, technical skill, or analysis. A clear portfolio and scope of responsibility matter.", water: "Planning or business built on information gaps and networks may suit you. Wider partners and channels bring opportunity, but also volatility." }, caution: { wood: "Do not let friendship replace a clear partnership agreement or scale a team before the plan is funded. Set roles, ownership, and settlement terms first.", fire: "Impulse investing when excited and adding fixed costs before sales are proven can drain money. Be wary of guarantees and short-term leverage.", earth: "Avoid tying too much money to one asset just because it seems safe, and think carefully before guaranteeing someone else’s debt. Keep liquidity.", metal: "Confidence in a familiar field can lead to concentrated bets. Check contract, tax, and liability terms, and draw a firm line around guarantees.", water: "Fast information can make unverified investments or partnership pitches feel compelling. Avoid unclear high-return promises, joint guarantees, and excessive leverage." } },
          romance: { headline: { wood: "You do best in love when you grow together and respect each other’s pace.", fire: "When interest sparks, you tend to show it directly and quickly.", earth: "You look for trust through steady actions more than big words.", metal: "You open up where respect and commitments are clear.", water: "You get close after finding depth in conversation and emotional safety." }, partner: { wood: "You are drawn to someone with their own direction who supports each other’s ambitions.", fire: "A responsive, expressive person who enjoys doing things together can be a strong match.", earth: "Reliability and a grounded approach to everyday life matter to you.", metal: "You prefer someone responsible whose words line up with their actions.", water: "A thoughtful conversationalist who also respects time alone feels comfortable." }, pace: { wood: "Curiosity can bring quick closeness; lasting well means leaving room for each person to grow.", fire: "Your feelings can move fast. Expression is a strength, and giving the other person time to respond protects the bond.", earth: "You build closeness slowly through shared routines, then tend to stay committed once sure.", metal: "You observe carefully and need trust before going deep. Waiting for perfect conditions can delay a good connection.", water: "You need conversation and emotional exchange to build. Say what you want instead of only interpreting signals." }, turningPoint: { wood: "Do not let one person set the growth agenda for both. Agree on a pace for important choices.", fire: "Avoid rushing a reply or forcing a conclusion during an argument. Cool down, then separate facts from feelings.", earth: "If you only endure, your partner may not know there is a problem. Name a specific hurt early and ask for a concrete change.", metal: "Agree on what should change instead of scoring who was right. Keep standards focused on actions, not personal worth.", water: "Do not wait for your partner to guess. Ask directly and keep uncertainty from growing through assumptions." } },
          health: { headline: { wood: "With less Wood, make room for movement and flexibility before tension and stagnation build.", fire: "With less Fire, pay attention to daytime movement and energy so you do not feel flat or chilled.", earth: "With less Earth, disrupted routines may also unsettle meals, digestion, and stamina.", metal: "With less Metal, notice dry environments, shallow breathing, and tension-related fatigue.", water: "With less Water, limited recovery time may show up first in fatigue and sleep rhythm." }, pattern: { wood: "In traditional element language, Wood is linked with flexibility and releasing tension. Notice stiffness after long sitting or a tendency to push too hard.", fire: "A weaker Fire theme is traditionally associated with low drive or feeling chilled and flat. If Fire is prominent, notice heat, restlessness, or tension that makes it hard to unwind.", earth: "Earth is used as a metaphor for meals, digestion, and daily rhythm. Notice skipped meals or energy dropping after overwork.", metal: "Metal is a traditional reference for breath, skin and dryness, and protective boundaries. Notice dry air or shallow breathing when tense.", water: "Water is a metaphor for rest, sleep, and stored energy. Notice whether sleep is light or tiredness lingers after rest." }, recovery: { wood: "Break up long periods in one position with gentle mobility and easy walks. If you have pain, follow professional guidance instead of forcing stretches.", fire: "Try a light daytime walk and reduce stimulation before bed. Seek medical advice if heat or palpitations persist.", earth: "Keep meal timing steady and leave recovery time after demanding days. If digestive discomfort repeats, seek advice instead of restricting food sharply.", metal: "Pay attention to room humidity and ventilation, and pause to breathe between screen or work sessions. Get persistent breathing or skin symptoms checked.", water: "Keep a regular sleep window and reduce late-night stimulation. Drink to thirst rather than forcing excess water, and get persistent fatigue checked." } }
        },
        distribution: "{elements} is the most prominent element, with {count} occurrences. Review the distribution of {lowElements} as well and make room for balance in daily life.",
        barCount: "{count} · {percent}%",
        coreText: "Consider your day pillar {day} as one traditional lens on your natural tendencies and balance.",
        currentYear: "Current {year} Outlook and Advice · {pillar}",
        currentAdvice: "Consider how this year’s pillar {pillar} and your day master {stem} interact as you set priorities and plan your schedule. Small, steady actions can be helpful.",
        tenGodsTitle: "Ten Gods by Pillar",
        tenGods: { "비견": "Peer", "겁재": "Rob Wealth", "식신": "Eating God", "상관": "Hurting Officer", "편재": "Indirect Wealth", "정재": "Direct Wealth", "편관": "Seven Killings", "정관": "Direct Officer", "편인": "Indirect Resource", "정인": "Direct Resource", "일간": "Day Master" },
        pillarYear: "Year",
        pillarMonth: "Month",
        pillarDay: "Day",
        pillarHour: "Hour",
        stemLabel: "Stem",
        branchLabel: "Branch",
        daeunTitle: "10-Year Luck Flow",
        daeunCount: "Luck cycle starts at age {age}",
        forward: "Forward",
        reverse: "Reverse",
        currentLuck: "Current cycle",
        ageRange: "Age {start}–{end}",
        luckNoGender: "Enter a gender to calculate the traditional luck cycle.",
        yearlyTitle: "Yearly Luck · Next 5 Years",
        yearlyLine: "{year} · {pillar} · {tenGod}",
        samjaeTitle: "Three Calamities This Year",
        samjaeYears: "Three-year period: {years}",
        samjaeEntering: "Entering · Year 1",
        samjaePressing: "Peak · Year 2",
        samjaeExiting: "Leaving · Year 3",
        samjaeNone: "This year is outside your Three Calamities period.",
        starsTitle: "Key Stars & Nobleman",
        starNobleman: "Helpful People",
        starPeach: "Social Spark",
        starTravel: "Movement & Change Energy",
        starCanopy: "Deep Focus Mode",
        starExplainNobleman: "A traditional sign linked with support and useful opportunities.",
        starExplainPeach: "A light note about charm and social connection.",
        starExplainTravel: "A traditional sign linked with movement and change.",
        starExplainCanopy: "A quiet focus for learning, reflection, and creative work.",
        starYes: "Present · {branches}",
        starNo: "No special influences — a steady chart.",
        gyeokgukTitle: "Gyeokguk from the Month Branch",
        geonrokLabel: "Month Branch Peer · Jianlu (建祿格)",
        yanginLabel: "Yang Blade · Yangren (羊刃格)",
        gyeokgukTenGod: "Month-branch hidden-stem Ten God · {tenGod}",
        gyeokgukGods: { "비견": "Self-direction / Peer (Bi-gyeon)", "겁재": "Bold initiative / Rob Wealth (Geop-jae)", "식신": "Expression / Eating God (Sik-sin)", "상관": "Creativity / Hurting Officer (Sang-gwan)", "편재": "Opportunity / Indirect Wealth (Pyeon-jae)", "정재": "Stability / Direct Wealth (Jeong-jae)", "편관": "Seven Killings / Drive (Pyeon-gwan)", "정관": "Direct Officer / Order (Jeong-gwan)", "편인": "Insight / Indirect Resource (Pyeon-in)", "정인": "Support / Direct Resource (Jeong-in)" },
        favorableTitle: "Helpful Element to Balance",
        favorableElement: "Most Lacking Element · {element}",
        favorableNote: "The least represented element in this chart; a practical area to gently balance in daily life.",
        favorableColor: "Lucky Color",
        favorableDirection: "Lucky Direction",
        favorableNumbers: "Lucky Number",
        favorableTip: "Small practice",
        favorableValues: { wood: "Green", fire: "Red and orange", earth: "Yellow and beige", metal: "White and gray", water: "Black and navy" },
        directions: { wood: "East", fire: "South", earth: "Center and southwest", metal: "West", water: "North" },
        numbers: { wood: "3, 8", fire: "2, 7", earth: "5, 10", metal: "4, 9", water: "1, 6" },
        tips: { wood: "Start a small learning habit and grow your plans one step at a time.", fire: "Add a little daylight and movement, and make time for warm conversation.", earth: "Tidy your space and schedule, then keep a steady routine.", metal: "Clear clutter and tasks so your priorities are easier to see.", water: "Pause to write down your thoughts, rest, and drink some water." },
        currentAge: "Current age: {age}",
        yearFlow: { "비견": "Balance initiative with cooperation this year.", "겁재": "Manage competition and spending with care.", "식신": "Steady expression and effort may bring useful progress.", "상관": "Refine new ideas thoughtfully before acting.", "편재": "Check the terms before pursuing opportunities and resources.", "정재": "Build stability through planning and consistent steps.", "편관": "Adjust your pace and rest as responsibilities grow.", "정관": "Follow agreed processes and commitments steadily.", "편인": "Make room for learning and reflection.", "정인": "Turn support and knowledge into practical steps." },
        report: { roleTitle: "Your Natural Style & Best-Fit Role", roleTag: "Most frequent Ten God", geonrokLabel: "Geonrok structure", yanginLabel: "Yangin structure", roles: { wood: "Builder / Creator", fire: "Communicator / Starter", earth: "Steady Operator", metal: "Analyst / Quality Builder", water: "Strategist / Connector" }, roleNotes: { wood: "You are at your best when you can grow an idea into something useful.", fire: "You do well when you can share ideas, connect people, and get things moving.", earth: "You shine when you bring order, steady effort, and follow-through.", metal: "You do well when clear standards and careful problem-solving matter.", water: "You shine when you can spot patterns and connect information or people." }, roleCautions: { wood: "A rigid setting with no room to learn or improve may wear you down.", fire: "A quiet role with little feedback or room to contribute may drain your energy.", earth: "Constant last-minute changes without clear priorities may leave you overloaded.", metal: "Vague expectations and repeated rework can make it hard to focus.", water: "A nonstop pace with no time to think or recover can scatter your attention." }, balanceTitle: "Your 5-Element Balance", balanceTag: "Ohaeng", balanceSummary: "{strong} stands out, while {low} could use more room in your routine.", boosterTitle: "Helpful Element to Balance", boosterTag: "Element Balance", boosterLabel: "Most lacking: {element}", boosterTip: "This is the least represented element in your chart; consider adding a little of it to daily life: {tip}", superpowerTitle: "Your Natural Superpowers", superpowerTag: "Sipsin", mainWeapon: "Primary Strength", secondWeapon: "Core Trait", gods: { "일간": "Day Master", "비견": "Self-direction", "겁재": "Bold initiative", "식신": "Creative expression", "상관": "Original thinking", "편재": "Opportunity sense", "정재": "Steady wealth", "편관": "Decisive drive", "정관": "Reliable order", "편인": "Deep insight", "정인": "Supportive learning" }, godNotes: { "비견": "Peer energy supports independence, self-trust, and steady collaboration.", "겁재": "Bold initiative helps you act quickly and rally people around an opportunity.", "식신": "Creative output grows through patience, skill, and sharing what you make.", "상관": "Original thinking helps you question assumptions and express ideas clearly.", "편재": "Opportunity sense helps you connect people, resources, and practical openings.", "정재": "Consistent planning supports stable results and responsible use of resources.", "편관": "Drive and courage help you respond decisively under pressure.", "정관": "Clear standards and reliability build trust and orderly progress.", "편인": "Curiosity and insight help you learn deeply and notice unusual patterns.", "정인": "Supportive learning helps you develop knowledge and share it generously." }, secondaryFallback: "Only one distinct Ten God appears in this chart; continue building on this strength.", daeunTitle: "Your 10-Year Luck Phase", daeunTag: "Daeun", yearTitle: "This Year’s Luck", yearTag: "Seun", watchTitle: "Watch-Out Signals", watchTag: "Chung · Hyeong · Wonjin", watchChung: "Chung (Clash)", watchHyeong: "Hyeong (Punishment)", watchWonjin: "Wonjin (Friction)", watchInteractionLine: "{firstSource} {first} meets {secondSource} {second} in a {signal} interaction.", watchNoInteraction: "No clear interaction of this type was found among the natal chart, current 10-year pillar, and this year’s pillar.", watchSourceNatal: "Natal", watchSourceDaeun: "the current 10-year pillar", watchSourceAnnual: "this year’s pillar", starsTitle: "Special Luck Traits", starsTag: "Sinsal", psychTitle: "Personality & Work Snapshot", psychTag: "Psychology Bridge", workVibe: "Work Vibe", stressPattern: "Stress Pattern", bestEnvironment: "Best Environment", snapshot: { wood: ["Growth-minded builder", "May push ahead before others are ready", "Room to learn, improve, and test ideas"], fire: ["Expressive starter", "May take on too much when momentum is high", "Visible goals, warm feedback, and room to contribute"], earth: ["Steady organizer", "May carry too much without asking for help", "Clear priorities, reliable routines, and shared duties"], metal: ["Careful problem-solver", "May get stuck refining every detail", "Clear standards, focused time, and a practical checklist"], water: ["Thoughtful connector", "May overthink when there is no quiet time", "Space to reflect, useful information, and regular breaks"] } },
        note: "Year and month pillars follow solar-term boundaries; the day pillar follows midnight. Element counts use the principal stems and branches in the entered chart. This traditional reading is for reference and does not diagnose health or predict a certain future."
      }
    },
    explore: {
      weekly: { title: "Weekly Lucky Numbers", description: "See a playful set of numbers and themes for the week.", scoreHigh: "A light check of the week’s flow may be enjoyable.", scoreMid: "Keep expectations easy and enjoy the weekly theme.", scoreLow: "Treat this as a small bit of fun, not a prediction.", numbers: "Suggested numbers", bonus: "Bonus", refresh: "Draw another set", copy: "Copy numbers", keywords: "Lucky themes", points: "Weekly highlights", weekday: "Lucky day", time: "A relaxed moment this week", color: "Lucky color", direction: "Lucky direction", keyword1: "Fresh ideas", keyword2: "Steady growth", keyword3: "A simple plan", weekdayMonday: "Monday", weekdayTuesday: "Tuesday", weekdayWednesday: "Wednesday", weekdayThursday: "Thursday", weekdayFriday: "Friday", weekdaySaturday: "Saturday", weekdaySunday: "Sunday", directionEast: "East", directionSouth: "South", directionCenter: "Center (Southwest)", directionWest: "West", directionNorth: "North", tipWood: "Enjoy a small new experience within your budget.", tipFire: "Choose a comfortable amount and keep the activity light.", tipEarth: "Stay within the budget you set for yourself.", tipMetal: "Pick your numbers once and keep to your own criteria.", tipWater: "Treat the result as a small pleasure, not an expectation.", interpretation: "These numbers are a playful selection for the week. Lottery results are random, and no number set can predict or guarantee an outcome.", tip: "Enjoy the activity within a comfortable budget.", copied: "Numbers copied", copyFailed: "Could not copy. You can note the numbers manually.", week: "Week of {start} – {end}", hasChart: "Your birth chart is included as a personal reference.", noChart: "A balanced general profile is used." },
      bio: { title: "Biorhythm", description: "Take a light look at your physical, emotional, and intellectual rhythms.", today: "Today’s biorhythm", noBirth: "No birth date saved · Showing a general reference", score: "Daily balance", summaryHigh: "Your rhythms are flowing evenly. Keep a comfortable pace.", summaryMid: "A balanced mix of activity and rest can support your day.", summaryLow: "Save your energy and give important tasks extra time.", birthLine: "{date} · {time}", daysLine: "Calculated from {days} days between your birth date and today.", noBirthLine: "Add a birth date to see a personal rhythm.", chartTitle: "Three rhythms · 7 days before and after", before: "7 days earlier", todayLabel: "Today", after: "7 days ahead", keyword1: "Balanced pace", keyword2: "Listen to your body", keyword3: "Rest and focus", areas: "Today by rhythm", points: "Helpful ideas for today", physical: "Physical", emotional: "Emotional", intellectual: "Intellectual", statusHigh: "Peak", statusRising: "Rising", statusTransition: "Transition", statusRest: "Recovery", statusLow: "Low", advicePhysical: "Choose gentle movement that matches how your body feels, and leave time to rest.", adviceEmotional: "Make room for a calm conversation or a small activity you enjoy.", adviceIntellectual: "Break focused work into short steps and review important details.", bestPhysical: "A light walk or stretching", bestEmotional: "A relaxed conversation or hobby", bestIntellectual: "Reading or an organizing task", restTime: "A restorative time window", avoidBusy: "A packed schedule or late activities", avoidSeveral: "Trying to do many things at once", bestActivity: "Recommended activity", avoid: "Best to avoid", quickTip: "Quick tip for today", tip: "Plan both work and rest, and pay attention to how you feel.", disclaimer: "Biorhythm is for personal reflection and entertainment, not medical advice.", done: "Done" },
      zodiac: { title: "Daily Zodiac", description: "Choose a zodiac animal and explore a light reading for today.", yourSign: "Your sign", defaultSign: "Selected sign", birthYear: "Year of birth", noBirth: "General selection", score: "Daily score", summaryHigh: "A calm, steady approach can bring small wins today.", summaryMid: "Coordinate with others and look for practical progress.", summaryLow: "Slow down and begin with the most important task.", traits: "Today’s theme", areas: "Fortune by area", birthYears: "A note by birth year", points: "Lucky highlights", time: "Favorable time", color: "Lucky color", direction: "Lucky direction", activity: "Suggested action", physical: "Health and energy", health: "Health", money: "Money and finances", work: "Work and study", relationships: "Relationships", moneyText: "Review spending first, then look at promising options without rushing.", workText: "Set a priority and work through it one step at a time.", socialText: "Check in with others and make room for a thoughtful conversation.", healthText: "Take a short break and choose activity that suits your energy.", yearAdviceHigh: "Use what you have learned and check important choices carefully.", yearAdviceMid: "Review new options and begin with a manageable first step.", yearAdviceLow: "Organize your plans and leave room for flexibility.", keywords: "Today’s themes", disclaimer: "Zodiac readings are shared for light reflection and enjoyment.", done: "Done", signs: { rat: "Rat", ox: "Ox", tiger: "Tiger", rabbit: "Rabbit", dragon: "Dragon", snake: "Snake", horse: "Horse", goat: "Goat", monkey: "Monkey", rooster: "Rooster", dog: "Dog", pig: "Pig" }, qualities: { rat: "Observant and adaptable", ox: "Steady and dependable", tiger: "Courageous and motivated", rabbit: "Considerate and harmonious", dragon: "Confident and far-sighted", snake: "Insightful and thoughtful", horse: "Energetic and open", goat: "Warm and cooperative", monkey: "Witty and resourceful", rooster: "Precise and organized", dog: "Reliable and loyal", pig: "Generous and easygoing" }, keywordsBySign: { rat: "Adaptability · Small wins · Balance", ox: "Steady effort · Trust · Practicality", tiger: "New starts · Clear goals · Patience", rabbit: "Kind words · Connection · Balance", dragon: "Opportunity · Direction · Care", snake: "Careful review · Focus · Patience", horse: "Connection · Fresh energy · Balance", goat: "Cooperation · Self-care · Practical choices", monkey: "Flexible ideas · Creativity · Small wins", rooster: "Clear standards · Review · Follow-through", dog: "Trust · Warmth · Shared responsibility", pig: "Ease · Good company · Thoughtful choices" }, colors: { rat: "Deep navy", ox: "Beige", tiger: "Green", rabbit: "Soft pink", dragon: "Gold", snake: "Violet", horse: "Orange", goat: "Light green", monkey: "Sky blue", rooster: "White", dog: "Ochre", pig: "Deep green" }, directions: { rat: "North", ox: "Northeast", tiger: "Northeast", rabbit: "East", dragon: "Southeast", snake: "Southeast", horse: "South", goat: "Southwest", monkey: "Southwest", rooster: "West", dog: "Northwest", pig: "Northwest" }, activities: { rat: "Sort new information and set a priority.", ox: "Finish one task you have been putting off.", tiger: "Turn a plan into one small first step.", rabbit: "Share a kind greeting or a note of thanks.", dragon: "Break an important goal into clear steps.", snake: "Set aside quiet time for focused work.", horse: "Take a short walk or meet someone casually.", goat: "Share a task instead of carrying it alone.", monkey: "Write down an idea and try one practical step.", rooster: "Review a schedule or document for missing details.", dog: "Keep an important promise and share responsibilities.", pig: "Enjoy a relaxed meal or conversation with someone close." } },
      reflection: { title: "Today’s Reflection", description: "Pause for a short reading, a small lesson, and a question for today.", author: "A note for today", learnTitle: "A small lesson", practiceTitle: "Try this today", questionTitle: "A question for today", flowTitle: "Today at a glance", calmTime: "A restorative time", copy: "Copy quote", next: "Another reading", disclaimer: "A gentle prompt for reflection during your day.", done: "Done", copied: "Quote copied", copyFailed: "Could not copy the quote.", category1: "Mindset", category2: "Relationships", category3: "Learning", category4: "Rest", category5: "Daily life", quote1: "It is all right to move slowly, as long as you keep sight of the direction you want to go.", quote2: "Listening with care can sometimes be the kindest answer.", quote3: "One small curiosity can widen your view of the day.", quote4: "Pausing to catch your breath is also a way forward.", quote5: "Try to make today a day you can begin again, not a perfect one.", lesson1: "Your pace will vary from day to day. Notice what you can do now; even a small step gives the day meaning.", lesson2: "When you listen through to the end, a conversation can soften. Being present can matter as much as offering a solution.", lesson3: "You do not have to start something big. Looking up a word or noticing a familiar place differently can be a form of learning.", lesson4: "Rest helps you return with energy. A short pause or a stretch can give your thoughts room to settle.", lesson5: "Even when plans change, another choice remains. Finish one small task or take a brief rest to find your rhythm again.", point1: "Choose one essential task for today and give the rest some room.", point2: "Reflect back one thing you heard before offering advice.", point3: "Write down one question and spend a few minutes exploring it.", point4: "Leave a small open space between activities.", point5: "Choose one task you can start in five minutes.", question1: "What helped you feel a little more at ease today?", question2: "Whose story would you like to hear more carefully today?", question3: "What have you become curious about lately?", question4: "What kind of rest would help you today?", question5: "What small thing would you like to begin again?", check11: "Drink a glass of warm water", check12: "Recall one thing you appreciate", check13: "Rest your eyes from a screen for five minutes", check21: "Ask someone how they are doing", check22: "Share a brief note of thanks", check23: "Put your phone aside during one conversation", check31: "Look up one thing you are curious about", check32: "Write down one thing you learned", check33: "Notice something new in a familiar routine", check41: "Take a few slow breaths by a window", check42: "Gently stretch your shoulders and neck", check43: "Reduce screen time before bed", check51: "Finish one small task", check52: "Tidy one nearby space", check53: "Write down tomorrow’s first step", keyword1: "Calm pace", keyword2: "Small pause", keyword3: "Clear thoughts", keyword4: "Warm listening", keyword5: "Connection", keyword6: "Gentle conversation", keyword7: "Curiosity", keyword8: "Fresh perspective", keyword9: "Steady learning", keyword10: "Rest", keyword11: "Breathing room", keyword12: "Self-care", keyword13: "Begin again", keyword14: "Small wins", keyword15: "Balance" },
      auspicious: { title: "What Kind of Day Is Today?", description: "Choose a date to explore traditional calendar references.", today: "Find a Good Day", dateLabel: "Choose a date", lunarDate: "Lunar date", solarDate: "Solar date", dayPillar: "Day pillar", noHands: "A day without directional restrictions", regularDay: "General day", summaryHigh: "A calm day for organizing plans and setting a time to meet.", summaryMid: "A good flow for reviewing plans and making steady progress.", summaryLow: "Take your time and leave some flexibility in your schedule.", keywords: "Today’s themes", keyword1: "Flexible schedule", keyword2: "Steady progress", keyword3: "Careful planning", areas: "Suitability by purpose", points: "Traditional calendar notes", luckyTime: "Favorable time", avoidTime: "Time to leave open", direction: "Favorable direction", mindset: "A helpful approach", moving: "Moving and travel", documents: "Agreements and documents", meetings: "Meetings and plans", organizing: "Organizing and starting", good: "Favorable", fair: "Moderate", reference: "For reference", field0: "Leave enough time for travel and check what you need to bring.", field1: "Review dates and terms carefully before making a commitment.", field2: "A friendly conversation can help align expectations.", field3: "Organize your surroundings and begin with one manageable task.", tip1: "Leave extra time around important plans.", tip2: "Review the details and timing once more before deciding.", tip3: "A short list can make the next step feel clearer.", tip4: "Keep some open time so you can adjust if plans change.", disclaimer: "Traditional calendar references are for reflection and enjoyment.", done: "Done", directions: { East: "East", Southeast: "Southeast", South: "South", Southwest: "Southwest", West: "West", Northwest: "Northwest", North: "North", Northeast: "Northeast" } },
      dream: { title: "Dream Reading", description: "Enter a symbol you remember from a dream to explore its meaning.", inputLabel: "A word or symbol from your dream", placeholder: "For example: water, flower, or a road", search: "Explore this dream", resultTitle: "A reading for {word}", positive: "Positive theme", neutral: "Reflective theme", caution: "A moment to take care", score: "Reflection score", tag1: "Dream symbol", tag2: "Reflection", tag3: "Daily life", keywords: "Dream themes", categoryTitle: "Areas of life", money: "Money and opportunities", work: "Work and study", wellbeing: "Well-being", relationships: "Relationships", moneyText: "Notice new possibilities, and check the details before making a commitment.", workText: "Choose a clear priority and finish one task at a steady pace.", wellbeingText: "Give yourself time to rest and notice how you have been feeling.", relationshipsText: "Ask open questions and share your thoughts with care.", scenarios: "Ways to reflect on the scene", scene1: "The scene that stood out", scene2: "The feeling in the dream", scene3: "People and surroundings", scene4: "A useful next step", sceneText1: "Consider what this image brings to mind in your current life. A dream can reflect recent feelings and experiences.", sceneText2: "Recall whether you felt calm, curious, or uneasy, then connect that feeling to something happening now.", sceneText3: "Notice who or what was nearby and whether it resembles a relationship or situation you are thinking about.", sceneText4: "Use the dream as a prompt for reflection rather than a fixed prediction. Take one small, practical step if it feels helpful.", chartTitle: "Saju and the five elements", chartText: "Your saved birth chart is included as a traditional reflection prompt, not a forecast.", noChart: "No birth profile is saved, so this is a general symbolic reading.", actionTitle: "A gentle action for today", action: "Write down the feeling that stayed with you and consider what might help you feel settled today.", related: "Related themes", related1: "Reflection", related2: "Change", related3: "Relationships", related4: "Daily life", related5: "Emotions", disclaimer: "Dream symbols are offered as traditional reflection and entertainment.", done: "Done", symbols: { water: "Water", flower: "Flower", pig: "Pig", snake: "Snake", fire: "Fire", home: "Home", road: "Road", custom: "your dream symbol" } },
      tojeong: { title: "Tojeong Reading", description: "Explore a traditional overview of the year ahead.", headline: "{year} Tojeong Reading · Jeong-mi (Fire Goat)", birth: "Birth profile · {name} · {date} · Year {yearPillar} · Month {monthPillar} · Day {dayPillar} · Hour {hourPillar} · {time}", noBirth: "Birth profile · {name} · no birth chart available; this is a general reading for {year}.", timeUnknown: "Birth time not provided", overallTitle: "Year at a glance", gua: "{number} · {name}", guaUnavailable: "Gua details unavailable", high: "A year to grow opportunities through thoughtful preparation.", mid: "A steady year for strengthening your foundations and making measured changes.", low: "A balanced routine and careful review can support a steadier year.", yearSummary: "For 2027, Jeong-mi (Fire Goat) symbolism suggests a gentle, balanced pace: strengthen dependable foundations, work in harmony with others, and build progress steadily. Consider this a traditional reflection, not a fixed prediction.", personalSummary: "The gentle 2027 Jeong-mi (Fire Goat) theme and your chart’s {element} element are included as traditional personal references. Keep plans practical and review important choices carefully.", areas: "Fortune by area", monthly: "Monthly outlook", month: "Month {number}", monthKeywords: ["Planning", "Connection", "Focus", "Organizing", "Opportunity", "Balance", "Cooperation", "Review", "Transition", "Harvest", "Rest", "Completion"], monthAdvice: ["Set a small, clear goal and build from there.", "A friendly check-in can make cooperation easier.", "Choose an order for important tasks and follow it.", "Finish one postponed task at a time.", "Review the terms of a new offer before acting.", "Leave room in your schedule and check your energy.", "Agree on roles and expectations ahead of time.", "Review agreements and spending with care.", "Try one small change to a familiar routine.", "Notice what your steady effort has produced.", "Slow down and make time to recover.", "Review the year and choose a next step."], guidance: "Helpful approaches", guide1: "Break a larger goal into practical monthly steps, using your chart as a reflection prompt.", guide2: "When an opportunity appears, check the details and talk it through with someone you trust.", cautions: "Points to keep in mind", caution1: "Give urgent decisions or emotional spending a little time before committing.", caution2: "When life gets busy, share responsibilities and make room in your schedule.", disclaimer: "This traditional reading is for reflection and enjoyment, not a certain prediction.", done: "Done", theme1: "Planning", theme2: "Steady growth", theme3: "Careful choices", monthKeyword1: "Planning", monthKeyword2: "Connection", monthKeyword3: "Focus", monthKeyword4: "Organizing", monthKeyword5: "Opportunity", monthKeyword6: "Balance", monthKeyword7: "Cooperation", monthKeyword8: "Review", monthKeyword9: "Transition", monthKeyword10: "Harvest", monthKeyword11: "Rest", monthKeyword12: "Completion", monthAdvice1: "Set a small, clear goal and build from there.", monthAdvice2: "A friendly check-in can make cooperation easier.", monthAdvice3: "Choose an order for important tasks and follow it.", monthAdvice4: "Finish one postponed task at a time.", monthAdvice5: "Review the terms of a new offer before acting.", monthAdvice6: "Leave room in your schedule and check your energy.", monthAdvice7: "Agree on roles and expectations ahead of time.", monthAdvice8: "Review agreements and spending with care.", monthAdvice9: "Try one small change to a familiar routine.", monthAdvice10: "Notice what your steady effort has produced.", monthAdvice11: "Slow down and make time to recover.", monthAdvice12: "Review the year and choose a next step.", category0Title: "Money and Finances", category0Text: "Track income and spending, and review the terms and risks of any new offer.", category1Title: "Career and Work", category1Text: "Build on experience and divide plans into manageable steps. Clear roles can support collaboration.", category2Title: "Relationships and Home", category2Text: "Share expectations clearly. A brief check-in can help avoid misunderstandings.", category3Title: "Health and Well-being", category3Text: "Protect time for rest and sleep, and keep a routine you can sustain.", categories: [{ title: "Money and Finances", text: "Track income and spending, and review the terms and risks of any new offer." }, { title: "Career and Work", text: "Build on experience and divide plans into manageable steps. Clear roles can support collaboration." }, { title: "Relationships and Home", text: "Share expectations clearly. A brief check-in can help avoid misunderstandings." }, { title: "Health and Well-being", text: "Protect time for rest and sleep, and keep a routine you can sustain." }] },
      newYear: { title: "New Year Reading", description: "A traditional reading to help you reflect on the year ahead.", headline: "{year} New Year Reading · {pillar}", birth: "Birth profile · {name} · {date} · Year {yearPillar} · Month {monthPillar} · Day {dayPillar} · Hour {hourPillar} · {time}", noBirth: "Birth profile · {name} · no birth chart available; showing a general overview for the new year.", overview: "Year at a glance", high: "Steady effort may open the way to new opportunities.", mid: "A balanced year for practical changes and steady progress.", low: "Protect your foundations and adjust your pace for greater stability.", personal: "Your {element} element is included as a traditional personal reference.", general: "This is a general outlook based on traditional year symbols.", total: "{year} overview", areas: "Four areas for the year", quarters: "Quarterly outlook", q1: "Build a foundation", q2: "Connect and expand", q3: "Gather and organize", q4: "Restore and reset", spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter", advice1: "Set priorities and begin with a small preparation.", advice2: "Clarify roles and expectations as you explore collaboration.", advice3: "Review your progress and note what to improve.", advice4: "Adjust your pace and choose what to carry forward.", points: "Lucky highlights", color: "Lucky color", direction: "Lucky direction", season: "Season", habit: "Suggested habit", tag1: "Stability", tag2: "New year flow", tag3: "Steady pace", resolution: "A note for the new year", resolutionText: "Choose one practical goal and check in on your progress each month.", disclaimer: "Traditional symbols are shared for reflection and enjoyment, not as a certain prediction.", done: "Done", category0Title: "Money and Assets", category0Text: "Review spending and compare terms before making a major financial choice.", category1Title: "Career and Work", category1Text: "Use your experience to plan steady progress and define collaboration clearly.", category2Title: "Relationships", category2Text: "Make time for warm conversations and express expectations with care.", category3Title: "Health and Well-being", category3Text: "Keep a steady routine for rest, sleep, and sustainable activity.", quarter1: "Build a foundation", quarter2: "Connect and expand", quarter3: "Gather and organize", quarter4: "Restore and reset", season1: "Spring", season2: "Summer", season3: "Autumn", season4: "Winter", quarterAdvice1: "Set priorities and begin with a small preparation.", quarterAdvice2: "Clarify roles and expectations as you explore collaboration.", quarterAdvice3: "Review your progress and note what to improve.", quarterAdvice4: "Adjust your pace and choose what to carry forward.", categories: [{ title: "Money and Assets", text: "Review spending and compare terms before making a major financial choice." }, { title: "Career and Work", text: "Use your experience to plan steady progress and define collaboration clearly." }, { title: "Relationships", text: "Make time for warm conversations and express expectations with care." }, { title: "Health and Well-being", text: "Keep a steady routine for rest, sleep, and sustainable activity." }], colors: { 목: "Green tones", 화: "Warm orange", 토: "Beige and ochre", 금: "White and gray", 수: "Deep navy" }, directions: { 목: "East", 화: "South", 토: "Center (Southwest)", 금: "West", 수: "North" }, seasonsByElement: { 목: "Spring", 화: "Summer", 토: "Between seasons", 금: "Autumn", 수: "Winter" }, habits: { 목: "Write down three priorities each week.", 화: "Set aside a short screen-free break each day.", 토: "Review your schedule and spending once a week.", 금: "Choose tomorrow’s priorities at the end of each workday.", 수: "Leave a short break between activities." } }
    },
    home: {
      sectionTitle: "What will you explore today?",
      sectionSubtitle: "Choose a reading and take a gentle look at your day.",
      more: "View all　→",
      quickToday: "Today's Fortune",
      quickTodayDesc: "An overview of the day ahead",
      quickStrengths: "Strengths & Career",
      quickStrengthsDesc: "Saju × strengths & best-fit work",
      quickMindset: "Mindset & Triggers",
      quickMindsetDesc: "Saju × personality & stress habits",
      quickTarot: "Daily Tarot",
      quickTarotDesc: "Choose the card that draws you in",
      quickCompatibility: "Compatibility",
      quickCompatibilityDesc: "Friends · Dating · Couples",
      quickSaju: "Traditional Saju",
      quickSajuDesc: "Your natural energy and traits",
      dailyTitle: "Your Day at a Glance",
      dailyPillar: "Day pillar {pillar} · Today’s energy",
      summary: {
        same: "A familiar rhythm can help you make steady progress today.",
        fromSupports: "A good day to share support and open up new opportunities.",
        toSupports: "Taking the first step can help today’s momentum grow.",
        fromControls: "A gentler pace and clear priorities can make today easier.",
        toControls: "Clear standards can help you make the most of change."
      },
      relation: {
        same: "Today’s energy follows a rhythm similar to your day master.",
        fromSupports: "Today’s energy supports and strengthens your day master.",
        toSupports: "Your energy can help guide the flow of the day.",
        fromControls: "Outside pressures may feel stronger, so adjusting your pace can help.",
        toControls: "A clear sense of your priorities can help you handle change."
      },
      overviewTemplate: "Today’s day pillar is {pillar}. {relation} Take care of important tasks in the morning and coordinate with others in the afternoon. {timeNote} This is a light reading of the day ahead.",
      timeKnown: "The reading includes all eight pillars, including your birth hour.",
      timeUnknown: "Your birth hour is unknown, so the reading uses six pillars.",
      dailySummary: "A good day to take things in slowly.",
      dailyOverview: "Take time to listen to those around you. A thoughtful choice can lead to a good outcome.",
      noteLabel: "DAILY NOTE",
      noteTitle: "A Note for Today",
      noteText: "With a little room to breathe, paths you could not see may slowly come into view.",
      noteSave: "☆ Save this note",
      noteSaved: "Saved today’s note",
      exploreTitle: "Explore Readings",
      exploreSubtitle: "Find a little guidance for what matters to you",
      weekly: "Weekly Lucky Numbers",
      weeklyDesc: "A lucky set for the week",
      dream: "Dream Reading",
      dreamDesc: "Explore symbols from your dream",
      tojeong: "Tojeong Reading",
      tojeongDesc: "A look at the year ahead",
      newYear: "New Year Reading",
      newYearDesc: "A reading to welcome the new year",
      bio: "Biorhythm",
      bioDesc: "A look at your energy today",
      zodiac: "Daily Zodiac",
      zodiacDesc: "A reading based on your zodiac sign",
      reading: "Today’s Reflection",
      readingDesc: "A good thought and a small lesson",
      calendar: "What Kind of Day Is Today?",
      calendarDesc: "Explore favorable dates",
      footerTitle: "Fortune Secret · A little guidance for today",
      footerNote: "Fortune readings are for light reference and enjoyment."
    },
    exploreLauncher: {
      title: "Explore Readings",
      subtitle: "Choose a reading to get started.",
      items: { today: "Today's Fortune", saju: "Traditional Saju", compat: "Traditional Compatibility", tarot: "Today's Tarot", dream: "Dream Meaning", weekly: "Weekly Lucky Numbers", tojeong: "2027 Tojeong Reading", year: "2027 New Year Reading", bio: "Biorhythm", zodiac: "Daily Zodiac", reading: "Today's Reflection", calendar: "Auspicious Days" }
    },
    shareCard: { save: "Save image", share: "Share", compatibility: "Compatibility Card", today: "Today's Fortune", zodiac: "Daily Zodiac Fortune", score: "Compatibility", points: "pts", luckyColor: "Lucky color", luckyNumber: "Lucky number", todayEnergy: "Today's score", watermark: "Fortune Secret | ifortuneguide.com", shareText: "Fortune Secret result card", saved: "The card was saved.", fallback: "The card was saved and the link was copied.", failed: "Could not create the card. Please try again." },
    install: {
      button: "Install App",
      title: "Install Fortune Secret",
      subtitle: "Add it to your home screen and use it like an app.",
      ios: "Tap the Share button at the bottom of Safari, then select 'Add to Home Screen' to install this app.",
      other: "Open your browser menu and select 'Install app' or 'Add to Home screen'.",
      done: "Done"
    }
  };

  // src/i18n/index.js
  var dictionaries = { ko: ko_default, en: en_default };
  var STORAGE_KEY = "unse_lang";
  var listeners = /* @__PURE__ */ new Set();
  function readInitialLanguage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored && Object.hasOwn(dictionaries, stored) ? stored : "ko";
    } catch {
      return "ko";
    }
  }
  var currentLanguage = readInitialLanguage();
  function getLanguage() {
    return currentLanguage;
  }
  function t(key, params = {}) {
    const value = key.split(".").reduce((entry, part) => entry?.[part], dictionaries[currentLanguage]);
    return typeof value === "string" ? value.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`) : key;
  }
  function setLanguage(language) {
    if (!Object.hasOwn(dictionaries, language) || language === currentLanguage) return currentLanguage;
    currentLanguage = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
    }
    for (const listener of listeners) listener(currentLanguage);
    return currentLanguage;
  }
  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
  return __toCommonJS(browser_exports);
})();
