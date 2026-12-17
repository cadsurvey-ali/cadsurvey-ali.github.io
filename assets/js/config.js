/* CAD & SURVEY website settings — edit here, nothing else needs changing. */
window.CS_CONFIG = {
  GA_ID: 'G-TELXQFW7WB',              // Google Analytics 4 id, e.g. 'G-XXXXXXX' — visitors, countries, devices, button clicks
  DOWNLOAD_URL: 'https://github.com/cadsurvey-ali/cadsurvey-public/releases/download/v2.6.0/CadSurveyTools_2.6.0_Setup.exe',       // direct download of CAD & SURVEY Tools (GitHub release link); empty = button asks by e-mail
  PRICE_ENDPOINT: 'https://script.google.com/macros/s/AKfycbxbyQv6achIMIbP-HxkbJuMMj1sXk8jhDQ99qXRUptkxHh6olh3Zmbv6vihDuGKpYtg/exec',     // form service that sends the price card automatically; empty = opens a ready e-mail
  EMAIL: 'eng.alicadsurvey@gmail.com',
  PLAYLIST: 'https://www.youtube.com/playlist?list=PLG_EUgyWk9Eo',
  GUIDE: 'guide/',        // the tools guide (Help pages) uploaded with the site
  TRAINING: 'training/',  // the training pack
  SUPPORT_ENDPOINT: 'https://script.google.com/macros/s/AKfycbxbyQv6achIMIbP-HxkbJuMMj1sXk8jhDQ99qXRUptkxHh6olh3Zmbv6vihDuGKpYtg/exec', // Google Apps Script web-app url: saves screenshots + e-mails the brand inbox; empty = ready e-mail
  PLAY_CADSURVEY: 'https://play.google.com/store/apps/details?id=com.engali.cadsurvey',  // public on Google Play since 08-12-2026 (production 100%)
  APPSTORE_CADSURVEY: 'https://apps.apple.com/app/cad-survey/id6844869126',  // App Store since 15-12-2026 (iPhone + iPad)
  APPSTORE_SITEY: 'https://apps.apple.com/app/sitey-site-reports/id6847441262',  // App Store since 17-12-2026 (iPhone + iPad)
  PLAY_SITEY: '',         // Sitey on Google Play (closed test since 07-12): opt-in link now, store link at launch; empty = «ask to join the test» by e-mail
  BOOKED: 0               // launch-offer seats already booked (of 50)
};
