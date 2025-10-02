document.addEventListener('DOMContentLoaded', () => {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const userInfoScreen = document.getElementById('userInfoScreen');
  const subjectScreen = document.getElementById('subjectScreen');
  const container = document.querySelector('.container');

  let userData = { name: '', email: '', subject: '' };

  // ===== QUIZ DATA =====
  const quizData = {
    html: [
      { q: "What is the full form of HTML?", a: "HyperText Markup Language", options: ["HyperText Makeup Language", "HyperText Markup Language", "HighText Markup Language", "Hyper Tool Multi Language"] },
      { q: "What is the extension of an HTML file?", a: ".html", options: [".html", ".ht", ".doc", ".web"] },
      { q: "What is the < br > tag used for?", a: "Line break", options: ["Bold text", "Line break", "Paragraph", "Horizontal line"] },
      { q: "What is the largest heading tag in HTML?", a: "<h1>", options: ["<h1>", "<h6>", "<head>", "<header>"] },
      { q: "Which tag is used to insert an image?", a: "<img>", options: ["<picture>", "<img>", "<image>", "<src>"] },
      { q: "Which attribute specifies the source of an image?", a: "src", options: ["link", "src", "href", "source"] },
      { q: "Which tag is used to create a hyperlink?", a: "<a>", options: ["<a>", "<link>", "<href>", "<hyper>"] },
      { q: "Which attribute defines the URL in a hyperlink?", a: "href", options: ["src", "href", "link", "ref"] },
      { q: "Which tag is used to create a table?", a: "<table>", options: ["<table>", "<tr>", "<td>", "<tab>"] },
      { q: "Which tag creates a table row?", a: "<tr>", options: ["<td>", "<tr>", "<table>", "<row>"] },
      { q: "Which tag creates a table cell?", a: "<td>", options: ["<column>", "<td>", "<tr>", "<cell>"] },
      { q: "Which tag creates an ordered list?", a: "<ol>", options: ["<ol>", "<ul>", "<li>", "<list>"] },
      { q: "Which tag creates an unordered list?", a: "<ul>", options: ["<ul>", "<ol>", "<li>", "<list>"] },
      { q: "Which button type submits a form?", a: "submit", options: ["click", "submit", "button", "send"] },
      { q: "Which tag is used for input fields?", a: "<input>", options: ["<textbox>", "<field>", "<input>", "<text>"] }
    ],

    css: [
      { q: "What does CSS stand for?", a: "Cascading Style Sheets", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"] },
      { q: "Which property sets the background color?", a: "background-color", options: ["background-color", "bgcolor", "color", "bg-color"] },
      { q: "Which property changes text size?", a: "font-size", options: ["text-size", "font-size", "size-text", "font-style"] },
      { q: "Which CSS property changes text color?", a: "color", options: ["font-color", "color", "text-color", "font-style"] },
      { q: "How do you select an element by ID?", a: "#id", options: [".id", "#id", "id", "*id"] },
      { q: "How do you select an element by class?", a: ".class", options: [".class", "#class", "class", "*class"] },
      { q: "Which property makes text bold?", a: "font-weight", options: ["bold-text", "font-weight", "font-bold", "weight"] },
      { q: "Which property controls text alignment?", a: "text-align", options: ["align", "text-align", "alignment", "text-style"] },
      { q: "Which property is used for margins?", a: "margin", options: ["padding", "margin", "space", "border"] },
      { q: "Which property is used for padding?", a: "padding", options: ["margin", "padding", "border", "spacing"] },
      { q: "Which property sets a border color?", a: "border-color", options: ["border-color", "border", "color-border", "outline"] },
      { q: "Which unit is relative to the root font size?", a: "rem", options: ["px", "em", "rem", "%"] },
      { q: "Which display value hides an element?", a: "none", options: ["hide", "invisible", "none", "hidden"] },
      { q: "Which position value places an element relative to its normal position?", a: "relative", options: ["absolute", "fixed", "relative", "static"] },
      { q: "Which CSS property is used to change the font?", a: "font-family", options: ["font-family", "font-name", "font-type", "font"] }
    ],

    js: [
      { q: "What is the file extension of JavaScript?", a: ".js", options: [".js", ".java", ".json", ".script"] },
      { q: "What does DOM stand for?", a: "Document Object Model", options: ["Data Object Model", "Document Object Model", "Direct Object Manipulation", "Document Online Mode"] },
      { q: "Which keyword is used to declare a variable?", a: "let", options: ["varname", "let", "const", "declare"] },
      { q: "Which method logs output to the console?", a: "console.log()", options: ["console.log()", "log.console()", "print()", "output()"] },
      { q: "Which symbol is used for comments in JS?", a: "//", options: ["//", "#", "<!--", "/* */"] },
      { q: "Which function is used to parse JSON?", a: "JSON.parse()", options: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "toJSON()"] },
      { q: "Which operator checks both value and type?", a: "===", options: ["==", "===", "=", "!="] },
      { q: "Which method converts JSON to a string?", a: "JSON.stringify()", options: ["JSON.parse()", "JSON.stringify()", "toString()", "convertJSON()"] },
      { q: "Which function sets a timer in JS?", a: "setTimeout()", options: ["setInterval()", "setTimeout()", "timer()", "delay()"] },
      { q: "Which function repeatedly executes code?", a: "setInterval()", options: ["setInterval()", "setTimeout()", "repeat()", "loop()"] },
      { q: "What is the output of typeof []?", a: "object", options: ["array", "object", "list", "undefined"] },
      { q: "Which keyword declares a constant variable?", a: "const", options: ["var", "let", "const", "constant"] },
      { q: "What is used to combine strings?", a: "+", options: ["+", "-", "*", "&"] },
      { q: "Which method removes the last element of an array?", a: "pop()", options: ["pop()", "push()", "shift()", "slice()"] },
      { q: "Which method adds an element to the end of an array?", a: "push()", options: ["push()", "pop()", "unshift()", "append()"] }
    ]
  };

  // ===== Save user info =====
  window.saveUserInfo = function () {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !email) {
      alert('Please enter your name and email!');
      return;
    }

    userData.name = name;
    userData.email = email;

    userInfoScreen.classList.remove('active');
    subjectScreen.classList.add('active');
  };

  // ===== Subject Selection => Start Quiz Directly =====
  window.selectSubject = function (subject) {
    if (!quizData[subject]) {
      alert("Invalid subject selected!");
      return;
    }
    userData.subject = subject;
    subjectScreen.classList.remove('active');
    startQuiz(subject);
  };

  // ===== Start Quiz =====
  function startQuiz(subject) {
    const questions = quizData[subject];
    const quizScreen = document.createElement('div');
    quizScreen.id = 'quizScreen';
    quizScreen.className = 'screen active';

    let currentQuestion = 0;
    let score = 0;

    const renderQuestion = () => {
      const q = questions[currentQuestion];

      quizScreen.innerHTML = `
        <div class="header">
          <h1>${subject.toUpperCase()} Quiz</h1>
          <button id="quizBackBtn">Back</button>
        </div>
        <div style="margin-top:20px;">
          <h2>Q${currentQuestion + 1}: ${q.q}</h2>
          <div id="options" style="margin-top:15px;display:flex;flex-direction:column;gap:10px;"></div>
        </div>
        <p style="margin-top:20px;">Score: ${score}</p>
      `;

      quizScreen.querySelector('#quizBackBtn').addEventListener('click', () => {
        quizScreen.remove();
        subjectScreen.classList.add('active');
      });

      const optionsContainer = quizScreen.querySelector('#options');
      q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'btn option-btn';
        btn.textContent = opt;
        btn.onclick = () => {
          if (opt === q.a) score++;
          currentQuestion++;
          currentQuestion < questions.length ? renderQuestion() : showResult();
        };
        optionsContainer.appendChild(btn);
      });
    };

    const showResult = () => {
      quizScreen.innerHTML = `
        <div class="header">
          <h1>${subject.toUpperCase()} Quiz</h1>
        </div>
        <div style="margin-top:20px;">
          <h2>Quiz Completed!</h2>
          <p>Your Score: ${score} / ${questions.length}</p>
          <button id="quizBackBtn" class="btn" style="margin-top:20px;">Back</button>
        </div>
      `;
      quizScreen.querySelector('#quizBackBtn').addEventListener('click', () => {
        quizScreen.remove();
        subjectScreen.classList.add('active');
      });
    };

    container.appendChild(quizScreen);
    renderQuestion();
  }
});
