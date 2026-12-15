// قائمة مباريات اليوم (أضف أو عدّل المباريات هنا مباشرة)
const todayMatches = [
  {
    status: 'upcoming',
    statusText: '18:00',
    home: { name: 'الاتحاد السكندري', logo: 'ات' },
    away: { name: 'القناة', logo: 'قن' },
    centerType: 'vs',
    watchText: 'شاهد البث',
    watchUrl: 'https://www.onsport.tv/',
    footer: 'ON Sport 1',
  },
  {
    status: 'upcoming',
    statusText: '18:00',
    home: { name: 'سيراميكا كليوباترا', logo: 'سر' },
    away: { name: 'وادي دجلة', logo: 'ود' },
    centerType: 'vs',
    watchText: 'شاهد البث',
    watchUrl: 'https://www.onsport.tv/',
    footer: 'ON Sport Max',
  },
  {
    status: 'finished',
    statusText: 'انتهت',
    home: { name: 'ابو قير للاسمدة', logo: 'اب' },
    away: { name: 'الجونة', logo: 'جو' },
    centerType: 'score',
    score: ['0', '0'],
    watchText: 'الملخص',
    watchUrl: '#',
    footer: 'ON Sport',
  },
  {
    status: 'upcoming',
    statusText: '21:00',
    home: {
      name: 'ريال مدريد',
      logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg'
    },
    away: {
      name: 'إشبيلية',
      logo: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg'
    },
    centerType: 'vs',
    watchText: 'شاهد البث',
    watchUrl: 'https://shahid.mbc.net/ar/sports',
    footer: 'Shahid VIP',
  },
  {
    status: 'upcoming',
    statusText: '20:00',
    home: {
      name: 'برشلونة',
      logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg'
    },
    away: {
      name: 'ريال سرقسطة',
      logo: 'https://upload.wikimedia.org/wikipedia/en/8/8c/Real_Zaragoza_logo.svg'
    },
    centerType: 'vs',
    watchText: 'شاهد البث',
    watchUrl: 'https://shahid.mbc.net/ar/sports',
    footer: 'Shahid VIP',
  },
];

function renderTeamLogo(logo) {
  if (logo && logo.startsWith('http')) {
    return `<img src="${logo}" alt="logo" loading="lazy">`;
  }
  return logo;
}

function renderTodayMatches() {
  const container = document.getElementById('matchesList');
  const countBadge = document.getElementById('matchesCount');
  if (!container) return;

  container.innerHTML = '';
  if (countBadge) countBadge.textContent = todayMatches.length;

  todayMatches.forEach(match => {
    const card = document.createElement('div');
    card.className = 'match-card';

    const centerHtml = match.centerType === 'score'
      ? `<div class="score-badge"><span>${match.score[0]}</span><span>-</span><span>${match.score[1]}</span></div>`
      : `<div class="vs-badge">ضد</div>`;

    const statusClass = match.status === 'finished' ? 'finished' : 'upcoming';
    const watchHtml = match.watchUrl
      ? `<a href="${match.watchUrl}" target="_blank" rel="noopener" class="watch-btn">${match.watchText}</a>`
      : `<button class="watch-btn">${match.watchText}</button>`;

    card.innerHTML = `
      <div class="match-status-bar">
        <span class="match-status ${statusClass}">${match.statusText}</span>
      </div>
      <div class="match-body">
        <div class="team">
          <div class="team-logo">${renderTeamLogo(match.home.logo)}</div>
          <span class="team-name">${match.home.name}</span>
        </div>
        <div class="match-center">
          ${centerHtml}
          ${watchHtml}
        </div>
        <div class="team">
          <div class="team-logo">${renderTeamLogo(match.away.logo)}</div>
          <span class="team-name">${match.away.name}</span>
        </div>
      </div>
      <div class="match-footer">
        <span class="match-league-note">${match.footer || ''}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderTodayMatches();
});
