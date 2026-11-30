function syncCard(skill) {
  const mask = plans[skill.id].reduce((bits, index) => bits | (1 << index), 0);
  const href = new URL(location.href);
  href.hash = 'sync/' + skill.id + '/' + mask;
  const qr = new DemoQRCode(-1, 0);
  qr.addData(href.href);
  qr.make();
  const cells = [];
  const size = qr.getModuleCount();
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (qr.isDark(y, x)) cells.push('M' + x + ' ' + y + 'h1v1h-1z');
    }
  }
  return `<section class="sync-card"><h3>Sync with Aleem.ai</h3>
    <p>Scan to open a demo copy of your ${esc(skill.label)} plan.</p>
    <svg viewBox="-4 -4 ${size+8} ${size+8}" role="img" aria-label="QR code for the demo plan" shape-rendering="crispEdges"><path d="${cells.join('')}"/></svg>
    <a href="${esc(href.href)}">Open demo plan</a></section>`;
}

function sharedPlan(skill, mask) {
  return `<main class="page"><a class="back" href="#dashboard/${skill.id}">← SkillGraph</a>
    <p class="eyebrow">Aleem.ai sync · Demo preview</p>
    <h1>${esc(skill.label)}</h1><p>Learning plan snapshot</p>
    <ol class="shared-tasks">${breakdowns[skill.id].map((task, i) =>
      `<li>${esc(task)} <small>${(mask & (1 << i)) ? 'Completed' : 'To do'}</small></li>`
    ).join('')}</ol></main>`;
}

