/* Démo Vendoo : boutique fictive « Kalia Shop » (données inventées). Rien n'est envoyé à un serveur, rien n'est enregistré. */
(function(){
// Serveur fictif pour filmer l'application Vendoo (boutique « Kalia Shop », données inventées)
const VID = 'abc1234567';
const now = Date.now();
const d = (min) => { const t = new Date(now - min * 60000); return { date: t.toLocaleDateString('fr-FR'), heure: t.toTimeString().slice(0, 5), t: t.getTime() }; };
const IMG = n => new URL('demo/' + n + '.jpg', location.href).href;
const PAYS = [{ nom: 'Côte d’Ivoire', code: 'CI', actif: true, devise: 'FCFA' }, { nom: 'Sénégal', code: 'SN', actif: true, devise: 'FCFA' }, { nom: 'Bénin', code: 'BJ', actif: false, devise: 'FCFA' }, { nom: 'Togo', code: 'TG', actif: false, devise: 'FCFA' }, { nom: 'Cameroun', code: 'CM', actif: false, devise: 'FCFA' }];
const prix = (p1, anc, p2, p3) => PAYS.filter(p => p.actif).map(p => ({ pays: p.code, p1: String(p1), ancien: String(anc), p2: String(p2), p3: String(p3), oa: '', oo: '', op: '', jour: '' }));
const avis = [{ nom: 'Fatou D.', texte: 'Reçu en 24 h, très bonne qualité. Je recommande !', note: 5, photo: '', age: '', avatar: '', audio: '', video: '', verifie: true, lieu: 'Abidjan', date: '12/12/2026' }];
const PRODUITS = [
  { id: 'lampe-solaire', enLigne: true, nom: 'Lampe solaire LED 300 W', accroche: 'Fini les coupures : la lumière toute la nuit, sans facture', photos: [IMG('lampe'), IMG('lampe2')], description: 'Une lampe puissante qui se recharge au soleil.', avantages: 'Éclaire 12 h\nÉtanche\nTélécommande incluse', boite: '1 lampe, 1 panneau, 1 télécommande', stock: '', faq: '', options: { type: '', autorite: { photo: '', titre: '', texte: '', qualite: '' }, prudence: '' }, prix: prix(15000, 25000, 27000, 38000), avis },
  { id: 'mixeur-portable', enLigne: true, nom: 'Mixeur portable rechargeable', accroche: 'Tes jus frais partout, en 30 secondes', photos: [IMG('mixeur')], description: 'Petit, puissant, se recharge en USB.', avantages: '6 lames\nUSB\n400 ml', boite: '1 mixeur, 1 câble', stock: '', faq: '', options: { type: '', autorite: { photo: '', titre: '', texte: '', qualite: '' }, prudence: '' }, prix: prix(12500, 20000, 22000, 30000), avis },
  { id: 'montre-sport', enLigne: false, nom: 'Montre connectée Sport', accroche: 'Tes pas, ton sommeil et tes appels au poignet', photos: [IMG('montre')], description: '', avantages: '', boite: '', stock: '', faq: '', options: { type: '', autorite: { photo: '', titre: '', texte: '', qualite: '' }, prudence: '' }, prix: prix(18000, 30000, 32000, 45000), avis: [] },
];
const NOMS = ['Awa Koné', 'Moussa Diop', 'Aminata Traoré', 'Koffi Yao', 'Mariam Sow', 'Ibrahim Bamba', 'Fatou Ndiaye', 'Jean-Marc Kouassi'];
const STATUTS = ['Nouvelle', 'Confirmée', 'Expédiée', 'Livrée', 'Annulée'];
const CMDS = NOMS.map((nom, i) => { const t = d(i * 95 + 7), p = PRODUITS[i % 2], pays = i % 3 ? 'CI' : 'SN';
  return { numero: 'KS' + (1048 - i), date: t.date, heure: t.heure, pays, produit: p.nom, offre: i % 3 === 0 ? '2 pièces' : '1 pièce', qte: i % 3 === 0 ? '2' : '1', nom, tel: '2250' + (7 + i % 2) + '0' + (1 + i) + '2345' + (60 + i), adresse: ['Cocody Angré', 'Yopougon Siporex', 'Dakar Plateau', 'Marcory Zone 4'][i % 4], livraison: '', total: i % 3 === 0 ? 27000 : 15000 - (i % 2) * 2500, devise: 'FCFA', statut: STATUTS[[0, 0, 1, 1, 2, 3, 3, 4][i]], commentaire: '', source: i % 2 ? 'facebook' : 'tiktok', campagne: '', ensemble: '', pub: '' }; });
const ABANDONS = ['Clarisse A.', 'Seydou K.', 'Nadège B.'].map((nom, i) => { const t = d(i * 50 + 80); return { date: t.date, heure: t.heure, pays: 'CI', produit: PRODUITS[i % 2].nom, offre: '1 pièce', prix: '15000', nom, tel: '22505' + (4 + i) + '112233' + i, adresse: 'Abobo', source: 'facebook', pub: '', lien: 'https://wa.me/', suivi: i === 2 ? 'Rappelé' : '' }; });
function dash() {
  const ca = CMDS.reduce((s, c) => s + (c.statut !== 'Annulée' ? c.total : 0), 0);
  return { ok: true, periode: 'jour', parJour: false, debut: '', fin: '', etiquettes: ['08h', '10h', '12h', '14h', '16h', '18h'], partiel: 5, live: 3, liveParProduit: { 'Lampe solaire LED 300 W': 2, 'Mixeur portable rechargeable': 1 },
    cur: { commandes: CMDS.length, ca: { FCFA: ca }, caLivre: { FCFA: 30000 }, livrees: 2, livreesCmd: 2, annulees: 1, retournees: 0, confirmees: 2, visites: 412 },
    prev: { commandes: 5, ca: { FCFA: 76000 }, caLivre: {}, livrees: 1, livreesCmd: 1, annulees: 0, retournees: 0, confirmees: 1, visites: 298 },
    serie: { ventes: [15000, 27000, 12500, 30000, 27000, 15000], commandes: [1, 2, 1, 2, 1, 1], visites: [40, 75, 66, 90, 81, 60] }, serieP: { ventes: [12500, 15000, 0, 27000, 12500, 9000], commandes: [1, 1, 0, 2, 1, 0], visites: [30, 50, 41, 70, 60, 47] },
    devise: 'FCFA', commandes: CMDS, abandons: ABANDONS, statuts: STATUTS, dernier: { numero: CMDS[0].numero, total: CMDS[0].total, devise: 'FCFA', produit: CMDS[0].produit, nom: CMDS[0].nom, pays: 'CI' },
    sheetUrl: 'https://docs.google.com/spreadsheets/d/exemple/edit', boutique: 'Kalia Shop', onesignal: 'x', notifs: 2, vendoo: { statut: 'essai', expire: '23/12/2026', jours: 6 } };
}
const BOUTIQUES = { ok: true, max: 30, abonne: true, partage: 'vendoo@exemple.com', paysListe: PAYS.map(p => ({ nom: p.nom, code: p.code })), boutiques: [{ code: '', nom: 'Kalia Shop', sheetUrl: 'https://docs.google.com/spreadsheets/d/exemple/edit', active: true, principale: true, pays: 'CI, SN' }] };
const REG = { 'WhatsApp des commandes': '2250700000000', 'Après la commande (MERCI = page de remerciement / WHATSAPP = le client envoie sur WhatsApp)': 'MERCI', 'Email qui reçoit les commandes (vide = ton Gmail)': '', 'Préfixe n° commande (optionnel)': 'KS', 'Nouvelle commande permise si la précédente est livrée (OUI/NON)': 'OUI', 'Numéros de test (jamais bloqués, séparés par des virgules)': '', 'Notifications de ventes sur le site (OUI/NON)': 'OUI', 'Couleur principale': '#E8590C', 'Logo (lien image, optionnel)': '', 'Bandeau du haut': 'Livraison gratuite · Paiement à la livraison', 'Pixel Facebook (ID)': '', 'Jeton API Conversions Meta (optionnel)': '', 'Code test événements Meta (optionnel)': '', 'Pixel TikTok (ID)': '', 'Jeton Events API TikTok (optionnel)': '', 'Alerte de relance des abandons après (minutes, 0 = jamais)': '5', 'Bloc NB en bas du site (OUI/NON)': 'OUI', 'WhatsApp affiché dans le NB': '', 'IA – clé Gemini (gratuite sur aistudio.google.com)': '', 'IA – clé Groq (gratuite sur console.groq.com)': '', 'Livraison – heure de début (ex. 9)': '9', 'Livraison – heure limite pour le jour même (ex. 16)': '16', 'Livraison – jours sans livraison (ex. dimanche)': 'dimanche' };
for (let i = 1; i <= 4; i++) Object.assign(REG, { ['Garantie ' + i + ' – emoji']: ['🚚', '💵', '✅', '📞'][i - 1], ['Garantie ' + i + ' – titre']: ['Livraison gratuite', 'Paiement à la livraison', 'Satisfait ou remplacé', 'Service client'][i - 1], ['Garantie ' + i + ' – texte']: ['Partout, en 24 à 72 h', 'Tu paies quand tu reçois', 'Échange si problème', 'Sur WhatsApp, 7j/7'][i - 1] });
const TIKTOK = { ok: true, periode: 'jour', devise: 'FCFA', usd: 610, usdHeure: '08:00', usdAuto: true, cible: 3000, cibleBrut: 3000, cibleDevise: 'FCFA', debut: '', fin: '', autres: [],
  promos: [{ depense: 6100, visites: 214, commandes: 3, aConfirmer: 1, enCours: 1, livrees: 1, perdues: 0, ca: 42000, caLivre: 15000, live: 1, liste: CMDS.slice(0, 3).map(c => ({ numero: c.numero, date: c.date, heure: c.heure, nom: c.nom, statut: c.statut, total: c.total, devise: 'FCFA', pays: c.pays })), code: 'lampe1', nom: 'Promo lampe', produit: 'Lampe solaire LED 300 W', cree: '15/12/2026', statut: 'Active', depenseTotal: 10, devise: 'USD', lien: 'https://livraison-gratuite.github.io/boutique/?v=' + VID + '&p=lampe-solaire&tt=lampe1', pays: ['CI'], budget: 10, duree: 2, diffusion: 'En cours', fin: now + 86400000, estimee: true }] };

const H = n => now - n * 60000;
const PREP = [
  { bq: '', boutique: 'Kalia Shop', numero: 'KS1049', t: H(600), date: d(600).date, heure: '21:40', pays: 'CI', code: 'CI', tz: 'Africa/Abidjan', debut: 9, limite: 16, off: [0], produit: 'Lampe solaire LED 300 W', offre: '1 pièce', nom: 'Grace Aka', tel: '2250701556677', adresse: 'Cocody Riviera 3', total: 15000, devise: 'FCFA', statut: 'Nouvelle', test: false, cas: 'hors', k: 1, hors: true, liv: 'demain', page: H(600), pct: 100, fin: H(599), envoye: 0, matin: true, rappel: 0, confirme: 0, recu: 0, reponse: '', photo: '', verif: '', rpPrevu: 0, rpEnvoye: 0, rpAlerte: 0, wa: 'https://wa.me/2250701556677', jourLiv: 'demain', expe: false, acompte: 0 },
  { bq: '', boutique: 'Kalia Shop', numero: 'KS1050', t: H(560), date: d(560).date, heure: '22:20', pays: 'SN', code: 'SN', tz: 'Africa/Dakar', debut: 9, limite: 16, off: [0], produit: 'Mixeur portable rechargeable', offre: '2 pièces', nom: 'Ousmane Fall', tel: '221771234567', adresse: 'Dakar Mermoz', total: 22000, devise: 'FCFA', statut: 'Nouvelle', test: false, cas: 'hors', k: 1, hors: true, liv: 'demain', page: H(560), pct: 100, fin: H(559), envoye: 0, matin: true, rappel: 0, confirme: 0, recu: 0, reponse: '', photo: '', verif: '', rpPrevu: 0, rpEnvoye: 0, rpAlerte: 0, wa: 'https://wa.me/221771234567', jourLiv: 'demain', expe: false, acompte: 0 }];
const AVIS = [
  { t: H(300), statut: 'À relire', prenom: 'Mariam', age: '34 ans', lieu: 'Yopougon', pays: 'CI', produit: 'Lampe solaire LED 300 W', note: 5, texte: 'La lampe éclaire toute la cour, même après minuit. Livrée le lendemain, merci !', photo: '', audio: '', video: '', accord: true, dateLongue: 'mardi 15 décembre', reponses: '' },
  { t: H(900), statut: 'À relire', prenom: 'Koffi', age: '41 ans', lieu: 'Abobo', pays: 'CI', produit: 'Mixeur portable rechargeable', note: 4, texte: 'Pratique pour les jus le matin. La batterie tient bien.', photo: '', audio: '', video: '', accord: true, dateLongue: 'lundi 14 décembre', reponses: '' }];
const PUBS = { ok: true, active: true, devise: 'FCFA', boutiques: 1, seuil: 8, pubs: [
  { source: 'facebook', campagne: 'Lampe solaire - Ventes', ensemble: 'Abidjan 25-55', pub: 'Vidéo coupure courant', boutiques: ['Kalia Shop'], commandes: 14, livrees: 9, perdues: 2, enCours: 3, ca: 210000, caLivre: 135000, visites: 96, abandons: 4, taux: 14.6, tauxLivre: 64.3, verdict: 'reproduire' },
  { source: 'facebook', campagne: 'Mixeur - Ventes', ensemble: 'Dakar large', pub: 'Image jus', boutiques: ['Kalia Shop'], commandes: 2, livrees: 0, perdues: 1, enCours: 1, ca: 25000, caLivre: 0, visites: 71, abandons: 3, taux: 2.8, tauxLivre: 0, verdict: 'arreter' }] };
const POINT = { ok: true, devise: 'FCFA', aide: null, stocks: [],
  points: [{ semaine: '2026-12-07', ca: 312000, pub: 98000, abonnements: 0, achat: 84000, benefice: 130000, note: '' }, { semaine: '2026-11-30', ca: 245000, pub: 91000, abonnements: 0, achat: 66000, benefice: 88000, note: '' }],
  jours: [{ date: '2026-12-16', fin: '', ca: 60000, livres: 4, achat: 16000, pub: 18000, benefice: 26000, note: '', abonnements: 0, stocks: {}, off: '' }, { date: '2026-12-15', fin: '', ca: 45000, livres: 3, achat: 12000, pub: 17500, benefice: 15500, note: '', abonnements: 0, stocks: {}, off: '' }] };
const CORB = { ok: true, jours: 30, maintenant: now, commandes: [Object.assign({}, CMDS[7], { le: now - 86400000, fin: now + 29 * 86400000 })] };
const TESTS = { ok: true, numeros: '+225 07 00 00 00 00', commandes: [{ numero: 'TEST1', date: d(30).date, heure: '14:50', pays: 'CI', produit: 'Lampe solaire LED 300 W', offre: '1 pièce', nom: 'Test', tel: '2250700000000', total: 15000, devise: 'FCFA' }] };
const VOIX = { ok: true, voix: [{ id: 'v1', le: now - 86400000, produit: 'lampe-solaire', nom: 'Lampe – voix off 1', type: 'Voix off', sec: 52, titre: 'Fini les coupures', texte: 'Le courant vient de couper ? Avec la lampe solaire…' }] };
function PUBLIC() {
  const pays = [{ nom: 'Côte d’Ivoire', code: 'CI', indicatif: '225', devise: 'FCFA', codeDevise: 'XOF', whatsapp: '2250700000000', acompte: 0, liv: { debut: 9, limite: 16, off: [0], video: false, tz: 'Africa/Abidjan' } }, { nom: 'Sénégal', code: 'SN', indicatif: '221', devise: 'FCFA', codeDevise: 'XOF', whatsapp: '221770000000', acompte: 0, liv: { debut: 9, limite: 16, off: [0], video: false, tz: 'Africa/Dakar' } }];
  const R = {}; for (const k of Object.keys(REG)) R[k] = REG[k]; R['Nom de la boutique'] = 'Kalia Shop';
  const produits = PRODUITS.filter(x => x.enLigne !== false).map(x => ({ id: x.id, nom: x.nom, accroche: x.accroche, photos: x.photos, description: x.description || '', avantages: String(x.avantages || '').split('\n').filter(Boolean), boite: String(x.boite || '').split(/\n|,/).filter(Boolean), stock: 17, faq: [{ q: 'Combien de temps pour la livraison ?', r: '24 à 72 h selon ta ville.' }, { q: 'Je paie quand ?', r: 'À la livraison, quand tu as vu ton colis.' }],
    prix: Object.fromEntries((x.prix || []).map(q => [q.pays, { offres: [{ key: '1', label: '1 pièce', qte: 1, prix: +q.p1, ancien: +q.ancien }, { key: '2', label: '2 pièces', qte: 2, prix: +q.p2, ancien: 2 * +q.ancien }, { key: '3', label: '3 pièces', qte: 3, prix: +q.p3, ancien: 3 * +q.ancien }], promoJour: 0 }])),
    avis: x.avis || [], type: '', autorite: { photo: '', titre: '', texte: '', qualite: '' }, prudence: '' }));
  return { reglages: R, pays, produits, villes: { CI: ['Abidjan', 'Bouaké', 'Yamoussoukro'], SN: ['Dakar', 'Thiès'] }, preuves: [{ nom: 'Awa K.', produit: 'Lampe solaire LED 300 W', t: now - 900000, livree: false }], pixels: [], maj: now };
}
const PIXELS = { ok: true, principale: true, propres: [], herite: false, communs: [], etats: ['Actif', 'En pause', 'Désactivé'] };
function repondre(b) {
  const t = b.type, a = b.action;
  if (b.__get && !t) return PUBLIC();
  if (t === 'dash' || (!t && !a && !b.nom)) return dash();
  if (!t && b.nom) return { ok: true, numero: 'KS1051', total: b.total || 15000 };
  if (t === 'aPreparer') return { ok: true, maintenant: now, commandes: PREP };
  if (t === 'avisRecus') return { ok: true, avis: AVIS };
  if (t === 'analysePub') return PUBS;
  if (t === 'point') return POINT;
  if (t === 'corbeille') return CORB;
  if (t === 'tests') return TESTS;
  if (t === 'voix') return VOIX;
  if (t === 'produits' && !a) return { ok: true, produits: PRODUITS, pays: PAYS, brouillons: [], etats: {}, sansAgence: {}, ventes: { 'Lampe solaire LED 300 W': { cmd: 5, ca: 84000, livrees: 2, caLivre: 30000, annulees: 1, dev: 'FCFA' }, 'Mixeur portable rechargeable': { cmd: 3, ca: 37500, livrees: 0, caLivre: 0, annulees: 0, dev: 'FCFA' } } };
  if (t === 'boutiques' && !a) return BOUTIQUES;
  if (t === 'boutiques' && a === 'pays') return { ok: true, pays: PAYS.map(({ nom, code, actif }) => ({ nom, code, actif })) };
  if (t === 'boutiques' && a === 'reglages') return { ok: true, principale: true, cles: Object.keys(REG), valeurs: REG, herite: {} };
  if (t === 'boutiques' && a === 'pixels') return { ok: true, pixels: [{ code: '', nom: 'Kalia Shop', fb: '', tt: '', fbJeton: false }] };
  if (t === 'boutiques' && a === 'agences') return { ok: true, pays: PAYS.filter(p => p.actif).map(p => ({ nom: p.nom, code: p.code, agence: '', agences: [], fraisRetour: false, rappels: [], closeuse: { lien: 'https://livraison-gratuite.github.io/admin/closeuse.html?x=demo', actif: false }, fichier: '' })) };
  if (t === 'pixels') { if (a === 'sauver' && b.pixel) { const x = Object.assign({ jeton: false, portee: 'boutique', pays: [], etat: 'Actif', ancien: false }, b.pixel); x.jeton = !!b.pixel.jeton; PIXELS.propres = PIXELS.propres.filter(y => y.id !== x.id).concat([x]); } return PIXELS; }
  if (t === 'tiktok' && !a) return TIKTOK;
  if (t === 'direct') return { ok: true, t: now, live: [{ id: 'a', pays: 'CI', ville: 'Abidjan', produit: 'Lampe solaire LED 300 W', page: 'produit', depuis: now - 60000, lat: 5.35, lon: -4.0 }, { id: 'b', pays: 'CI', ville: 'Bouaké', produit: 'Lampe solaire LED 300 W', page: 'formulaire', depuis: now - 30000, lat: 7.69, lon: -5.03 }, { id: 'c', pays: 'SN', ville: 'Dakar', produit: 'Mixeur portable rechargeable', page: 'produit', depuis: now - 90000, lat: 14.7, lon: -17.45 }], lieux: [['Abidjan', 8], ['Dakar', 3]], achats: [{ t: now - 600000, pays: 'CI', ville: 'Abidjan', produit: 'Lampe solaire LED 300 W' }] };
  if (t === 'notifs') return { ok: true, notifs: [{ id: 'n1', ts: now - 600000, titre: 'Nouvelle commande', texte: 'Awa Koné · Lampe solaire LED 300 W · 15 000 F', lien: '', boutique: '', lu: false }], nonLues: 1 };
  if (t === 'vendoo') return { ok: true, statut: 'essai', expire: '23/12/2026', jours: 6 };
  return { ok: true };
}

window.VDEMO = { VID, repondre: b => {
  const r = repondre(b || {}) || { ok: true };
  if (r && typeof r === 'object'){ delete r.onesignal; if (r.vendoo) r.vendoo = { statut: 'actif', jours: 30, expire: '', alerte: false }; }
  if ((b || {}).type === 'vendoo') return { ok: true, statut: 'actif', jours: 30, alerte: false };
  return r; } };
})();
