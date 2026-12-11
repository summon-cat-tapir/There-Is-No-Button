/* ============================================================
 * 第二关：假按钮 -> 掉螺丝刀 -> 拾取 -> 拧螺丝 -> 面板坠落
 * ============================================================ */

var bigBtn = document.getElementById('bigBtn');
var panel = document.getElementById('panel');
var tip = document.getElementById('tip');
var closeX = document.getElementById('closeX');
var screwdriver = document.getElementById('screwdriver');
var screws = document.querySelectorAll('.screw');
var sysStatus = document.getElementById('sys-status');

var clickCount = 0, NEED_CLICKS = 5;
var toolDropped = false;
var holding = false;
var screwsLeft = 4;
var finished = false;
var btnTips = [
  '这个按钮是坏的。',
  '怎么还在点？',
  '真的是坏的。',
  '等等……',
  '好像有东西掉下来了。'
];

/* ---------- 假按钮 ---------- */
bigBtn.onclick = function () {
  if (finished) return;
  bigBtn.classList.remove('shake');
  void bigBtn.offsetWidth;
  bigBtn.classList.add('shake');
  clickCount++;
  if (clickCount <= btnTips.length) tip.innerText = btnTips[clickCount - 1];
  sysStatus.innerText = '警告：数据溢出';
  sysStatus.style.color = '#ffd166';
  if (clickCount >= NEED_CLICKS && !toolDropped) {
    toolDropped = true;
    screwdriver.classList.add('drop');
  }
};

/* ---------- 假关闭键：点击后消失，露出第4颗螺丝 ---------- */
closeX.onclick = function (e) {
  e.stopPropagation();
  tip.innerText = '这个叉号是假的……';
  sysStatus.innerText = '关闭程序失败';
  sysStatus.style.color = '#e74c3c';
};

/* ---------- 拾取螺丝刀 ---------- */
screwdriver.onclick = function (e) {
  e.stopPropagation();
  if (!toolDropped || finished || holding) return;
  holding = true;
  screwdriver.classList.add('carried');
  screwdriver.style.left = e.clientX + 'px';
  screwdriver.style.top = e.clientY + 'px';
  sysStatus.innerText = '警告：已装载器械';
  sysStatus.style.color = '#ffd166';
};

document.addEventListener('mousemove', function (e) {
  if (!holding) return;
  screwdriver.style.left = e.clientX + 'px';
  screwdriver.style.top = e.clientY + 'px';
});

/* 点击空白处放下螺丝刀 */
document.addEventListener('click', function (e) {
  if (!holding || finished) return;
  if (e.target.classList.contains('screw') ||
      e.target.id === 'bigBtn' ||
      e.target.id === 'closeX' ||
      e.target.id === 'screwdriver') return;
  holding = false;
  screwdriver.classList.remove('carried');
  screwdriver.style.left = '';
  screwdriver.style.top = '';
  tip.innerText = '对，放下它。';
  sysStatus.innerText = '器械已卸下';
  sysStatus.style.color = '#4caf50';
});

/* ---------- 拧螺丝 ---------- */
screws.forEach(function (screw) {
  screw.onclick = function (e) {
    e.stopPropagation();
    if (finished || this.classList.contains('removed')) return;
    if (!holding) {
      screwdriver.classList.remove('wiggle');
      void screwdriver.offsetWidth;
      screwdriver.classList.add('wiggle');
      sysStatus.innerText = '遭受攻击';
      sysStatus.style.color = '#e74c3c';
      return;
    }
    this.classList.add('removed');
    screwsLeft--;
    sysStatus.innerText = '结构稳定性下降';
    sysStatus.style.color = '#ffd166';

    if (screwsLeft > 0) {
      tip.innerText = '螺丝掉下去了！别动它，只剩 ' + screwsLeft + ' 颗了！';
    } else {
      tip.innerText = '哦不，面板要掉下去了……';
      finished = true;
      sysStatus.innerText = '面板已摧毁';
      sysStatus.style.color = '#e74c3c';
      localStorage.setItem('page2_clear', 'true');
      panel.classList.add('fall');
      setTimeout(function () { location.href = 'level3.html'; }, 1500);
    }
  };
});