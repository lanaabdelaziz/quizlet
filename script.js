const quiz = [
  {q:"HTML stands for?",o:["Markup Language","Server","Loop"],a:0},
  {q:"CSS is used for?",o:["Style","Logic","Database"],a:0},
  {q:"JavaScript is?",o:["Programming","Image","File"],a:0},
  {q:"Loop is used for?",o:["Repeat","Delete","Style"],a:0},
  {q:"let is?",o:["Variable","Tag","Loop"],a:0},
  {q:"selector?",o:["querySelector","print","run"],a:0},
  {q:"backend?",o:["Node","HTML","CSS"],a:0},
  {q:"array?",o:["List","Color","Font"],a:0},
  {q:"condition?",o:["if","loop","tag"],a:0},
  {q:"div is?",o:["HTML tag","Loop","Variable"],a:0}
];

let current = 0;
let score = 0;
let answered = false;
let timer;

const duration = 5000;

/* START */
function startQuiz(){
  document.getElementById("startScreen").style.display="none";
  document.getElementById("quizScreen").style.display="block";
  buildProgress();
  loadQuestion();
}

/* PROGRESS */
function buildProgress(){
  const bar = document.getElementById("progressBar");
  bar.innerHTML="";
  quiz.forEach(()=>bar.innerHTML+=`<div class="bar"><div class="fill"></div></div>`);
}

/* LOAD */
function loadQuestion(){
  clearInterval(timer);

  const q = quiz[current];
  document.getElementById("question").innerText = q.q;

  const box = document.getElementById("options");
  box.innerHTML = "";
  answered = false;

  q.o.forEach((opt,i)=>{
    const div = document.createElement("div");
    div.className = "option";
    div.innerText = opt;

    div.onclick = ()=>{
      if(answered) return;

      answered = true;

      const correct = q.a;
      document.querySelectorAll(".option").forEach((o,idx)=>{
        if(idx === correct) o.classList.add("correct");
        else o.classList.add("wrongOpt");
      });

      if(i === correct){
        score++;
      }

      setTimeout(()=>{
        nextQuestion();
      },800);
    };

    box.appendChild(div);
  });

  startTimer();
}

/* TIMER */
function startTimer(){
  let w = 0;
  const fill = document.querySelectorAll(".fill")[current];

  timer = setInterval(()=>{
    w += 2;
    fill.style.width = w + "%";

    if(w >= 100){
      clearInterval(timer);

      const correct = quiz[current].a;
      document.querySelectorAll(".option").forEach((o,i)=>{
        if(i === correct) o.classList.add("correct");
        else o.classList.add("wrongOpt");
      });

      setTimeout(()=>{
        nextQuestion();
      },800);
    }
  },100);
}

/* NEXT */
function nextQuestion(){
  current++;

  if(current >= quiz.length){
    submitQuiz();
    return;
  }

  loadQuestion();
}

/* SHOW ANSWER */
function showAnswer(){
  const correct = quiz[current].a;
  document.querySelectorAll(".option").forEach((o,i)=>{
    if(i === correct) o.classList.add("correct");
  });
}

/* SUBMIT */
function submitQuiz(){
  clearInterval(timer);

  document.getElementById("quizScreen").style.display="none";
  document.getElementById("resultScreen").style.display="block";

  let percent = Math.round((score / quiz.length) * 100);

  let rank = "Try Again";
  if(percent >= 90) rank = "Excellent";
  else if(percent >= 80) rank = "A";
  else if(percent >= 70) rank = "B";
  else if(percent >= 60) rank = "C";

  document.getElementById("scoreText").innerText = "Score: " + percent + "%";
  document.getElementById("rankText").innerText = rank;
}


function restartQuiz(){
  current = 0;
  score = 0;
  answered = false;

  document.getElementById("resultScreen").style.display = "none";
  document.getElementById("quizScreen").style.display = "block";

  buildProgress();
  loadQuestion();
}