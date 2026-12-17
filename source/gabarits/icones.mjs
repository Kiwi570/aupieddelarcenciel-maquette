/* Icônes dessinées du projet (trait, couleur héritée : currentColor). Décoratives : aria-hidden. */
const svg = (vb, corps, classe = 'icone') => `<svg class="${classe}" viewBox="${vb}" aria-hidden="true" focusable="false">${corps}</svg>`;

export const ANIMAUX = {
  poney: svg('0 0 48 48', '<path d="M31 9l2-6 3 6c5 3 8 9 8 15v6c0 4-3 6-6 5l-6-2-1 9H15V27c0-10 7-17 16-18z"/><path d="M24 11c-5 3-8 9-8 15M29 10c-3 4-4 10-3 16"/><circle cx="35" cy="20" r="1.7" class="plein"/><path d="M40 31h1"/>'),
  chevre: svg('0 0 48 48', '<path d="M24 14c-6 0-9 5-9 11 0 7 4 12 9 14 5-2 9-7 9-14 0-6-3-11-9-11z"/><path d="M19 15c-2-5-7-8-11-7 4 1 7 4 8 9M29 15c2-5 7-8 11-7-4 1-7 4-8 9"/><path d="M15 21l-8 1 7 4M33 21l8 1-7 4"/><circle cx="20.5" cy="24" r="1.6" class="plein"/><circle cx="27.5" cy="24" r="1.6" class="plein"/><path d="M22 39l2 6 2-6"/>'),
  cochon: svg('0 0 48 48', '<circle cx="24" cy="26" r="15"/><path d="M13 16l-3-9 9 5M35 16l3-9-9 5"/><ellipse cx="24" cy="30" rx="6.5" ry="4.8"/><circle cx="21.6" cy="30" r="1.2" class="plein"/><circle cx="26.4" cy="30" r="1.2" class="plein"/><circle cx="18.5" cy="22" r="1.6" class="plein"/><circle cx="29.5" cy="22" r="1.6" class="plein"/>'),
  poule: svg('0 0 48 48', '<path d="M12 31c-1-10 7-17 16-17 2-5 7-7 11-4l5-1-3 4c1 2 1 4 0 6-2 11-10 17-19 16-5 0-9-2-10-4z"/><path d="M36 9c0-3 3-4 4-2 1-2 4-1 3 2"/><path d="M19 28c4 4 10 4 13 0"/><path d="M22 41v5M28 41v5"/><path d="M12 31c-4-2-6-7-5-12 3 2 5 5 6 8"/><circle cx="37" cy="14" r="1.5" class="plein"/>'),
};

export const SAISONS = {
  carnaval: svg('0 0 48 48', '<path d="M6 20c6-4 12-4 18 0 6-4 12-4 18 0-1 9-6 14-11 14-3 0-5-2-7-5-2 3-4 5-7 5-5 0-10-5-11-14z"/><circle cx="15" cy="23" r="3"/><circle cx="33" cy="23" r="3"/>', 'icone icone--saison'),
  paques: svg('0 0 48 48', '<path d="M24 6c8 0 14 12 14 21s-6 15-14 15-14-6-14-15S16 6 24 6z"/><path d="M12 26l6-4 6 4 6-4 6 4" fill="none"/>', 'icone icone--saison'),
  ete: svg('0 0 48 48', '<circle cx="24" cy="24" r="9"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5" fill="none"/>', 'icone icone--saison'),
  toussaint: svg('0 0 48 48', '<path d="M24 4c6 8 14 10 14 20 0 9-6 15-14 18C16 39 10 33 10 24 10 14 18 12 24 4z"/><path d="M24 12v32" fill="none"/>', 'icone icone--saison'),
};

/* Empreinte de botte d'enfant (semelle et talon). */
export const BOTTE = '<path d="M0-10c4 0 6 3 6 7 0 3-2 5-2 7H-4c0-2-2-4-2-7 0-4 2-7 6-7z"/><path d="M-3.6 6h7.2c.4 0 .6.3.6.7C4 9 2.4 10.5 0 10.5S-4 9-4.2 6.7c0-.4.2-.7.6-.7z"/>';

/* Arc-en-ciel en anneau autour d'une arche de largeur 100 (centre de l'arche en 50,50) : rouge dehors, violet dedans. */
export const COULEURS_ARC = ['#DF6761', '#F49C54', '#F6DE6A', '#8BB17E', '#6E8BB0', '#9C76A5'];
export const anneau = (classe, attrs = '') => `<svg class="${classe}" viewBox="-22 -22 144 72" aria-hidden="true" focusable="false"${attrs ? ' ' + attrs : ''}>${COULEURS_ARC.map((c, i) => { const r = 69.5 - i * 3.5; return `<path class="arc-bande" d="M${(50 - r).toFixed(1)} 50 A${r} ${r} 0 0 1 ${(50 + r).toFixed(1)} 50" pathLength="1" stroke="${c}"/>`; }).join('')}</svg>`;

/* Brins d'herbe au pied de l'ouverture (tirage fixe : la page est identique à chaque génération). */
export function herbe() {
  let s = 7;
  const alea = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const couches = [[], [], []];
  const verts = ['#B9D08F', '#97B970', '#6F9A55'];
  for (let i = 0; i < 150; i++) {
    const x = (i / 150) * 1440 + alea() * 8, h = 18 + alea() * 34, c = i % 3, pen = (alea() - 0.5) * 14;
    couches[c].push(`<path d="M${x.toFixed(1)} 64 Q${(x + pen * 0.3).toFixed(1)} ${(64 - h * 0.6).toFixed(1)} ${(x + pen).toFixed(1)} ${(64 - h).toFixed(1)} Q${(x + pen * 0.3 + 2.6).toFixed(1)} ${(64 - h * 0.55).toFixed(1)} ${(x + 5).toFixed(1)} 64z"/>`);
  }
  return `<svg class="herbe" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-effet="herbe-ondule" data-boucle-css>${couches.map((c, i) => `<g class="herbe-couche herbe-couche--${i + 1}" fill="${verts[i]}">${c.join('')}</g>`).join('')}</svg>`;
}

/* Plume d'oiseau (canetons, poules) : en image de fond des plumes qui tombent. */
export const PLUME = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 60'%3E%3Cpath d='M12 2C4 14 2 34 12 58 22 34 20 14 12 2z' fill='%23FFFDF6' stroke='%23D9CFB4' stroke-width='1'/%3E%3Cpath d='M12 5v53' stroke='%23C9B88E' stroke-width='1.3' fill='none'/%3E%3Cpath d='M12 18l-6-5M12 26l-7-5M12 34l-6-5M12 42l-5-4M12 22l6-5M12 30l7-5M12 38l6-5' stroke='%23E7DDC4' stroke-width='1' fill='none'/%3E%3C/svg%3E";
