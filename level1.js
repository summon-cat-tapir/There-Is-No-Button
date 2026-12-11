/* ============================================================
 * 第一关：真按钮躲避 + 点击掉落 + 写入通关标记
 * ============================================================ */

var grid = document.getElementById('grid');
var tip = document.getElementById('tip');
var sysStatus = document.getElementById('sys-status');
var TOTAL = 96;
var realIndex = Math.floor(Math.random() * TOTAL);
var realCell = null, realBtn = null, bubble = null;
var finished = false;
var dropped = false;

/* ---------- 初始化网格 ---------- */
for (var i = 0; i < TOTAL; i++) {
  var cell = document.createElement('div');
  cell.className = 'cell';
  var btn = document.createElement('button');
  btn.className = 'btn';
  btn.innerText = 'button';

  if (i === realIndex) {
    bubble = document.createElement('span');
    bubble.className = 'bubble';
    cell.appendChild(bubble);
    realCell = cell;
    realBtn = btn;
    btn.onclick = hitReal;
  } else {
    btn.onclick = (function (b) {
      return function () {
        b.classList.add('fake-hit');
        setTimeout(function () { b.classList.remove('fake-hit'); }, 500);
        sysStatus.innerText = 'EXE 未响应';
        sysStatus.style.color = '#e74c3c';
        setTimeout(function () {
          if (!finished) {
            sysStatus.innerText = '运行正常';
            sysStatus.style.color = '#4caf50';
          }
        }, 1500);
      };
    })(btn);
  }
  cell.appendChild(btn);
  grid.appendChild(cell);
}

/* ---------- 鼠标跟踪 ---------- */
var mouseX = -999, mouseY = -999, hovering = false;
document.addEventListener('mousemove', function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
});
realBtn.addEventListener('mouseenter', function () { hovering = true; });
realBtn.addEventListener('mouseleave', function () { hovering = false; });

var MAX_RANGE = 300;

function loop() {
  if (finished) return;
  var rect = realCell.getBoundingClientRect();
  var cx = rect.left + rect.width / 2;
  var cy = rect.top + rect.height / 2;
  var dist = Math.hypot(cx - mouseX, cy - mouseY);
  var scared = hovering || dist < MAX_RANGE;

  var amp = hovering ? 9 : (dist < MAX_RANGE ? (1 - dist / MAX_RANGE) * 4 : 0);
  realBtn.style.transform = amp > 0.3
    ? 'translate(' + ((Math.random() * 2 - 1) * amp).toFixed(2) + 'px,' +
      ((Math.random() * 2 - 1) * amp).toFixed(2) + 'px)'
    : '';

  var glow = hovering ? 20 : (dist < MAX_RANGE ? (1 - dist / MAX_RANGE) * 14 : 0);
  realBtn.style.boxShadow = glow > 0.5
    ? '0 0 ' + glow.toFixed(1) + 'px rgba(255,209,102,' + (glow / 20).toFixed(2) + ')'
    : '';

  if (hovering) {
    bubble.innerText = '不要点我！';
    bubble.classList.add('show');
  } else if (dist < 110) {
    bubble.innerText = '别过来！';
    bubble.classList.add('show');
  } else {
    bubble.classList.remove('show');
  }

  if (sysStatus.innerText !== 'EXE 未响应' && sysStatus.innerText !== 'Error 404') {
    sysStatus.innerText = scared ? '害怕 ⚠️' : '运行正常';
    sysStatus.style.color = scared ? '#ffd166' : '#4caf50';
  }
  requestAnimationFrame(loop);
}
loop();

/* ---------- 点中真按钮 ---------- */
function hitReal() {
  if (finished) return;
  finished = true;
  bubble.innerText = '啊————';
  bubble.classList.add('show');
  tip.innerText = '它掉下去了……';
  realBtn.style.transform = '';
  realBtn.style.boxShadow = '';
  realCell.classList.add('jolt');
  sysStatus.innerText = 'Error 404';
  sysStatus.style.color = '#e74c3c';
  setTimeout(dropToBottom, 380);
}

/* ---------- 掉落动画 ---------- */
function dropToBottom() {
  if (dropped) return;
  dropped = true;
  realCell.classList.remove('jolt');
  void realCell.offsetWidth;
  var rect = realBtn.getBoundingClientRect();

  var clone = realBtn.cloneNode(true);
  clone.id = 'fallenBtn';
  clone.innerText = 'button';
  clone.style.left = rect.left + 'px';
  clone.style.top = rect.top + 'px';
  clone.style.width = rect.width + 'px';
  clone.style.height = rect.height + 'px';
  clone.style.fontSize = '13px';
  clone.style.transform = 'rotate(0deg)';
  document.body.appendChild(clone);

  realBtn.style.visibility = 'hidden';
  bubble.classList.remove('show');

  void clone.offsetWidth;
  clone.style.left = rect.left + 'px';
  clone.style.top = (window.innerHeight - rect.height - 50) + 'px';
  clone.style.transform = 'rotate(720deg)';

  setTimeout(function () {
    clone.style.transition = 'none';
    clone.style.transform = 'rotate(0deg)';
    clone.classList.add('landed');
    clone.innerText = 'true button';
    tip.innerText = '按钮掉到底部了。';
    sysStatus.innerText = '等待重启';
    sysStatus.style.color = '#00bcd4';
    clone.onclick = function () {
      localStorage.setItem('page1_clear', 'true');
      location.href = 'level2.html';
    };
  }, 2000);
}