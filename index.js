/* ============================================================
 * 首页：读取通关进度点亮卡片徽章 + 重置按钮
 * ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  var progress = getProgress();
  var status = document.getElementById('sys-status');

  function markClear(cardId, cleared) {
    if (!cleared) return;
    var badge = document.querySelector('#' + cardId + ' .level-badge');
    if (!badge) return;
    badge.textContent = '已通关';
    badge.classList.add('clear');
  }
  markClear('card-level1', progress.level1);
  markClear('card-level2', progress.level2);
  markClear('card-level3', progress.level3);

  var resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (!resetProgress()) return;
      document.querySelectorAll('.level-badge').forEach(function (badge) {
        badge.textContent = '未通关';
        badge.classList.remove('clear');
      });
      document.querySelectorAll('.nav-links a.cleared').forEach(function (a) {
        a.classList.remove('cleared');
      });
      if (status) {
        status.textContent = '记忆已重置';
        status.style.color = '#ffd166';
        setTimeout(function () {
          status.textContent = '系统就绪';
          status.style.color = '#4caf50';
        }, 1800);
      }
    });
  }
});