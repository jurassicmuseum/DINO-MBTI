let index = 0;
let shuffledQuestions = [];

let score = {
  E: 0, I: 0, S: 0, N: 0,
  T: 0, F: 0, J: 0, P: 0
};

// 질문 데이터는 그대로 유지 (중략 - 기존 질문 데이터 사용)
const questions = [
  /* 질문 데이터들... */
  { q: "공룡이 된 당신!\n새로운 영역에 처음 도착했을 때 행동은?", answers: [{ text: "주변 공룡들에게 먼저 인사한다", value: "E", weight: 3 }, { text: "관찰하며 분위기 파악", value: "E", weight: 1 }, { text: "차분히 정착할 곳 찾기", value: "I", weight: 1 }, { text: "다른 공룡과 거리를 두고 혼자 있는다", value: "I", weight: 3 }], type: "EI", icon: "🗺️" },
  { q: "하루 일과가 끝난 저녁, 당신의 모습은?", answers: [{ text: "동료들과 저녁식사를 하며 수다 떨기", value: "E", weight: 3 }, { text: "친한 친구 1-2명과 대화", value: "E", weight: 1 }, { text: "조용히 혼자서 하루를 되돌아본다", value: "I", weight: 1 }, { text: "홀로 즐기는 힐링저녁시간", value: "I", weight: 3 }], type: "EI", icon: "🌙" },
  { q: "공룡이 되어 사냥에 성공했다! 당신의 행동은?", answers: [{ text: "무리 전체와 축하 파티", value: "E", weight: 3 }, { text: "가까운 이웃과 나눠먹기", value: "E", weight: 1 }, { text: "필요한 만큼만 먹고 쉰다", value: "I", weight: 1 }, { text: "나홀로 파티~!", value: "I", weight: 3 }], type: "EI", icon: "🍖" },
  { q: "무리 생활이 부담스러울 때 당신은?", answers: [{ text: "그래도 무리가 좋다", value: "E", weight: 3 }, { text: "가끔은 답답하지만 적응함", value: "E", weight: 1 }, { text: "단독 행동 시간이 필요하다", value: "I", weight: 1 }, { text: "그냥 홀로 지내고 싶다", value: "I", weight: 3 }], type: "EI", icon: "🦕" },
  { q: "여행을 마치고 집에 돌아왔을 때 당신은?", answers: [{ text: "바로 여행담 공유", value: "E", weight: 3 }, { text: "먼저 쉬고 나중에 말함", value: "E", weight: 1 }, { text: "조용히 짐 정리하며 쉰다", value: "I", weight: 1 }, { text: "당분간 아무데도 안감", value: "I", weight: 3 }], type: "EI", icon: "🏠" },
  { q: "먹이를 찾을 때 당신의 방식은?", answers: [{ text: "검증된 방법만 반복", value: "S", weight: 3 }, { text: "주로 익숙한 방법 사용", value: "S", weight: 1 }, { text: "새로운 방법 시도", value: "N", weight: 1 }, { text: "늘 색다른 실험", value: "N", weight: 3 }], type: "SN", icon: "🔍" },
  { q: "공룡이 된 당신! 둥지를 만들 때 중요한 것은?", answers: [{ text: "튼튼하고 실용적인 구조", value: "S", weight: 3 }, { text: "현재 편한 형태", value: "S", weight: 1 }, { text: "리모델링할 여지를 남김", value: "N", weight: 1 }, { text: "독특하고 창의적인 디자인", value: "N", weight: 3 }], type: "SN", icon: "🪹" },
  { q: "공룡이 된 당신! 새로운 장소를 발견했다!", answers: [{ text: "지형과 위험 요소 체크", value: "S", weight: 3 }, { text: "실용적인 정보를 수집", value: "S", weight: 1 }, { text: "여기서 할 일을 생각해본다", value: "N", weight: 1 }, { text: "위험한게 있다면? 하고 상상해본다", value: "N", weight: 3 }], type: "SN", icon: "🌋" },
  { q: "동료가 새 아이디어를 낼 때 당신은?", answers: [{ text: "구체적 방법부터 질문", value: "S", weight: 3 }, { text: "현실성을 먼저 검토", value: "S", weight: 1 }, { text: "재미있겠다고 반응", value: "N", weight: 1 }, { text: "더 크게 확장해본다", value: "N", weight: 3 }], type: "SN", icon: "💡" },
  { q: "사냥 실패 후 분석할 때?", answers: [{ text: "어느 단계가 잘못됐는지 파악", value: "S", weight: 3 }, { text: "구체적 실수 원인 파악", value: "S", weight: 1 }, { text: "다음 전략을 구상", value: "N", weight: 1 }, { text: "새로운 접근법을 알아본다", value: "N", weight: 3 }], type: "SN", icon: "🎯" },
  { q: "무리에 갈등이 생겼을 때?", answers: [{ text: "원인과 해결책 분석", value: "T", weight: 3 }, { text: "문제 해결 중심 접근", value: "T", weight: 1 }, { text: "이들의 감정을 살핌", value: "F", weight: 1 }, { text: "모두를 위로하고 공감", value: "F", weight: 3 }], type: "TF", icon: "⚠️" },
  { q: "동료가 실수했을 때 당신은?", answers: [{ text: "왜 그런 판단을 했나 분석한다", value: "T", weight: 3 }, { text: "재발 방지를 위해 대책을 논의한다", value: "T", weight: 1 }, { text: "괜찮다며 격려부터한다", value: "F", weight: 1 }, { text: "자기도 그런적 있다며 감싸준다", value: "F", weight: 3 }], type: "TF", icon: "💭" },
  { q: "무리 생활에서 더 신경 쓰이는 건?", answers: [{ text: "비효율적인 규칙", value: "T", weight: 3 }, { text: "불합리한 상황", value: "T", weight: 1 }, { text: "어색한 분위기", value: "F", weight: 1 }, { text: "소외된 동료", value: "F", weight: 3 }], type: "TF", icon: "⚖️" },
  { q: "무리를 이끌게 된다면?", answers: [{ text: "명확한 목표와 성과가 가장 중요", value: "T", weight: 3 }, { text: "효율적인 시스템이 가장 중요", value: "T", weight: 1 }, { text: "의견 조율과 합의가 가장 중요", value: "F", weight: 1 }, { text: "화합과 관계가 가장 중요", value: "F", weight: 3 }], type: "TF", icon: "👑" },
  { q: "동료와 의견 충돌이 날 때?", answers: [{ text: "논리적 근거로 설득한다", value: "T", weight: 3 }, { text: "합리적 해결책을 찾는다", value: "T", weight: 1 }, { text: "상대 입장을 이해해본다", value: "F", weight: 1 }, { text: "관계 안 상하게 조심스럽게 말한다", value: "F", weight: 3 }], type: "TF", icon: "💬" },
  { q: "내일 중요한 사냥이 있다면?", answers: [{ text: "완벽한 계획 세운다", value: "J", weight: 3 }, { text: "대략적인 계획을 세운다", value: "J", weight: 1 }, { text: "내일 상황에 따라 생각하자", value: "P", weight: 1 }, { text: "내 행동이 곧 계획이다", value: "P", weight: 3 }], type: "JP", icon: "📋" },
  { q: "사냥중 폭우가 갑자기 쏟아진다면?", answers: [{ text: "알아둔 대피처로 이동한다", value: "J", weight: 3 }, { text: "계획 B로 전환한다", value: "J", weight: 1 }, { text: "동료들과 이야기해서 대처한다", value: "P", weight: 1 }, { text: "일단 비 피하고 생각하자", value: "P", weight: 3 }], type: "JP", icon: "⛈️" },
  { q: "둥지 정리 스타일은?", answers: [{ text: "정해진 시간에 정리한다", value: "J", weight: 3 }, { text: "주기적으로 관리한다", value: "J", weight: 1 }, { text: "필요할 때 정리한다", value: "P", weight: 1 }, { text: "불편해지면 정리한다", value: "P", weight: 3 }], type: "JP", icon: "🧹" },
  { q: "먹이를 저장할 때 당신은?", answers: [{ text: "체계적으로 분류 보관한다", value: "J", weight: 3 }, { text: "정해진 위치에 보관한다", value: "J", weight: 1 }, { text: "그때그때 편한 곳에 놓는다", value: "P", weight: 1 }, { text: "손 닿는 곳에 놓는다", value: "P", weight: 3 }], type: "JP", icon: "📦" },
  { q: "하루를 마무리할 때 당신은?", answers: [{ text: "내일 할 일 리스트 작성한다", value: "J", weight: 3 }, { text: "내일 계획을 머리속에 정리한다", value: "J", weight: 1 }, { text: "오늘 하루를 회상한다", value: "P", weight: 1 }, { text: "내일 일어나서 생각한다", value: "P", weight: 3 }], type: "JP", icon: "⭐" }
];

// 결과 데이터도 그대로 유지 (중략)
const results = {
  ENFP: ["파라사우롤로푸스", "인싸 평화주의자", "📣 특징: 볏으로 하루 종일 수다 가능\n✨ 강점: 무리의 분위기 메이커\n⚠️ 주의: 궁금한 게 많아 딴길로 셈"],
  INTJ: ["벨로키랍토르", "치밀한 계획파 사냥꾼", "🧠 특징: 혼자만의 시간이 소중함\n✨ 강점: 감정에 휘둘리지 않는 전략가\n⚠️ 주의: 멍 때리는 동료 보면 답답해함"],
  ENTP: ["리오플레오로돈", "바다의 트러블 메이커", "🌊 특징: 호기심 끝판왕 토론가\n✨ 강점: 기발한 탈출로를 찾아냄\n⚠️ 주의: 재밌어서 일부러 시비 걸기도 함"],
  ENTJ: ["티라노사우루스", "백악기의 카리스마 리더", "👑 특징: 비효율은 절대 못 참음\n✨ 강점: 압도적인 추진력과 결단력\n⚠️ 주의: 말투가 거칠어 동료들이 겁먹음"],
  INFP: ["오프탈모사우루스", "바닷속 낭만 고립자", "🌌 특징: 밤하늘 별 보며 상상 즐김\n✨ 강점: 타인의 아픔에 진심으로 공감\n⚠️ 주의: 상처받으면 깊은 바다로 숨음"],
  INFJ: ["트리케라톱스", "조용하고 단단한 수호자", "🛡️ 특징: 신념을 건드리면 뿔이 불뿜음\n✨ 강점: 겉은 단단해도 속은 섬세함\n⚠️ 주의: 속마음을 안 해서 혼자 앓음"],
  INTP: ["케찰코아틀루스", "하늘의 고독한 분석가", "☁️ 특징: 만물의 원리를 분석하며 비행\n✨ 강점: 복잡한 문제를 한 번에 이해\n⚠️ 주의: 둥지 청소 같은 현실 감각 부족"],
  ISTJ: ["안킬로사우루스", "규칙 중심의 수비수", "🧱 특징: 루틴대로 움직여야 편안함\n✨ 강점: 맡은 일은 끝까지 책임짐\n⚠️ 주의: 갑작스러운 변화에 멘붕 옴"],
  ISFJ: ["스테고사우루스", "무리를 지키는 엄마", "🌿 특징: 동료들 사소한 것까지 다 챙김\n✨ 강점: 세심한 배려와 헌신적인 사랑\n⚠️ 주의: 거절 못 해서 과업을 다 짊어짐"],
  ISFP: ["모사사우루스", "자유로운 예술가", "🎨 특징: 구속은 질색! 현재 평화가 중요\n✨ 강점: 뛰어난 미적 감각과 유연함\n⚠️ 주의: 결정이 힘들어 늘 나중에 함"],
  ESTP: ["스피노사우루스", "짜릿한 모험가", "🔥 특징: 일단 저지르고 생각하는 타입\n✨ 강점: 위기 대처 능력이 만렙 수준\n⚠️ 주의: 스릴 즐기다 위험한 늪지 빠짐"],
  ESFP: ["카르노타우루스", "무대 위의 주인공", "💃 특징: 톡톡 튀는 외모로 시선 집중\n✨ 강점: 긍정 에너지로 모두를 행복하게 함\n⚠️ 주의: 집중력이 짧아 진지한 대화 지루해함"],
  ESTJ: ["던클리오스테우스", "엄격한 규율 관리자", "⚓ 특징: 체계와 질서 무너지는 꼴 못 봄\n✨ 강점: 목표 지향적인 조직 운영 능력\n⚠️ 주의: 자기 기준을 타인에게 강요함"],
  ESFJ: ["틸로사우루스", "무리의 사교적인 구심점", "🤝 특징: 모두가 사이좋길 바라며 노력함\n✨ 강점: 뛰어난 공감 능력과 친화력\n⚠️ 주의: 타인의 평판과 미움에 민감함"],
  ISTP: ["암모나이트", "실전형 기술자", "🛠️ 특징: 말수는 적지만 문제 해결은 광속\n✨ 강점: 객관적이고 쿨한 판단력\n⚠️ 주의: 타인의 감정에 무관심해 보임"],
  ENFJ: ["프테라노돈", "이상주의 리더", "🌈 특징: 모두가 행복한 세상을 꿈꿈\n✨ 강점: 사람을 끌어당기는 따뜻한 매력\n⚠️ 주의: 모두 챙기려다 본인이 먼저 지침"]
};

function startQuiz() {
  index = 0; // 초기화
  score = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }; // 스코어 초기화
  shuffledQuestions = shuffleArray(questions);
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
}

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showQuestion() {
  const q = shuffledQuestions[index];
  const iconElement = document.getElementById("questionIcon");
 
  if (iconElement) {
    iconElement.classList.remove("animate-now");
    void iconElement.offsetWidth;
    iconElement.classList.add("animate-now");
    iconElement.innerText = q.icon;
  }
 
  document.getElementById("question").innerText = q.q;

  const shuffledAnswers = shuffleArray(q.answers);
  const answerButtons = document.getElementById("answerButtons");
  answerButtons.innerHTML = "";

  shuffledAnswers.forEach(ans => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.innerText = ans.text;
    btn.onclick = () => answer(ans.value, ans.weight);
    answerButtons.appendChild(btn);
  });
}

function answer(value, weight) {
  score[value] += weight;
  index++;
  if (index < shuffledQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("loading").classList.remove("hidden");

  const mbti =
    (score.E >= score.I ? "E" : "I") +
    (score.S >= score.N ? "S" : "N") +
    (score.T >= score.F ? "T" : "F") +
    (score.J >= score.P ? "J" : "P");

  // 이 부분의 숫자를 수정합니다!
  setTimeout(() => {
    document.getElementById("loading").classList.add("hidden");
   
    const flash = document.getElementById("flash");
    if (flash) {
      flash.classList.add("flash-on");
      setTimeout(() => flash.classList.remove("flash-on"), 200);
    }

    const resultDiv = document.getElementById("result");
    resultDiv.classList.remove("hidden");
   
    document.getElementById("resultTitle").innerText = mbti;
    document.getElementById("resultSubtitle").innerText = results[mbti][0] + " · " + results[mbti][1];
    document.getElementById("resultDesc").innerText = results[mbti][2];
   
    const resImg = document.getElementById("resultImage");
    resImg.src = "images/" + mbti + ".jpg";
    resImg.style.display = "inline-block";
  }, 3500); // 1500에서 3500(3.5초)으로 변경! 여기가 로딩 시간입니다.
}