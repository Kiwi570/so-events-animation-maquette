/* Pictogrammes au trait, dessinés pour le projet (24 × 24, trait en currentColor). */
import { brut } from '../../outils/gabarit.mjs';

const T = {
  particuliers: '<path d="M8 3h8l-1 6a3 3 0 0 1-6 0z"/><path d="M12 12v7M8.5 21h7"/><path d="M17.5 4.5l2-1M18.5 7.5h2.2"/>',
  entreprises: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8.5 21h7"/>',
  collectivites: '<path d="M3 10l9-6 9 6"/><path d="M5 10v9M9.5 10v9M14.5 10v9M19 10v9M3 21h18"/>',
  casque: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="7" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="7" rx="1.5"/>',
  projecteur: '<path d="M12 21V12"/><path d="M8 21h8"/><path d="M7 4h10l-2 8H9z"/><path d="M4 2l3 2M20 2l-3 2"/>',
  plan: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 2.5h6v3H9zM8 10h8M8 14h8M8 18h5"/>',
  alliances: '<circle cx="9" cy="14" r="5.5"/><circle cx="15" cy="12" r="5.5"/><path d="M13.5 4.5l1.5-2 1.5 2"/>',
  enceinte: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><circle cx="12" cy="14.5" r="3.6"/><circle cx="12" cy="7" r="1.6"/>',
  platine: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="10" cy="12" r="4.2"/><circle cx="10" cy="12" r=".9"/><path d="M17.5 8v6l-2.5 2.5"/>',
  appareil: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',
  fleur: '<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8C11 3.5 13 3.5 12 6.8M14.2 9c3.3-1 3.3 1 0 0M12 11.2c1 3.3-1 3.3 0 0M9.8 9c-3.3 1-3.3-1 0 0"/><path d="M12 13v8M12 17c-2.5-.2-4-1.6-4.5-3.5M12 19c2.3-.3 3.6-1.6 4-3.2"/>',
  lieu: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',
  telephone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  courriel: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6l8.5 7 8.5-7"/>',
  bulle: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>',
  carte: '<path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18.5" cy="18" r="2.2"/>',
};

export const icone = (nom, classe = '') => brut(`<svg class="icone ${classe}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${T[nom] || ''}</svg>`);
