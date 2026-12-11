/* ============================================================
 * 第三关：点 No 三次 -> 真按钮显现 -> 烟花粒子系统
 * ============================================================ */

var noWord = document.getElementById('noWord');
var tip = document.getElementById('tip');
var realBtn = document.getElementById('realBtn');
var sysStatus = document.getElementById('sys-status');

var clickCount = 0;
var fired = false;
var tipTexts = ['不要点它！', '再点它就要掉下去了！', '……那个 no 被你点掉了。'];

/* ---------- 点 No ---------- */
noWord.onclick = function () {
  if (clickCount >= 3) return;
  clickCount++;
  noWord.classList.remove('no-shake');
  void noWord.offsetWidth;
  noWord.classList.add('no-shake');
  sysStatus.innerText = '受到外力攻击';
  sysStatus.style.color = '#ffd166';

  if (clickCount <= 2) {
    tip.innerText = tipTexts[clickCount - 1];
  } else {
    noWord.classList.add('no-fall');
    setTimeout(function () {
      noWord.style.display = 'none';
      tip.innerText = tipTexts[2];
      realBtn.style.display = 'block';
      sysStatus.innerText = '语法结构破坏';
      sysStatus.style.color = '#e74c3c';
    }, 800);
  }
};

/* ---------- 真按钮 ---------- */
realBtn.onclick = function () {
  if (fired) return;
  fired = true;
  tip.innerText = '你找到它了。';
  sysStatus.innerText = '系统已破解 🎉';
  sysStatus.style.color = '#00bcd4';
  realBtn.innerText = 'real button';
  realBtn.style.background = '#4caf50';
  localStorage.setItem('page3_clear', 'true');
  startFireworks();
};

/* ---------- 烟花粒子 ---------- */
function startFireworks() {
  if (document.getElementById('fireworksCanvas')) return;

  var canvas = document.createElement('canvas');
  canvas.id = 'fireworksCanvas';
  document.body.appendChild(canvas);

  var ctx = canvas.getContext('2d');
  var w = canvas.width = window.innerWidth;
  var h = canvas.height = window.innerHeight;
  var particles = [];
  var colors = ['#ffd166', '#ff6b6b', '#4a7dff', '#00bcd4', '#ff9f43', '#a29bfe'];

  function Particle(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    var angle = Math.random() * Math.PI * 2;
    var speed = Math.random() * 3.5 + 1;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.friction = 0.98;
    this.gravity = 0.03;
    this.alpha = 1;
    this.decay = 0.005;
    this.size = Math.random() * 1.5 + 1;
    this.trail = [];
    this.trailLength = 20;
  }

  Particle.prototype.update = function () {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > this.trailLength) this.trail.shift();
    this.vx *= this.friction;
    this.vy = this.vy * this.friction + this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  };

  Particle.prototype.draw = function () {
    if (this.trail.length < 2) return;
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.moveTo(this.trail[0].x, this.trail[0].y);
    for (var i = 1; i < this.trail.length; i++) {
      ctx.lineTo(this.trail[i].x, this.trail[i].y);
    }
    ctx.strokeStyle = this.color;
    ctx.lineWidth = this.size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  };

  var fireworkInterval = setInterval(function () {
    var x = Math.random() * w;
    var y = Math.random() * (h * 0.6) + h * 0.1;
    var color = colors[Math.floor(Math.random() * colors.length)];
    var count = Math.floor(Math.random() * 60) + 80;
    for (var i = 0; i < count; i++) {
      particles.push(new Particle(x, y, color));
    }
  }, 1000);

  function animate() {
    if (!document.getElementById('fireworksCanvas')) return;
    ctx.clearRect(0, 0, w, h);
    for (var i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0) particles.splice(i, 1);
    }
    requestAnimationFrame(animate);
  }
  animate();

  setTimeout(function () {
    clearInterval(fireworkInterval);
    setTimeout(function () {
      if (canvas.parentNode) document.body.removeChild(canvas);
    }, 5000);
  }, 10000);
}