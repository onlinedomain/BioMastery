// Envoie la notification de révision quotidienne.
// Lancé par GitHub Actions (.github/workflows/rappel-revision.yml).
// Secrets attendus : VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION
// PUSH_SUBSCRIPTION peut contenir un seul abonnement {...} ou une liste [{...},{...}] (plusieurs appareils).
import webpush from 'web-push';

const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION, FORCE, TZ_NAME = 'Europe/Paris', HEURE = '20' } = process.env;

if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY || !PUSH_SUBSCRIPTION) {
  // Sans secrets configurés, on s'arrête sans erreur : GitHub n'envoie donc pas d'e-mail d'échec.
  console.log('Rappel non configuré (secrets VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION absents) : rien à envoyer.');
  process.exit(0);
}

// GitHub ne connaît que l'heure UTC : le workflow tourne à 18h ET 19h UTC,
// et on n'envoie que quand il est réellement 20h à Paris (gère l'heure d'été/hiver).
const heureLocale = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: TZ_NAME })
  .formatToParts(new Date()).find((p) => p.type === 'hour').value);
if (FORCE !== 'true' && heureLocale !== Number(HEURE)) {
  console.log(`Il est ${heureLocale}h à ${TZ_NAME}, pas ${HEURE}h : rien à envoyer.`);
  process.exit(0);
}

webpush.setVapidDetails('https://github.com/', VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

let subs = JSON.parse(PUSH_SUBSCRIPTION);
if (!Array.isArray(subs)) subs = [subs];

const payload = JSON.stringify({
  title: 'Bio Micro · Révision',
  body: "C'est l'heure de la révision quotidienne 🧠"
});

let ok = 0;
for (const sub of subs) {
  try {
    await webpush.sendNotification(sub, payload, { TTL: 4 * 3600, urgency: 'normal' });
    ok++;
  } catch (e) {
    console.error(`⚠️ Échec pour un appareil (${e.statusCode || ''}) : ${e.body || e.message}`);
    if (e.statusCode === 404 || e.statusCode === 410) {
      console.error("   → Cet abonnement n'existe plus : réactiver les notifications dans l'application et mettre à jour le secret PUSH_SUBSCRIPTION.");
    }
  }
}
console.log(`✅ ${ok}/${subs.length} notification(s) envoyée(s).`);
// Pas d'échec du workflow (donc pas d'e-mail de GitHub) même si aucun appareil n'a pu être joint.
