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
  labels2: true  // v0.7.3 (8 Dec 2026, Manu): the clearer start labels of v0.7.2 for everyone. false = only with the ?prova=1 link
};
