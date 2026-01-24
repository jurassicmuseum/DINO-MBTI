let index = 0;
let shuffledQuestions = [];

let score = {
  E: 0, I: 0, S: 0, N: 0,
  T: 0, F: 0, J: 0, P: 0
};

// 질문 데이터는 그대로 유지 (중략 - 기존 질문 데이터 사용)
const questions = [
  /* 질문 데이터들... */
  { q: "공룡이 된 당신!\n새로운 영역에 처음 도착했을 때 행동은?", answers: [{ text: "주변 공룡들에게 먼저 인사한다", value: "E", weight: 3 }, { text: "관찰하며 분위기 파악한다", value: "E", weight: 1 }, { text: "조용히 주변 지형을 탐색한다", value: "I", weight: 1 }, { text: "다른 공룡과 거리를 둔다", value: "I", weight: 3 }], type: "EI", icon: "🗺️" },
  { q: "하루 일과가 끝난 저녁, 당신의 모습은?", answers: [{ text: "동료들과 어울린다", value: "E", weight: 3 }, { text: "친한 1-2명과 어울린다", value: "E", weight: 1 }, { text: "조용히 혼자서 하루를 되돌아본다", value: "I", weight: 1 }, { text: "홀로 즐기는 저녁시간", value: "I", weight: 3 }], type: "EI", icon: "🌙" },
  { q: "여행을 마치고 집에 왔을 때, 당신은?", answers: [{ text: "친구들에게 바로 여행담 공유", value: "E", weight: 3 }, { text: "먼저 쉬고 나중에 여행담을 말한다", value: "E", weight: 1 }, { text: "조용히 짐 정리하며 쉰다", value: "I", weight: 1 }, { text: "당분간 아무데도 안간다", value: "I", weight: 3 }], type: "EI", icon: "🏠" },
  { q: "집을 지을 때 중요한 것은?", answers: [{ text: "전문가가 만든 튼튼하고 실용적인 구조", value: "S", weight: 3 }, { text: "현재 나에게 필요한 구조", value: "S", weight: 1 }, { text: "리모델링할 것도 생각한다", value: "N", weight: 1 }, { text: "내 머릿속 디자인으로 만든다", value: "N", weight: 3 }], type: "SN", icon: "🪹" },
  { q: "직장동료가 새 아이디어를 냈을 때?", answers: [{ text: "구체적 방법을 묻는다", value: "S", weight: 3 }, { text: "현실성이 있는지 검토한다", value: "S", weight: 1 }, { text: "재미있겠다고 반응한다", value: "N", weight: 1 }, { text: "추가로 아이디어 더 낸다", value: "N", weight: 3 }], type: "SN", icon: "💡" },
  { q: "공룡이 되어 무리와 사냥을 했는데 실패했을 때?", answers: [{ text: "무엇이 잘못됐는지 따져본다", value: "S", weight: 3 }, { text: " 현재 우리의 전력을 다시 파악한다", value: "S", weight: 1 }, { text: "다음 사냥전략을 세운다", value: "N", weight: 1 }, { text: "새로운 사냥법을 알아본다", value: "N", weight: 3 }], type: "SN", icon: "🎯" },
  { q: "무리에 갈등이 생겼을 때 당신은?", answers: [{ text: "갈등의 원인을 찾는다", value: "T", weight: 3 }, { text: "문제 해결법을 생각한다", value: "T", weight: 1 }, { text: "동료들의 기분을 먼저 살핀다", value: "F", weight: 1 }, { text: "양쪽 모두 위로하고 공감한다", value: "F", weight: 3 }], type: "TF", icon: "⚠️" },
  { q: "직장동료가 실수했을 때 당신은?", answers: [{ text: "왜 그랬는지 분석한다", value: "T", weight: 3 }, { text: "재발 방지를 위해 논의한다", value: "T", weight: 1 }, { text: "괜찮다며 격려부터한다", value: "F", weight: 1 }, { text: "자기도 그런적 있다며 감싸준다", value: "F", weight: 3 }], type: "TF", icon: "💭" },
  { q: "친구와 의견 안맞을때 당신은?", answers: [{ text: "논리적으로 설득한다", value: "T", weight: 3 }, { text: "합리적인 방법을 이야기한다", value: "T", weight: 1 }, { text: "상대방의 입장을 생각해본다", value: "F", weight: 1 }, { text: "상대의 기분이 상하지 않게 조심히 말한다", value: "F", weight: 3 }], type: "TF", icon: "💬" },
  { q: "내일 친구들과 놀러간다면?", answers: [{ text: "이동 경로와 방문할 곳을 완벽하게 짠다", value: "J", weight: 3 }, { text: "챙겨야 할 필수 소지품을 미리 준비한다", value: "J", weight: 1 }, { text: "상황에 맞춰 유동적으로 움직이기로 한다", value: "P", weight: 1 }, { text: "즐길 생각에 설렌다", value: "P", weight: 3 }], type: "JP", icon: "📋" },
  { q: "집안 정리 스타일은?", answers: [{ text: "정해진 구역과 시간에 맞춰 규칙적으로 치운다", value: "J", weight: 3 }, { text: "물건들이 제자리에 있는지 수시로 확인한다", value: "J", weight: 1 }, { text: "몰아서 한꺼번에 정리하는 편이다", value: "P", weight: 1 }, { text: "불편해지면 정리한다", value: "P", weight: 3 }], type: "JP", icon: "🧹" },
  { q: "하루를 마무리할 때 당신은?", answers: [{ text: "내일 할 일을 미리 써놓는다", value: "J", weight: 3 }, { text: "계획을 머리속에 정리하고 잔다", value: "J", weight: 1 }, { text: "오늘 재밌던 일을 생각한다", value: "P", weight: 1 }, { text: "내일은 내일의 해가 뜰 거라 생각하며 푹 잔다", value: "P", weight: 3 }], type: "JP", icon: "⭐" }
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