const password = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthBadge = document.getElementById("strength-badge");
const estimateText = document.getElementById("estimate-text");

password.addEventListener("input", () => {
  const value = password.value;
  let score = 0;

  const hasLength = value.length >= 8;
  const hasUppercase = /[A-Z]/.test(value);
  const hasLowercase = /[a-z]/.test(value);
  const hasNumber = /[0-9]/.test(value);

  if (hasLength) score++;
  if (hasUppercase) score++;
  if (hasLowercase) score++;
  if (hasNumber) score++;

  let strengthLabel = "Waiting";
  let barWidth = "0%";
  let barColor = "rgba(0,255,136,0.8)";
  let estimate = "Unknown";

  if (value.length === 0) {
    strengthLabel = "Waiting";
    barWidth = "0%";
    estimate = "Unknown";
  } else if (score >= 4) {
    strengthLabel = "Strong";
    barWidth = "100%";
    barColor = "#00ff88";
    estimate = "Centuries";
  } else if (score >= 3) {
    strengthLabel = "Medium";
    barWidth = "62%";
    barColor = "#8aff9b";
    estimate = "Months";
  } else {
    strengthLabel = "Weak";
    barWidth = "20%";
    barColor = "#30d57f";
    estimate = "Seconds";
  }

  strengthBadge.textContent = strengthLabel;
  strengthBar.style.width = barWidth;
  strengthBar.style.backgroundColor = barColor;
  estimateText.textContent = estimate;
});


(function matrixBackground(){
  const canvas = document.getElementById('matrix');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  function resize(){
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initDrops();
  }

  const fontSize = 16;
  let columns;
  let drops = [];

  const chars = '110000010001010000101010100101010101100101010';

  function initDrops(){
    columns = Math.floor(width / fontSize);
    drops = new Array(columns).fill(0).map(()=> Math.floor(Math.random()*height/fontSize));
  }

  function draw(){
    ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
    ctx.fillRect(0,0,width,height);
    ctx.fillStyle = '#00ff88';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++){
      const text = chars.charAt(Math.floor(Math.random() * chars.length));
      const x = i * fontSize;
      const y = drops[i] * fontSize;
      ctx.fillText(text, x, y);

      if (y > height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
})();

