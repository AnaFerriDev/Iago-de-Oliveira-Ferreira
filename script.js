// Animação de rolagem suave
const elements = document.querySelectorAll("p, .gallery-grid img, h2");

window.addEventListener("scroll", () => {
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("fade-in");
    }
  });
});

// Mensagem de confirmação do formulário
const form = document.querySelector(".tribute-form");
const status = document.querySelector("#form-status");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      form.reset();
      status.classList.remove("hidden");
      setTimeout(() => status.classList.add("hidden"), 6000);
    }
  });
}
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = scrollTop / docHeight;

  // Ajusta a cor do fundo de branco a preto dinamicamente
  const shade = Math.floor(255 - scrollPercent * 255);
  document.body.style.background = `rgb(${shade}, ${shade}, ${shade})`;
});

// ===== Mini Jogo: Tributo ao Iago - Handebol =====
const canvas = document.getElementById("handballGame");
if (canvas) {
  const ctx = canvas.getContext("2d");

  let ball = { x: 400, y: 250, radius: 20, color: "#3a86ff", dx: 0, dy: 0, speed: 4 };
  let heart = { x: Math.random() * 750 + 25, y: Math.random() * 450 + 25, size: 20 };
  let score = 0;

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") ball.dy = -ball.speed;
    if (e.key === "ArrowDown") ball.dy = ball.speed;
    if (e.key === "ArrowLeft") ball.dx = -ball.speed;
    if (e.key === "ArrowRight") ball.dx = ball.speed;
  });

  document.addEventListener("keyup", () => { ball.dx = 0; ball.dy = 0; });

  function drawHeart(x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 20, size / 20);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(0, -3, -5, -15, -15, -15);
    ctx.bezierCurveTo(-30, -15, -30, 5, -30, 5);
    ctx.bezierCurveTo(-30, 20, 0, 30, 0, 45);
    ctx.bezierCurveTo(0, 30, 30, 20, 30, 5);
    ctx.bezierCurveTo(30, 5, 30, -15, 15, -15);
    ctx.bezierCurveTo(5, -15, 0, -3, 0, 0);
    ctx.closePath();
    ctx.fillStyle = "#3a86ff";
    ctx.fill();
    ctx.restore();
  }

  function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = ball.color;
    ctx.fill();
    ctx.closePath();
  }

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Movimento
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Limites
    if (ball.x - ball.radius < 0) ball.x = ball.radius;
    if (ball.x + ball.radius > canvas.width) ball.x = canvas.width - ball.radius;
    if (ball.y - ball.radius < 0) ball.y = ball.radius;
    if (ball.y + ball.radius > canvas.height) ball.y = canvas.height - ball.radius;

    // Coração
    const dist = Math.hypot(ball.x - heart.x, ball.y - heart.y);
    if (dist < ball.radius + heart.size) {
      score++;
      heart.x = Math.random() * 750 + 25;
      heart.y = Math.random() * 450 + 25;
    }

    // Fundo reativo à pontuação
    const brightness = Math.min(50 + score * 5, 100);
    canvas.style.background = `radial-gradient(circle at center, rgba(58,134,255,${brightness/100}), #000)`;

    // Desenho
    drawHeart(heart.x, heart.y, heart.size);
    drawBall();

    // Pontuação
    ctx.fillStyle = "#fff";
    ctx.font = "18px Poppins";
    ctx.fillText(`Pontuação: ${score}`, 20, 30);

    requestAnimationFrame(update);
  }

  update();
}

// ===== Slider de fotos do Iago em uniforme =====
const photoContainer = document.querySelector(".photo-container");
if (photoContainer) {
  const images = photoContainer.querySelectorAll("img");
  const prev = document.querySelector(".prev");
  const next = document.querySelector(".next");
  let index = 0;

  function showImage(i) {
    images.forEach(img => img.classList.remove("active"));
    images[i].classList.add("active");
  }

  prev.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    showImage(index);
  });

  next.addEventListener("click", () => {
    index = (index + 1) % images.length;
    showImage(index);
  });
}

