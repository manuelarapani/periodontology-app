/* Periodontology ONE · settings for the online account (step 2).
   Leave both empty: the app works on this device only, as in v0.1-v0.2.
   supabaseKey must be the PUBLISHABLE key (sb_publishable_...) or the anon key.
   Never put a secret / service_role key here: the build guard refuses it. */
window.P1_CONFIG = {
  supabaseUrl: 'https://tcocscxaxgsksixychtn.supabase.co',
  supabaseKey: 'sb_publishable_9zHnDQbWp7xexF56iIl_vA_B2Myg6KZ',
  privacyUrl: 'privacy.html',
  platformName: 'Active Recall Dentistry',  // shown on the start page (decided by Manu on 29 Nov 2026)
  contactEmail: 'info@smartgrowthd.it',
  requireLogin: true,  // v0.5.2: trial with the invited colleagues, cards only after signing in. false = Volume 1 also without account
  quiz: true,  // v0.6.1 (2 Dec 2026, Manu): on every card you choose 1 of 4 answers, for everyone. false = self-rating 1-4 as before
  labels2: true,  // v0.7.3 (8 Dec 2026, Manu): the clearer start labels of v0.7.2 for everyone. false = only with the ?prova=1 link
  shuffle: true,  // v0.7.8 (16 Dec 2026, Manu): the 4 answers in a new order at every session, for everyone. false = only with the ?mescola=1 link
  free: ['per/V1'],  // v0.7.8 (16 Dec 2026, Manu): volumes marked «Gratis» (Periodontology ONE Volume 1 free for everyone, decided 28 Nov 2026)
  ask: true,  // v0.7.10 (18 Dec 2026, Manu): «Hai un dubbio su questa card? Scrivici!» on the back of every card, email to contactEmail. false = no link
  homeTip: true,  // v0.7.12 (20 Dec 2026, Manu): «Metti l'app sul telefono» on the start page. false = no row (when the app is on the App Store and Google Play)
  termsUrl: 'termini.html',  // v0.7.13 (25 Dec 2026, Manu): Terms of use, linked in the footer, on the sign-in page and in the profile
  selfDelete: true,  // v0.7.13: «Elimina account» inside the app; sql/008_delete_my_account.sql installed in Supabase on 25 Dec 2026 (false = only the email, as before)
  google: false,  // v0.7.13: «Continua con Google» on the sign-in page. true only when the Google provider is set up in Supabase
  community: { instagram: '', whatsapp: '' },  // v0.7.13: links shown in the profile under «Aiuto e contatti» only when filled in (https://…)
  launched: false  // v0.7.8: true on launch day: the footer says «Versione …» instead of «Anteprima privata · versione … · solo Volume 1»
};
