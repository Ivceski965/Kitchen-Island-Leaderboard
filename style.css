// Tabs shown at the top. Add a new stat here to get a new tab.
const MODES = [
  { key: 'kills',  label: 'Kills' },
  { key: 'kd',     label: 'K/D' },
  { key: 'deaths', label: 'Deaths' },
  { key: 'rounds', label: 'Rounds' }
];

// Gtags: set with "tag": "<key>" in data.js. Add a new one here to make a new tag.
const TAGS = {
  winner:   { icon: '👑',  label: 'EVENT WINNER',   cls: 'purple' },
  attendee: { icon: '🎟️', label: 'EVENT ATTENDEE', cls: 'purple' },
  staff:    { icon: '🛠️', label: 'NORTHWOOD STAFF', cls: 'blue' }
};

let players = [];
let mode = 'kills';
let query = '';
let activeOnly = false;
let showTags = true;

const fmt = n => n.toLocaleString('en-AU');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function load() {
  players = PLAYERS.map(p => ({ ...p, kd: p.deaths ? p.kills / p.deaths : p.kills }));
  renderTabs();
  render();
}

function renderTabs() {
  document.getElementById('tabs').innerHTML = MODES.map(m =>
    `<button class="tab ${m.key === mode ? 'on' : ''}" data-k="${m.key}">${m.label}</button>`
  ).join('');
}

function render() {
  // When "Active players only" is on, retired players are removed before ranking,
  // so ranks are recalculated among active players.
  const pool = activeOnly ? players.filter(p => !p.retired) : players;
  const ranked = [...pool]
    .sort((a, b) => b[mode] - a[mode])
    .map((p, i) => ({ p, rank: i + 1 }))
    .filter(x => x.p.player.toLowerCase().includes(query));

  document.getElementById('sub').textContent =
    `${pool.length} ${activeOnly ? 'active ' : ''}players ranked by ${MODES.find(m => m.key === mode).label}`;

  document.getElementById('rows').innerHTML = ranked.length
    ? ranked.map(({ p, rank }) => rowHtml(p, rank)).join('')
    : '<div class="empty">No players found</div>';
}

function rowHtml(p, rank) {
  const tier = rank <= 3 ? 't' + rank : rank <= 10 ? 'm' : 'l';
  const cell = key => 'num' + (key === mode ? ' act' : '');
  const retired = p.retired ? ' retired' : '';
  const tag = showTags ? TAGS[p.tag] : null;
  const tagClass = tag ? ' tag-' + tag.cls : '';
  const tagBadge = tag ? `<span class="badge ${tag.cls}">${tag.icon} ${tag.label}</span>` : '';
  const badge = tagBadge + (p.retired ? '<span class="badge">RETIRED</span>' : '');
  return `<div class="row ${tier}${retired}${tagClass}">
    <span class="rank">${rank}.</span>
    <span class="name"><span class="pname">${esc(p.player)}</span>${badge}</span>
    <span class="${cell('kills')}">${fmt(p.kills)}</span>
    <span class="${cell('kd')}">${p.kd.toFixed(2)}</span>
    <span class="${cell('deaths')}">${fmt(p.deaths)}</span>
    <span class="${cell('rounds')}">${fmt(p.rounds)}</span>
    <span class="num">${fmt(p.xp)}</span>
    <span class="num">${fmt(p.level)}</span>
  </div>`;
}

document.getElementById('tabs').addEventListener('click', e => {
  const btn = e.target.closest('.tab');
  if (!btn) return;
  mode = btn.dataset.k;
  renderTabs();
  render();
});

document.getElementById('q').addEventListener('input', e => {
  query = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById('showTags').addEventListener('change', e => {
  showTags = e.target.checked;
  render();
});

document.getElementById('activeOnly').addEventListener('click', e => {
  activeOnly = !activeOnly;
  e.currentTarget.classList.toggle('on', activeOnly);
  e.currentTarget.setAttribute('aria-pressed', activeOnly);
  render();
});

load();
