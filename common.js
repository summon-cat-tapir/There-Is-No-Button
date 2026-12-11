/* ============================================================
 * 公共工具：进度读取、重置、导航已通关标记
 * localStorage 只记录通关状态，不做页面跳转拦截
 * ============================================================ */

function getProgress() {
  return {
    level1: localStorage.getItem('page1_clear') === 'true',
    level2: localStorage.getItem('page2_clear') === 'true',
    level3: localStorage.getItem('page3_clear') === 'true'
  };
}

function resetProgress() {
  if (!confirm('确定要重置吗？它会一直记得你。')) return false;
  localStorage.removeItem('page1_clear');
  localStorage.removeItem('page2_clear');
  localStorage.removeItem('page3_clear');
  return true;
}

/* 给已通关的导航链接加 ✓ */
function markNavCleared() {
  var p = getProgress();
  var map = {
    'nav-level1': p.level1,
    'nav-level2': p.level2,
    'nav-level3': p.level3
  };
  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el && map[id]) el.classList.add('cleared');
  });
}

document.addEventListener('DOMContentLoaded', markNavCleared);