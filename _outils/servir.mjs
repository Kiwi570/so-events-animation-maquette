import { demarrerServeur } from '../_audit/serveur.mjs';
const s = await demarrerServeur(process.cwd(), { port: 4173 });
console.log('serveur', s?.url || s?.port || 4173);
setInterval(() => {}, 1 << 30);
