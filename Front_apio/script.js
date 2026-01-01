
window.onload = function () {
  setTimeout(() => {
    const popup = document.getElementById("popup");
    popup.classList.remove("hidden");
  }, 10000); // 10 seconds delay
};

// Close button click handler
document.getElementById("closeBtn")?.addEventListener("click", () => {
  document.getElementById("popup").classList.add("hidden");
});

// Optional: Click outside popup to close
document.getElementById("popup")?.addEventListener("click", function (e) {
  if (e.target === this) {
    this.classList.add("hidden");
  }
});

// Duplicate logo items to create seamless loop
const ticker = document.getElementById("ticker");

// Clone all logos and append them again to create an infinite loop
function duplicateLogos() {
  const clones = [...ticker.children].map(child => child.cloneNode(true));
  clones.forEach(clone => ticker.appendChild(clone));
}

// Restart animation smoothly when it ends
function resetAnimation() {
  // Pause animation briefly
  ticker.style.animation = 'none';
  ticker.style.transform = 'translateX(0)';
  
  // Force reflow to restart animation
  void ticker.offsetWidth;
  
  ticker.style.animation = 'scroll 20s linear infinite';
}

document.addEventListener("DOMContentLoaded", () => {
  duplicateLogos(); // Double the logos

  // Optional: Restart animation every time it completes
  setInterval(resetAnimation, 50000); // Every 50 seconds
});
function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}

// Add color transition based on cursor near corner
document.addEventListener("DOMContentLoaded", () => {
  const popupContent = document.querySelector('.popup-content');
  const closeBtn = document.getElementById('closeBtn');

  if (!popupContent || !closeBtn) return;

  popupContent.addEventListener('mousemove', (e) => {
    const bounds = popupContent.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const y = e.clientY - bounds.top;

    if (x > bounds.width - 80 && y < 50) {
      closeBtn.style.color = "#000"; // dark when hovered
    } else {
      closeBtn.style.color = "#ccc"; // light gray otherwise
    }
  });

  closeBtn.addEventListener('click', closePopup);
});

// Simulate login actions for the google and facebook buttons
document.querySelector('.google-btn')?.addEventListener('click', () => {
  alert("Logging in with Google...");
});

document.querySelector('.facebook-btn')?.addEventListener('click', () => {
  alert("Logging in with Facebook...");
});
const seasonData = {
  hiver: {
    image: "C:/Users/DELL/apiotech/Front_apio/images/hiver_season.jpg",
    content: `
      <h3>Fleurs :</h3>
      <ul>
        <li><strong>Mimosas</strong> (fleurs jaunes dans le Nord).</li>
        <li><strong>Cyclamens</strong> (fleurs sauvages en montagne).</li>
      </ul>
      <h3>Arbres :</h3>
      <ul>
        <li><strong>Eucalyptus</strong> (présents dans plusieurs régions).</li>
        <li><strong>Pins d'Alep</strong> (forêts du Nord et Centre).</li>
      </ul>
    `
  },
  ete: {
    image: "C:/Users/DELL/apiotech/Front_apio/images/ete_seasosn.jpg",
    content: `
      <h3>Fleurs :</h3>
      <ul>
        <li><strong>Bougainvilliers </strong> (couleurs vives dans les jardins et rues).</li>
        <li><strong>Marguerites</strong> (présentes partout).</li>
      </ul>
      <h3>Arbres :</h3>
      <ul>
        <li><strong>Palmiers dattiers</strong> (période de maturation des dattes)./li>
        <li><strong>Figuiers </strong> (fruits mûrs en été).</li>
      </ul>
    `
  },
  printemps: {
    image: "C:/Users/DELL/apiotech/Front_apio/images/printemps_season.jpg",
    content: `
      <h3>Fleurs :</h3>
      <ul>
        <li><strong>Coquelicots </strong> (rouges, surtout dans le Nord).</li>
        <li><strong>Jasmin </strong> (emblème national, très parfumé).</li>
        <li><strong>Marguerites et fleurs sauvages dans les champs.</strong></li>
      </ul>
      <h3>Arbres :</h3>
      <ul>
        <li><strong>Amandiers </strong> (floraison précoce, surtout dans le Centre-Ouest).</li>
        <li><strong>Oliviers </strong> (fleurs discrètes mais importantes pour l’huile d’olive).</li>
      </ul>
    `
  },
  automne: {
    image: "C:/Users/DELL/apiotech/Front_apio/images/automns_season.jpg",
    content: `
      <h3>Fleurs :</h3>
      <ul>
        <li><strong>Chrysanthèmes </strong> (cultivés pour la Toussaint).</li>
        <li><strong>Safran </strong> (cultivé dans certaines régions comme le Kef).</li>
      </ul>
      <h3>Arbres :</h3>
      <ul>
        <li><strong>Grenadiers </strong> (fruits mûrs en automne).</li>
        <li><strong>Caroubiers </strong> (fruits utilisés en cuisine).</li>
      </ul>
    `
  }
};

// DOM Elements
const buttons = document.querySelectorAll(".season-btn");
const seasonImage = document.getElementById("season-image");
const seasonInfo = document.getElementById("season-info");

// Event listener for each button
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const season = button.getAttribute("data-season");

    // Remove active class from all buttons
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // Update content
    if (seasonData[season]) {
      seasonImage.src = seasonData[season].image;
      seasonInfo.innerHTML = seasonData[season].content;
    }
  });
});
// Auto-slide every 3 seconds
function autoSlide() {
  seasonIndex = (seasonIndex + 1) % seasonKeys.length;
  currentSeason = seasonKeys[seasonIndex];
  updateSeason(currentSeason);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(autoSlide, 3000);
}

resetAutoSlide(); // Start auto-slide initially

const quiz = [
  {
    question: "Quel est l’espérance de vie moyenne d’une abeille ouvrière en été ?",
    options: ["Deux semaines", "Six semaines", "Trois mois", "Un an"],
    correctIndex: 1
  },
  {
    question: "Quel est le rôle principal de la reine dans la ruche ?",
    options: ["Construire les alvéoles hexagonales", "Produire le miel", "Pondre les œufs", "Protéger la ruche"],
    correctIndex: 2
  },
  {
    question: "Quelle est la source principale de nourriture des abeilles en hiver ?",
    options: ["Le pollen", "Le miel stocké", "Le nectar", "La gelée royale"],
    correctIndex: 1
  },
  {
    question: "Quelle est l’innovation principale d’ApioTech ?",
    options: ["Surveillance de la ruche via capteurs IoT", "Production automatique de miel", "Création d’abeilles artificielles", "Élevage de reines en laboratoire"],
    correctIndex: 0
  },
  {
    question: "Comment ApioTech aide-t-il les apiculteurs ?",
    options: ["En envoyant des alertes instantanées", "En remplaçant les abeilles ouvrières", "En produisant du miel automatiquement", "En supprimant le besoin d’entretien des ruches"],
    correctIndex: 0
  },
  {
    question: "Quelle source d’énergie alimente les capteurs ApioTech ?",
    options: ["Énergie solaire", "Batterie lithium", "Énergie thermique", "Énergie hydraulique"],
    correctIndex: 0
  },
  {
    question: "Pourquoi les abeilles sont-elles essentielles à l’environnement ?",
    options: ["Parce qu’elles produisent du miel", "Parce qu’elles pollinisent les plantes", "Parce qu’elles font du bruit", "Parce qu’elles vivent en ruche"],
    correctIndex: 1
  }
];

let currentQuestion = 0;
let score = 0;

const quizContainer = document.getElementById("quizContainer");
const questionElem = document.getElementById("quizQuestion");
const answersElem = document.getElementById("quizAnswers");
const nextBtn = document.getElementById("nextBtn");
const startBtn = document.getElementById("startQuizBtn");

startBtn.onclick = () => {
  startBtn.style.display = "none";
  quizContainer.style.display = "block";
  localStorage.removeItem("quizAnswers"); // reset
  loadQuestion();
};

nextBtn.onclick = () => {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) return alert("Veuillez sélectionner une réponse.");
  const selectedIndex = parseInt(selected.value);

  // Save answer to localStorage
  let answers = JSON.parse(localStorage.getItem("quizAnswers") || "[]");
  answers.push(selectedIndex);
  localStorage.setItem("quizAnswers", JSON.stringify(answers));

  // Check if correct
  if (selectedIndex === quiz[currentQuestion].correctIndex) score++;

  currentQuestion++;
  if (currentQuestion < quiz.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function loadQuestion() {
  const q = quiz[currentQuestion];
  questionElem.textContent = q.question;
  answersElem.innerHTML = q.options
    .map((opt, i) => `
      <label style="display:block;">
        <input type="radio" name="answer" value="${i}" />
        ${opt}
      </label>
    `).join("");
}

function showResult() {
  quizContainer.innerHTML = "";
  let message = "";
  if (score >= 6) {
    message = "🎉 Félicitations ! Vous êtes un expert en apiculture et technologie.";
  } else if (score >= 4){
    message = "👏 Très bon score ! Un petit effort pour devenir un pro.";
  } else if (score >= 2) {
    message = "📘 Bonnes bases, mais à approfondir.";
  } else {
    message = "🐝 Il est temps d’explorer le monde fascinant des abeilles et d’ApioTech !";
  }

  quizContainer.innerHTML = `
    <h2>Votre score : ${score} / ${quiz.length}</h2>
    <p>${message}</p>
    <button onclick="location.reload()">Rejouer</button>
  `;
}
