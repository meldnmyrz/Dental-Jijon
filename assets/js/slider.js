/**
 * DENTAL JIJÓN — CLÍNICA DENTAL EN ACAPULCO Y CRUZ GRANDE
 * Interactive Star Services Protocol Switcher
 */

function initStarServiceTabs() {
  const tabBtns = document.querySelectorAll('[data-star-target]');
  const panels = document.querySelectorAll('.star-detail-panel');

  if (!tabBtns.length || !panels.length) return;

  function activateTab(targetId) {
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-star-target') === targetId);
    });
    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === targetId);
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-star-target');
      if (targetId) activateTab(targetId);
    });
  });

  // Support deep linking via URL hash (#ortodoncia, #protesis, #carillas)
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById(`panel-${hash}`)) {
    activateTab(`panel-${hash}`);
  }
}

document.addEventListener('DOMContentLoaded', initStarServiceTabs);
