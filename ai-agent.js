/* NeoTech Website Customer AI Agent v3 — deep local brain + free image
   generation (Cloudflare FLUX via worker /image, Pollinations fallback)
   + optional Gemini
   via Cloudflare Worker (CONFIG.endpoint). Local exact facts/prices/catalog
   always answer first; Gemini only handles general questions; local fallback
   on error/quota. NEVER put an API key in this file. */
(function () {
'use strict';
var CONFIG = {
  endpoint: 'https://neotech-ai.aungmyohtike1367.workers.dev',                 // Cloudflare Worker URL; empty = local brain only
  endpointTimeoutMs: 45000,
  imageTimeoutMs: 60000,
  imageDailyLimit: 10,          // free images per visitor per day
  imageStorageKey: 'neotech-ai-images-v1',
  storageKey: 'neotech-ai-chats-v1',
  phone: '09692887691',
  phoneHref: 'tel:+959692887691',
  telegram: 'https://t.me/kohtike1367',
  telegramChannel: 'https://t.me/neotechcomputer2026',
  tiktok: 'https://www.tiktok.com/@neotech.computer1',
  youtube: 'https://www.youtube.com/@neotechcomputer'
};

/* ---------------- pure brain (testable in Node) ---------------- */
function norm(s) {
  return String(s == null ? '' : s).toLowerCase()
    .replace(/[\u200b\u200c\u200d\ufeff]/g, '')
    .replace(/စျေး/g, 'ဈေး').replace(/ဒေါင်းလုတ်/g, 'ဒေါင်းလုပ်')
    .replace(/ဆော့ဝဲ/g, 'ဆော့ဖ်ဝဲ').replace(/စော့ဝဲ/g, 'ဆော့ဖ်ဝဲ')
    .replace(/ကွန်ပြူတာ/g, 'ကွန်ပျူတာ').replace(/ဝယ်ခြင်/g, 'ဝယ်ချင်')
    .replace(/လိုခြင်/g, 'လိုချင်').replace(/ပြင်ခြင်/g, 'ပြင်ချင်')
    .replace(/ဘလောက်/g, 'ဘယ်လောက်').replace(/အလကား/g, 'အခမဲ့')
    .replace(/အစမ်းသုံး/g, 'စမ်းသုံး').replace(/ဖုန်းနံပတ်/g, 'ဖုန်းနံပါတ်')
    .replace(/\s+/g, ' ').trim();
}
function has(q, words) {
  for (var i = 0; i < words.length; i++) if (q.indexOf(words[i]) !== -1) return true;
  return false;
}
function isMy(q) { return /[က-႟]/.test(q); }
function pick(lang, my, en) { return lang === 'en' ? en : my; }
function btnCall() { return { label: '📞 ' + CONFIG.phone, href: CONFIG.phoneHref }; }
function btnTg() { return { label: '✈️ Telegram @kohtike1367', href: CONFIG.telegram }; }
function btnRoute(label, href) { return { label: label, href: href }; }
var CHIPS = ['POS ဈေးနှုန်း', 'Software ရှာရန်', 'Computer ပြင်ရန်', 'ဆိုင်လိပ်စာ/ဖုန်း'];

var POS_PRICES_MY = 'NeoTech POS ဈေးနှုန်းများ 💰\n• ၁ လ — 25,000 ကျပ်\n• ၃ လ — 60,000 ကျပ်\n• ၆ လ — 110,000 ကျပ်\n• ၁ နှစ် — 200,000 ကျပ်\n• ၃ နှစ် — 450,000 ကျပ်\n\nအရင်ဆုံး ၁၅ ရက် အခမဲ့ စမ်းသုံးနိုင်ပါတယ်။ Windows ပေါ်မှာ Internet မလိုဘဲ Offline အလုပ်လုပ်ပါတယ်။';
var POS_PRICES_EN = 'NeoTech POS prices 💰\n• 1 month — 25,000 Ks\n• 3 months — 60,000 Ks\n• 6 months — 110,000 Ks\n• 1 year — 200,000 Ks\n• 3 years — 450,000 Ks\n\nYou can try it free for 15 days first. It runs offline on Windows — no internet needed.';

var SERVICE_PRICES = [
  { keys: ['windows တင်', 'windows install', 'window တင်', 'windows ပြန်တင်'], my: 'Windows တင်ပေးခြင်း (Windows 10/11 + driver + အခြေခံ software၊ file backup အရင်လုပ်ပေးပါတယ်)', en: 'Windows installation (Windows 10/11 + drivers + basic software, files backed up first)', price: '25,000' },
  { keys: ['software တပ်', 'software install', 'software setup', 'office တပ်'], my: 'Software တပ်ဆင် Setup လုပ်ပေးခြင်း (ကိုယ်ပိုင် licence ဖြင့်)', en: 'Software installation & setup (with your own licence)', price: '15,000' },
  { keys: ['virus ရှင်း', 'virus clean', 'နှေးခြင်း', 'slow pc service'], my: 'PC နှေးခြင်း / Virus ရှင်းခြင်း', en: 'Slow PC / virus clean-up', price: '20,000' },
  { keys: ['သန့်ရှင်းရေး', 'cleaning', 'thermal'], my: 'အတွင်းပိုင်း သန့်ရှင်းရေးနှင့် စစ်ဆေးမှု (fan + thermal paste)', en: 'Internal cleaning & health check (fan + thermal paste)', price: '25,000' },
  { keys: ['backup', 'file ရွှေ့', 'data ရွှေ့'], my: 'Data Backup / File ရွှေ့ပေးခြင်း (data ပမာဏပေါ် မူတည်)', en: 'Data backup / file transfer (depends on data size)', price: '15,000' },
  { keys: ['ssd တပ်', 'ram တပ်', 'ssd upgrade', 'ram upgrade'], my: 'SSD / RAM Upgrade တပ်ဆင်ခ (ပစ္စည်းဖိုး မပါဝင်)', en: 'SSD / RAM upgrade fitting (parts not included)', price: '10,000' },
  { keys: ['screen လဲ', 'keyboard လဲ', 'battery လဲ', 'hardware လဲ'], my: 'Hardware အစိတ်အပိုင်း လဲတပ်ခ (ပစ္စည်းဖိုး မပါဝင်)', en: 'Hardware part replacement fitting (parts not included)', price: '15,000' },
  { keys: ['motherboard', 'board ပြင်', 'power ပြင်'], my: 'Motherboard / Power ပြဿနာ ပြင်ဆင်ခ (အစိတ်အပိုင်းဖိုး မပါဝင်)', en: 'Motherboard / power repair (parts not included)', price: '40,000' },
  { keys: ['printer setup', 'wifi setup', 'wi-fi setup', 'network setup'], my: 'Printer / Wi-Fi / Network Setup', en: 'Printer / Wi-Fi / network setup', price: '15,000' }
];

var SYNONYMS = {
  'ဗီဒီယို': 'video media player', 'ရုပ်ရှင်': 'video media player', 'သီချင်း': 'music audio media',
  'ဓာတ်ပုံ': 'photo image design', 'ပုံပြင်': 'photo image editor', 'စာရိုက်': 'office typing font',
  'ဖောင့်': 'font myanmar unicode', 'font': 'font myanmar unicode', 'မြန်မာစာ': 'myanmar font unicode',
  'အစည်းအဝေး': 'meeting zoom chat', 'ဖုန်းခေါ်': 'chat call meeting', 'စကားပြော': 'chat',
  'ကုဒ်': 'code developer editor', 'ပရိုဂရမ်': 'developer code', 'လုံခြုံရေး': 'security antivirus',
  'ဖိုင်ချုံ့': 'zip archive rar', 'pdf': 'pdf reader', 'browser': 'browser', 'ဘရောက်ဆာ': 'browser',
  'download ဆွဲ': 'downloader download', 'ဒေါင်းလုပ်': 'download', 'screen record': 'screen recorder record',
  'မှတ်တမ်းတင်': 'recorder record', 'ဘာသာပြန်': 'translate dictionary',
  'တည်းဖြတ်': 'editor edit', 'ဓာတ်ပုံပြင်': 'photo image editor', 'အသံဖမ်း': 'audio recorder record',
  'စာရွက်စာတမ်း': 'office document pdf', 'ဇယား': 'office spreadsheet excel',
  'တင်ဆက်မှု': 'office presentation', 'ဂိမ်း': 'game gaming', 'ကစား': 'game',
  'စာဖတ်': 'reader pdf book', 'စာအုပ်': 'book reader pdf', 'မြေပုံ': 'map',
  'လုံခြုံအောင်': 'security antivirus password', 'စကားဝှက်': 'password security',
  'ဖိုင်ရွှေ့': 'file transfer share', 'ဖိုင်ပို့': 'file share transfer'
};
var STOP = ['software', 'ဆော့ဖ်ဝဲ', 'app', 'application', 'download', 'ဒေါင်းလုပ်', 'ဆွဲချင်', 'ရှာ', 'လိုချင်', 'ရှိလား', 'ရှိသလား', 'ရလား', 'ပေးပါ', 'please', 'free', 'အခမဲ့', 'for', 'windows', 'pc', 'computer', 'ကွန်ပျူတာ', 'the', 'a', 'an', 'i', 'want', 'need', 'find', 'search', 'get', 'how', 'to', 'ဘယ်လို', 'ဘယ်မှာ', 'ဘာတွေ', 'ဘာလဲ', 'ရမလား', 'လုပ်ချင်', 'သုံးချင်', 'သုံးဖို့', 'အတွက်', 'chin', 'tal', 'par', 'lar', 'pay', 'lo', 'mar', 'ko', 'ka', 'ma', 'shi', 'ya'];

function appText(a) {
  var t = a.tagline || {}, d = a.desc || {};
  return norm([a.name, a.keywords, t.my, t.en, d.my, d.en, a.cat].join(' '));
}
function lev(a, b) {
  var m = a.length, n = b.length, dp = [], i, j;
  for (i = 0; i <= m; i++) dp[i] = [i];
  for (j = 0; j <= n; j++) dp[0][j] = j;
  for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[m][n];
}
function searchApps(apps, query, limit) {
  apps = apps || [];
  var q = norm(query), expanded = q;
  Object.keys(SYNONYMS).forEach(function (k) { if (q.indexOf(k) !== -1) expanded += ' ' + SYNONYMS[k]; });
  var tokens = expanded.split(/[\s,\/|]+/).filter(function (t) {
    return t.length >= 2 && STOP.indexOf(t) === -1;
  });
  if (!tokens.length) return [];
  var scored = [];
  apps.forEach(function (a) {
    var name = norm(a.name), text = appText(a), score = 0;
    if (name && q.indexOf(name) !== -1) score += 100;
    tokens.forEach(function (t) {
      if (name === t) score += 60;
      else if (name.indexOf(t) !== -1) score += 40;
      else if (norm(a.keywords).indexOf(t) !== -1) score += 18;
      else if (text.indexOf(t) !== -1) score += 8;
      else if (/^[a-z0-9]+$/.test(t) && t.length >= 4) {
        var words = name.split(/[^a-z0-9]+/).filter(Boolean), best = 99;
        words.forEach(function (w) { best = Math.min(best, lev(t, w)); });
        if (best === 1) score += 26; else if (best === 2 && t.length >= 7) score += 14;
      }
    });
    if (score > 0 && a.popular) score += 3;
    if (score >= 8) scored.push({ app: a, score: score });
  });
  scored.sort(function (x, y) { return y.score - x.score; });
  return scored.slice(0, limit || 5).map(function (s) { return s.app; });
}
function closestApps(apps, query, limit) {
  var tokens = norm(query).split(/\s+/).filter(function (t) { return t.length >= 4 && STOP.indexOf(t) === -1; });
  if (!tokens.length) return [];
  var out = [];
  (apps || []).forEach(function (a) {
    var words = norm(a.name).split(/[^a-z0-9]+/).filter(Boolean), best = 99;
    tokens.forEach(function (t) { words.forEach(function (w) { best = Math.min(best, lev(t, w)); }); });
    if (best <= 2) out.push({ app: a, d: best });
  });
  out.sort(function (x, y) { return x.d - y.d; });
  return out.slice(0, limit || 3).map(function (o) { return o.app; });
}
function cardsOf(list, lang) {
  return (list || []).map(function (a) {
    var t = a.tagline || {};
    return { id: a.id, name: a.name, tagline: (lang === 'en' ? (t.en || t.my) : (t.my || t.en)) || '', size: a.size || '', href: '#/app/' + a.id };
  });
}
function reply(intent, text, extra) {
  var r = { intent: intent, text: text, cards: [], buttons: [], chips: [] };
  if (extra) for (var k in extra) r[k] = extra[k];
  return r;
}
function contactButtons() { return [btnCall(), btnTg()]; }

function answer(input, ctx) {
  ctx = ctx || {};
  var apps = ctx.apps || [], cats = ctx.categories || [];
  var raw = String(input || '').trim(), q = expandRoman(norm(raw));
  var lang = isMy(q) ? 'my' : 'en';
  var name = ctx.name || '';
  var greetName = name ? ' ' + name : '';
  if (!q) return reply('fallback', pick(lang, 'ဘာကူညီပေးရမလဲနော်?', 'How can I help you?'), { chips: CHIPS });

  /* name memory */
  var mName = raw.match(/(?:ကျွန်တော်|ကျွန်မ|ကျနော်|ကျမ|ငါ)(?:့)?\s*နာမည်\s*(?:(?:က|မှာ)(?=[\s:：]))?\s*[:：]?\s*([^\s,.၊!?]+(?:\s[^\s,.၊!?]+)?)/)
    || raw.match(/နာမည်\s*(?:(?:က|မှာ)(?=[\s:：]))\s*[:：]?\s*([^\s,.၊!?]+)/)
    || raw.match(/my name is\s+([A-Za-z][A-Za-z ]{0,30})/i);
  if (mName && mName[1] && !has(q, ['ဘာလဲ', 'what'])) {
    var nm = mName[1].trim().replace(/(ပါ|နော်|ရှင့်)$/, '').trim();
    if (nm) return reply('name', pick(lang,
      'မှတ်ထားလိုက်ပါပြီနော် ' + nm + ' 😊 နောက်တစ်ခါ လာရင်လည်း မှတ်မိနေမှာပါ။ ဘာကူညီပေးရမလဲနော်?',
      'Nice to meet you, ' + nm + ' 😊 I will remember your name. How can I help you?'),
      { name: nm, chips: CHIPS });
  }
  if (has(q, ['နာမည်ဘာလဲ', 'ငါ့နာမည်', 'my name', 'what is my name']) && name)
    return reply('name-recall', pick(lang, 'မှတ်ထားတာက ' + name + ' ပါနော် 😊', 'Your name is ' + name + ' 😊'), { chips: CHIPS });

  /* cracked / pirated — always refuse, offer free alternative */
  if (has(q, ['crack', 'activator', 'kms', 'keygen', 'pirated', 'torrent', 'license key အခမဲ့', 'key အခမဲ့', 'အခမဲ့ key', 'cracked', 'ခိုးသုံး', 'လိုင်စင်မဲ့'])) {
    var alt = searchApps(apps, q.replace(/crack\w*|activator|kms|keygen|pirated/g, ''), 3);
    if (!alt.length) alt = searchApps(apps, 'office libreoffice', 3);
    return reply('cracked-refusal', pick(lang,
      'စိတ်မရှိပါနဲ့နော် 🙏 Crack / Activator တွေတော့ NeoTech မှာ မပေးပါဘူး — Virus ပါလာတတ်ပြီး Computer ကိုလည်း ထိခိုက်နိုင်လို့ပါ။\nအစားထိုး အခမဲ့ တရားဝင် Software တွေ သုံးလို့ရပါတယ်နော်၊ အောက်မှာ ကြည့်ပေးပါ။',
      'Sorry 🙏 NeoTech does not provide cracked software or activators — they often carry viruses and can harm your computer.\nPlease use a free, legitimate alternative instead:'),
      { cards: cardsOf(alt, lang), buttons: [btnRoute('Software အားလုံး ကြည့်ရန်', '#/software')], chips: CHIPS });
  }

  /* negation: "POS မဟုတ်ဘူး software ..." -> answer the part after it */
  if (!ctx._depth && (q.indexOf('မဟုတ်ဘူး') !== -1 || /^not\s+\w+[, ]/.test(q))) {
    var afterNeg = q.indexOf('မဟုတ်ဘူး') !== -1 ? q.split('မဟုတ်ဘူး').slice(1).join(' ').trim()
      : q.replace(/^not\s+\w+[, ]+/, '').trim();
    if (afterNeg.length >= 2) {
      var negCtx = {}; for (var nk in ctx) negCtx[nk] = ctx[nk]; negCtx._depth = 1;
      return answer(afterNeg, negCtx);
    }
  }
  /* multi-part questions: answer both parts */
  if (!ctx._depth) {
    var partsM = q.split(/ပြီးတော့|\s+and also\s+|;|\?\s+/).map(function(x){return x.trim();}).filter(function(x){return x.length>=3;});
    if (partsM.length >= 2) {
      var mCtx = {}; for (var mk in ctx) mCtx[mk] = ctx[mk]; mCtx._depth = 1;
      var r1 = answer(partsM[0], mCtx), r2 = answer(partsM.slice(1).join(' '), mCtx);
      if (r1.intent !== 'fallback' && r2.intent !== 'fallback') {
        return reply('multi', r1.text + '\n\n' + r2.text, {
          cards: (r1.cards||[]).concat(r2.cards||[]),
          buttons: (r1.buttons||[]).concat(r2.buttons||[]),
          chips: CHIPS, lastResults: (r2.lastResults||r1.lastResults||[]), name: r1.name||r2.name });
      }
    }
  }
  /* free image generation (before photo-edit/search intents) */
  var imgReq = parseImageRequest(raw, ctx);
  if (imgReq) return imageAnswer(imgReq, lang);
  /* v2 deeper knowledge (specific intents before generic POS/service/search) */
  var v2r = answerV2(q, lang, ctx, apps, cats, raw);
  if (v2r) return v2r;

  /* follow-up: pick from previous results */
  var ord = null;
  if (has(q, ['ပထမ', 'first one', 'the first', 'နံပါတ် ၁', 'နံပါတ် 1', '1 ခု', 'တစ်ခုမြောက်'])) ord = 0;
  else if (has(q, ['ဒုတိယ', 'second one', 'the second', 'နံပါတ် ၂', 'နံပါတ် 2'])) ord = 1;
  else if (has(q, ['တတိယ', 'third one', 'the third', 'နံပါတ် ၃', 'နံပါတ် 3'])) ord = 2;
  if (ord !== null && ctx.lastResults && ctx.lastResults[ord]) {
    var picked = ctx.lastResults[ord];
    return reply('pick-result', pick(lang,
      'ဟုတ်ကဲ့နော် — ' + picked.name + ' ကို ဖွင့်ပေးလိုက်ပါမယ် 👇',
      'Sure — opening ' + picked.name + ' for you 👇'),
      { cards: [picked], openHref: picked.href });
  }

  /* follow-up: buy after POS */
  if (ctx.lastIntent && ctx.lastIntent.indexOf('pos') === 0 &&
      has(q, ['ဝယ်ချင်', 'ဝယ်မယ်', 'buy', 'order', 'မှာချင်', 'ယူမယ်', 'စချင်'])) {
    return reply('pos-buy', posBuyText(lang), { buttons: contactButtons().concat([btnRoute('POS အသေးစိတ် ကြည့်ရန်', 'pos.html')]), chips: ['POS စမ်းသုံးရန်', 'POS Feature များ'] });
  }

  /* greeting / identity / thanks / bye */
  if (/^(hi|hello|hey|မင်္ဂလာပါ|ဟယ်လို|ဟိုင်း|နေကောင်းလား|mingalarpar|mingalaba)[\s!.]*$/.test(q) || has(q, ['မင်္ဂလာပါ']))
    return reply('greeting', pick(lang,
      'မင်္ဂလာပါ' + greetName + ' 🙏 ကျွန်မက NeoTech AI Agent ပါနော်။ Software ရှာတာ၊ POS အကြောင်း၊ Computer ပြဿနာတွေ ကူညီပေးနိုင်ပါတယ်။ ဘာလိုအပ်ပါသလဲနော်?',
      'Hello' + greetName + ' 🙏 I am the NeoTech AI Agent. I can help you find software, explain NeoTech POS, or troubleshoot your computer. What do you need?'),
      { chips: CHIPS });
  if (has(q, ['မင်းကဘယ်သူ', 'နင်ကဘယ်သူ', 'ဘယ်သူလဲ', 'who are you', 'what are you?', 'are you ai', 'are you a bot', 'ai လား', 'bot လား']))
    return reply('who', pick(lang,
      'ကျွန်မက NeoTech Computer ရဲ့ AI Agent ပါနော် 🤖 ဆိုင်ရဲ့ Software တွေ၊ POS၊ Service ဈေးနှုန်းနဲ့ Computer ပြဿနာ အခြေခံတွေ ဖြေပေးနိုင်ပါတယ်။ လူနဲ့ တိုက်ရိုက်ပြောချင်ရင် ဖုန်း / Telegram ကနေ ဆက်သွယ်လို့ရပါတယ်နော်။',
      'I am the AI Agent of NeoTech Computer 🤖 I can answer about our software, POS, service prices and basic computer problems. For a human, please call or message us on Telegram.'),
      { buttons: contactButtons(), chips: CHIPS });
  if (has(q, ['ကျေးဇူး', 'thank', 'thanks', 'ကျေးဇူးတင်']))
    return reply('thanks', pick(lang, 'ရပါတယ်နော်' + greetName + ' 😊 နောက်ထပ် လိုအပ်တာ ရှိရင် မေးလိုက်ပါနော်။', 'You are welcome' + greetName + ' 😊 Ask me anything else you need.'), { chips: CHIPS });
  if (has(q, ['ဘိုင်း', 'bye', 'သွားတော့မယ်', 'ဒါပဲနော်']))
    return reply('bye', pick(lang, 'ဟုတ်ကဲ့နော်၊ နောက်မှ ပြန်တွေ့ကြမယ်နော် 👋 NeoTech Computer — နေ့တိုင်း မနက် ၉ နာရီမှ ည ၇ နာရီ ဖွင့်ပါတယ်နော်။', 'Goodbye for now 👋 NeoTech Computer is open every day, 9 AM – 7 PM.'), { buttons: contactButtons() });

  /* shop info */
  if (has(q, ['ဘယ်မှာလဲ', 'ဘယ်မှာ', 'ဘယ်နား', 'လိပ်စာ', 'နေရာ', 'location', 'address', 'where', 'ဆိုင်ဘယ်နား', 'ပျဉ်းမနား', 'နေပြည်တော်']))
    return reply('location', pick(lang,
      'NeoTech Computer က ပျဉ်းမနား၊ နေပြည်တော်မှာ ရှိပါတယ်နော် 📍\nနေ့တိုင်း မနက် ၉ နာရီမှ ည ၇ နာရီအထိ ဖွင့်ပါတယ်။\nလာခါနီး ဖုန်းလေး အရင်ဆက်ပေးရင် ပိုအဆင်ပြေပါတယ်နော် — ' + CONFIG.phone,
      'NeoTech Computer is in Pyinmana, Nay Pyi Taw 📍\nOpen every day, 9 AM – 7 PM.\nPlease call before you come: ' + CONFIG.phone),
      { buttons: contactButtons().concat([btnRoute('ဆက်သွယ်ရန် စာမျက်နှာ', '#/contact')]), chips: CHIPS });
  if (has(q, ['ဘယ်အချိန်', 'ဖွင့်ချိန်', 'ပိတ်ချိန်', 'opening', 'open', 'hours', 'ဖွင့်လား', 'ဘယ်နှစ်နာရီ']))
    return reply('hours', pick(lang,
      'နေ့တိုင်း မနက် ၉ နာရီမှ ည ၇ နာရီအထိ ဖွင့်ပါတယ်နော် 🕘 ပိတ်ရက် မရှိပါဘူး။',
      'We are open every day from 9 AM to 7 PM 🕘 No closing days.'),
      { buttons: contactButtons(), chips: CHIPS });
  if (has(q, ['ဖုန်းနံပါတ်', 'phone', 'ဖုန်းဆက်', 'call', 'ဆက်သွယ်', 'contact', 'telegram', 'တယ်လီဂရမ်', 'viber']))
    return reply('contact', pick(lang,
      'ဆက်သွယ်လို့ရတဲ့ နည်းလမ်းတွေပါနော် 📞\n• ဖုန်း — ' + CONFIG.phone + ' (နေ့တိုင်း 9AM–7PM)\n• Telegram — @kohtike1367\n• Telegram Channel — t.me/neotechcomputer2026',
      'You can reach us here 📞\n• Phone — ' + CONFIG.phone + ' (daily 9AM–7PM)\n• Telegram — @kohtike1367\n• Telegram Channel — t.me/neotechcomputer2026'),
      { buttons: contactButtons().concat([{ label: '📣 Telegram Channel', href: CONFIG.telegramChannel }]), chips: CHIPS });
  if (has(q, ['youtube', 'tiktok', 'facebook', 'ဗီဒီယိုကြည့်', 'channel']))
    return reply('social', pick(lang,
      'NeoTech ကို ဒီနေရာတွေမှာလည်း တွေ့နိုင်ပါတယ်နော် 📺\n• YouTube — @neotechcomputer (Computer A+ နှင့် Motherboard Repair သင်ခန်းစာများ)\n• TikTok — @neotech.computer1\n• Telegram Channel — t.me/neotechcomputer2026',
      'Find NeoTech here 📺\n• YouTube — @neotechcomputer (Computer A+ & Motherboard Repair lessons)\n• TikTok — @neotech.computer1\n• Telegram Channel — t.me/neotechcomputer2026'),
      { buttons: [{ label: '▶️ YouTube', href: CONFIG.youtube }, { label: '🎵 TikTok', href: CONFIG.tiktok }, btnRoute('Video များ ကြည့်ရန်', '#/videos')], chips: CHIPS });

  /* POS */
  if (has(q, ['pos', 'ပီအိုအက်စ်', 'အရောင်းစနစ်', 'ဆိုင်သုံးဆော့ဖ်', 'ဘောက်ချာ software', 'stock software'])) {
    if (has(q, ['ဈေး', 'price', 'ဘယ်လောက်', 'how much', 'ကျပ်', 'ks']))
      return reply('pos-price', pick(lang, POS_PRICES_MY, POS_PRICES_EN),
        { buttons: [btnRoute('POS အသေးစိတ် ကြည့်ရန်', 'pos.html')].concat(contactButtons()), chips: ['POS ဝယ်ချင်တယ်', 'POS စမ်းသုံးရန်', 'POS Feature များ'] });
    if (has(q, ['စမ်း', 'trial', 'အခမဲ့သုံး', 'free သုံး']))
      return reply('pos-trial', pick(lang,
        'NeoTech POS ကို ၁၅ ရက် အခမဲ့ စမ်းသုံးနိုင်ပါတယ်နော် 🎉\n၁။ pos.html စာမျက်နှာကနေ Download ဆွဲပါ\n၂။ Windows PC မှာ Install လုပ်ပါ\n၃။ ဖွင့်လိုက်တာနဲ့ ၁၅ ရက် Trial အလိုအလျောက် စပါမယ်\nကြိုက်မှ Activation Key ဝယ်ပြီး ဆက်သုံးရုံပါပဲနော်။',
        'You can try NeoTech POS free for 15 days 🎉\n1. Download it from the POS page\n2. Install on your Windows PC\n3. The 15-day trial starts automatically\nBuy an activation key only if you like it.'),
        { buttons: [btnRoute('POS Download / အသေးစိတ်', 'pos.html')].concat(contactButtons()), chips: ['POS ဈေးနှုန်း', 'POS ဝယ်ချင်တယ်'] });
    if (has(q, ['ဝယ်', 'buy', 'order', 'မှာ', 'ငွေချေ', 'payment']))
      return reply('pos-buy', posBuyText(lang), { buttons: contactButtons().concat([btnRoute('POS အသေးစိတ် ကြည့်ရန်', 'pos.html')]), chips: ['POS စမ်းသုံးရန်', 'POS ဈေးနှုန်း'] });
    if (has(q, ['download', 'ဒေါင်း', 'ဆွဲ', 'install', 'တပ်']))
      return reply('pos-download', pick(lang,
        'NeoTech POS ကို POS စာမျက်နှာကနေ Download ဆွဲနိုင်ပါတယ်နော် ⬇️ Windows PC အတွက်ဖြစ်ပြီး Install လုပ်ပြီးတာနဲ့ ၁၅ ရက် အခမဲ့ စမ်းသုံးနိုင်ပါတယ်။ တပ်ဆင်ရခက်ရင် Telegram ကနေ မေးလိုက်ပါနော်။',
        'Download NeoTech POS from the POS page ⬇️ It is for Windows PCs and includes a 15-day free trial after install. Message us on Telegram if you need help installing.'),
        { buttons: [btnRoute('POS Download စာမျက်နှာ', 'pos.html')].concat(contactButtons()), chips: ['POS ဈေးနှုန်း', 'POS စမ်းသုံးရန်'] });
    if (has(q, ['activation', 'activate', 'key', 'သော့', 'လိုင်စင်', 'license']))
      return reply('pos-activation', pick(lang,
        'Activation Key က Gmail တစ်ခုနှင့် Computer တစ်လုံးမှာ ချိတ်ထားတာပါနော် 🔑\n• ဝယ်ယူပြီးရင် Key ကို Telegram ကနေ ပို့ပေးပါမယ်\n• POS ထဲမှာ Key ထည့်ပြီး Activate လုပ်ရုံပါပဲ (Internet တစ်ကြိမ် လိုပါတယ်)\n• Computer လဲရင် ဆိုင်ကို ဆက်သွယ်ပြီး Reset လုပ်ခိုင်းနိုင်ပါတယ်နော်',
        'The activation key is bound to one Gmail and one computer 🔑\n• After payment we send your key on Telegram\n• Enter it in the POS to activate (internet needed once)\n• Changing computer? Contact us to reset it.'),
        { buttons: contactButtons(), chips: ['POS ဈေးနှုန်း', 'POS ဝယ်ချင်တယ်'] });
    if (has(q, ['ဆိုင်အမျိုးအစား', 'shop type', 'ဘယ်ဆိုင်တွေ', 'ကုန်စုံ', 'အဝတ်အထည်', 'ဆေးဆိုင်', 'စားသောက်ဆိုင်']))
      return reply('pos-types', pick(lang,
        'NeoTech POS က ဆိုင်အမျိုးအစား ၉ မျိုးအတွက် သုံးနိုင်ပါတယ်နော် 🏪\nကုန်စုံ / Computer / Mobile / General / အဝတ်အထည် / အလှကုန် / စားသောက် / Hardware / Custom\nဆိုင်အမျိုးအစားအလိုက် Menu၊ Category နဲ့ Field တွေ အလိုအလျောက် ပြင်ပေးပါတယ်။',
        'NeoTech POS works for 9 shop types 🏪\nGrocery / Computer / Mobile / General / Clothing / Cosmetics / Food / Hardware / Custom\nMenus, categories and fields adjust to your shop type automatically.'),
        { buttons: [btnRoute('POS အသေးစိတ် ကြည့်ရန်', 'pos.html')].concat(contactButtons()), chips: ['POS ဈေးနှုန်း', 'POS စမ်းသုံးရန်'] });
    if (has(q, ['offline', 'internet မလို', 'အင်တာနက် မလို']))
      return reply('pos-offline', pick(lang,
        'ဟုတ်ပါတယ်နော် — NeoTech POS က Windows ပေါ်မှာ Offline အလုပ်လုပ်ပါတယ် ✅ Internet မရှိလည်း အရောင်း၊ Stock၊ ဘောက်ချာ အားလုံး သုံးနိုင်ပါတယ်။ Activation လုပ်ချိန်မှာပဲ Internet တစ်ကြိမ် လိုပါတယ်နော်။',
        'Yes — NeoTech POS runs offline on Windows ✅ Sales, stock and vouchers all work without internet. Internet is needed only once for activation.'),
        { buttons: [btnRoute('POS အသေးစိတ် ကြည့်ရန်', 'pos.html')], chips: ['POS ဈေးနှုန်း', 'POS စမ်းသုံးရန်'] });
    return reply('pos-features', pick(lang,
      'NeoTech POS က ဆိုင်အမျိုးအစား ၉ မျိုးအတွက် Windows Offline POS ပါနော် 🏪\n• Barcode အရောင်း + ဘောက်ချာ Print (A4/A5/80mm/58mm)\n• လက်ကျန် Stock / ကုန်ဝင် / ကုန်ထွက်\n• အကြွေးစာရင်း၊ အသုံးစရိတ်၊ အမြတ်အစွန်း Report\n• Service အလုပ်၊ Warranty၊ Quotation\n• မြန်မာ / English နှစ်မျိုးလုံး၊ ၁၅ ရက် အခမဲ့ စမ်းသုံးနိုင်',
      'NeoTech POS is an offline Windows POS for 9 shop types 🏪\n• Barcode sales + voucher printing (A4/A5/80mm/58mm)\n• Stock, goods-in / goods-out\n• Debt, expenses, profit reports\n• Service jobs, warranty, quotations\n• Burmese / English, 15-day free trial'),
      { buttons: [btnRoute('POS အသေးစိတ် ကြည့်ရန်', 'pos.html')].concat(contactButtons()), chips: ['POS ဈေးနှုန်း', 'POS စမ်းသုံးရန်', 'POS ဝယ်ချင်တယ်'] });
  }

  /* troubleshooting (before generic service/software) */
  var trouble = troubleshoot(q, lang, apps);
  if (trouble) return trouble;

  /* service prices / services */
  for (var si = 0; si < SERVICE_PRICES.length; si++) {
    var sp = SERVICE_PRICES[si];
    if (has(q, sp.keys) && has(q, ['ဈေး', 'price', 'ဘယ်လောက်', 'ကျပ်', 'service', 'ဝန်ဆောင်မှု', 'လုပ်ချင်', 'ပြင်', 'တင်', 'တပ်', 'ရှင်း', 'လဲ', 'setup'])) {
      return reply('service-price', pick(lang,
        sp.my + '\nစတင်ဈေး — ' + sp.price + ' ကျပ် ပါနော်။\nနောက်ဆုံးဈေးက စက်အခြေအနေပေါ် မူတည်လို့ စစ်ဆေးပြီးမှ မပြင်ခင် ဈေးကို အရင်ပြောပြပါတယ်နော်။',
        sp.en + '\nStarting price — ' + sp.price + ' Ks.\nFinal price depends on the machine; we check first and quote before repairing.'),
        { buttons: contactButtons().concat([btnRoute('Service ဈေးနှုန်းစာရင်း', '#/services')]), chips: CHIPS });
    }
  }
  if (has(q, ['service', 'ဝန်ဆောင်မှု', 'ပြင်ချင်', 'ပြင်ရန်', 'repair', 'ပြင်ဆိုင်', 'computer ပြင်', 'laptop ပြင်'])) {
    return reply('services', pick(lang,
      'NeoTech Computer မှာ ဒီ Service တွေ ရပါတယ်နော် 🔧 (စတင်ဈေးများ)\n• Windows တင်ပေးခြင်း — 25,000 ကျပ်\n• Software တပ်ဆင် Setup — 15,000 ကျပ်\n• PC နှေးခြင်း / Virus ရှင်းခြင်း — 20,000 ကျပ်\n• အတွင်းပိုင်း သန့်ရှင်းရေး — 25,000 ကျပ်\n• SSD/RAM တပ်ဆင်ခ — 10,000 ကျပ်\n• Motherboard/Power ပြင် — 40,000 ကျပ်\nစစ်ဆေးပြီးမှ မပြင်ခင် ဈေးကို အရင်ပြောပြပါတယ်နော်။ ပျဉ်းမနား၊ နေ့တိုင်း 9AM–7PM ပါ။',
      'Our services 🔧 (starting prices)\n• Windows installation — 25,000 Ks\n• Software setup — 15,000 Ks\n• Slow PC / virus clean-up — 20,000 Ks\n• Internal cleaning — 25,000 Ks\n• SSD/RAM fitting — 10,000 Ks\n• Motherboard/power repair — 40,000 Ks\nWe check first and quote before repairing. Pyinmana, daily 9AM–7PM.'),
      { buttons: contactButtons().concat([btnRoute('Service အသေးစိတ်', '#/services')]), chips: CHIPS });
  }

  /* site sections */
  if (has(q, ['second', 'အဟောင်း', 'တစ်ပတ်ရစ်', 'used computer', 'စက်အဟောင်း', 'ရောင်းချင်']))
    return reply('second', pick(lang,
      'Second Computer စာမျက်နှာမှာ အသုံးပြုပြီး Computer တွေ ကြည့်နိုင်သလို ကိုယ့်စက်ကိုလည်း တင်ရောင်းနိုင်ပါတယ်နော် 💻 ဝယ်ခါနီး စက်ကို သေချာစစ်ဆေးပြီး ကြိုတင်ငွေ မလွှဲပါနဲ့နော်။',
      'On the Second Computer page you can browse used computers or list your own for sale 💻 Please inspect before buying and never pay in advance.'),
      { buttons: [btnRoute('Second Computer ကြည့်ရန်', '#/second')], chips: CHIPS });
  if (has(q, ['product', 'ပစ္စည်း', 'ဝယ်လို့ရတဲ့', 'accessories', 'mouse', 'keyboard ဝယ်']))
    return reply('products', pick(lang,
      'Products စာမျက်နှာမှာ Computer ပစ္စည်းတွေ ဈေးနှုန်းနဲ့တကွ ကြည့်နိုင်ပါတယ်နော် 🛒 လိုချင်တာရှိရင် ဖုန်း / Telegram ကနေ မေးလိုက်ပါနော်။',
      'Browse computer products with prices on the Products page 🛒 Ask us by phone or Telegram for anything you want.'),
      { buttons: [btnRoute('Products ကြည့်ရန်', '#/products')].concat(contactButtons()), chips: CHIPS });
  if (has(q, ['tool', 'ကိရိယာ', 'speed test', 'အမြန်နှုန်း စစ်']))
    return reply('tools', pick(lang, 'Tools စာမျက်နှာမှာ အသုံးဝင်တဲ့ Online ကိရိယာတွေ အခမဲ့ သုံးနိုင်ပါတယ်နော် 🧰', 'Use our free online tools on the Tools page 🧰'),
      { buttons: [btnRoute('Tools ကြည့်ရန်', '#/tools')], chips: CHIPS });
  if (has(q, ['video', 'သင်ခန်းစာ', 'lesson', 'a+', 'motherboard သင်']) &&
      !has(q, ['software', 'ဆော့ဖ်ဝဲ', 'ရှာ', 'download', 'player', 'ကြည့်တဲ့']))
    return reply('videos', pick(lang,
      'Video စာမျက်နှာမှာ Computer A+ နှင့် Motherboard Repair သင်ခန်းစာတွေ အခမဲ့ ကြည့်နိုင်ပါတယ်နော် 🎬 YouTube @neotechcomputer မှာလည်း နေ့တိုင်း အသစ်တင်ပါတယ်နော်။',
      'Watch free Computer A+ and Motherboard Repair lessons on the Videos page 🎬 New videos daily on YouTube @neotechcomputer.'),
      { buttons: [btnRoute('Video များ ကြည့်ရန်', '#/videos'), { label: '▶️ YouTube', href: CONFIG.youtube }], chips: CHIPS });
  if (has(q, ['news', 'သတင်း', 'tech news']))
    return reply('news', pick(lang, 'Tech News စာမျက်နှာမှာ နည်းပညာသတင်းအသစ်တွေ နေ့တိုင်း ဖတ်နိုင်ပါတယ်နော် 📰', 'Read fresh tech news daily on the Tech News page 📰'),
      { buttons: [btnRoute('Tech News ဖတ်ရန်', '#/news')], chips: CHIPS });
  if (has(q, ['android', 'apk', 'app ဒေါင်း', 'ဖုန်း app', 'mobile app']))
    return reply('app', pick(lang,
      'NeoTech Android App (APK) ကို Website ကနေ Download ဆွဲပြီး ဖုန်းမှာ တပ်သုံးနိုင်ပါတယ်နော် 📱 App ထဲမှာလည်း Software တွေ ဒီအတိုင်း ရှာပြီး Download လုပ်နိုင်ပါတယ်။',
      'Download the NeoTech Android app (APK) from this website 📱 You can search and download the same software inside the app.'),
      { buttons: [btnRoute('Software များ ကြည့်ရန်', '#/software')].concat(contactButtons()), chips: CHIPS });

  /* categories / popular */
  if (has(q, ['အမျိုးအစား', 'category', 'categories', 'ဘာဆော့ဖ်ဝဲတွေ', 'software ဘာတွေ'])) {
    var catButtons = cats.map(function (c) {
      return btnRoute((c.name && (lang === 'en' ? c.name.en : c.name.my)) || c.id, '#/software/' + c.id);
    });
    return reply('categories', pick(lang,
      'Software အမျိုးအစားတွေပါနော် 📂 ကြိုက်တဲ့ အမျိုးအစားကို နှိပ်ကြည့်ပါ၊ ဒါမှမဟုတ် Software နာမည် ရိုက်ရှာလိုက်ပါနော်။',
      'Here are the software categories 📂 Tap one, or type a software name to search.'),
      { buttons: catButtons, chips: ['အသုံးများဆုံး Software', 'POS ဈေးနှုန်း'] });
  }
  if (has(q, ['အသုံးများ', 'popular', 'best software', 'ကောင်းတဲ့ software', 'recommend', 'အကြံပြု'])) {
    var pop = apps.filter(function (a) { return a.popular; }).slice(0, 5);
    if (!pop.length) pop = apps.slice(0, 5);
    var popCards = cardsOf(pop, lang);
    return reply('popular', pick(lang, 'အသုံးများဆုံး Software တွေပါနော် ⭐ နှိပ်ပြီး အသေးစိတ် ကြည့် / Download လုပ်နိုင်ပါတယ်။',
      'Our most popular software ⭐ Tap one for details and download.'),
      { cards: popCards, lastResults: popCards, chips: CHIPS });
  }

  /* how to download (generic) */
  if (has(q, ['ဘယ်လို download', 'how to download', 'download လုပ်နည်း', 'ဆွဲနည်း', 'install လုပ်နည်း', 'ဘယ်လိုတပ်']) &&
      searchApps(apps, q, 1).length === 0) {
    return reply('how-download', pick(lang,
      'Download လုပ်နည်းပါနော် ⬇️\n၁။ Software နာမည်ကို ဒီမှာ ရိုက်ရှာပါ (သို့) Software စာမျက်နှာမှာ ရှာပါ\n၂။ Software ကို နှိပ်ပြီး အသေးစိတ် စာမျက်နှာ ဖွင့်ပါ\n၃။ Download ခလုတ် နှိပ်ပါ — တိုက်ရိုက် Download ကျပါမယ်\n၄။ မြန်မာလို Install လုပ်နည်းကိုလည်း အဲဒီစာမျက်နှာမှာပဲ ဖတ်နိုင်ပါတယ်နော်',
      'How to download ⬇️\n1. Search the software name here or on the Software page\n2. Tap it to open its detail page\n3. Press Download — the file downloads directly\n4. A Burmese install guide is on the same page'),
      { buttons: [btnRoute('Software များ ကြည့်ရန်', '#/software')], chips: CHIPS });
  }

  /* software search (explicit or implicit name match) */
  var results = searchApps(apps, raw, 5);
  var wantsSoftware = has(q, ['software', 'ဆော့ဖ်ဝဲ', 'download', 'ဒေါင်း', 'ရှာ', 'လိုချင်', 'ရှိလား', 'app', 'free', 'အခမဲ့']);
  if (results.length && (wantsSoftware || results.length <= 5)) {
    // avoid hijacking unrelated chat: require a decent name/keyword hit when not explicit
    var strong = results.some(function (a) {
      var n = norm(a.name);
      return q.indexOf(n.split(' ')[0]) !== -1 && n.split(' ')[0].length >= 3;
    });
    if (wantsSoftware || strong) {
      var rCards = cardsOf(results, lang);
      return reply('software-search', pick(lang,
        'ရှာတွေ့တာလေးတွေပါနော် 🔍 နှိပ်ပြီး အသေးစိတ် ကြည့် / Download လုပ်နိုင်ပါတယ်။',
        'Here is what I found 🔍 Tap one for details and download.'),
        { cards: rCards, lastResults: rCards, chips: ['ပထမတစ်ခု ဖွင့်ပေးပါ', 'အသုံးများဆုံး Software'] });
    }
  }
  if (wantsSoftware) {
    var close = closestApps(apps, raw, 3);
    var cCards = cardsOf(close, lang);
    return reply('software-not-found', pick(lang,
      'အဲဒီ Software ကို စာရင်းထဲမှာ မတွေ့သေးဘူးနော် 🙏' +
      (close.length ? '\nနီးစပ်တာလေးတွေ အောက်မှာ ပြထားပါတယ်။' : '') +
      '\nလိုချင်တဲ့ Software နာမည်ကို Telegram ကနေ တောင်းဆိုလိုက်ပါနော် — အခမဲ့ တရားဝင်ဆိုရင် ထည့်ပေးပါမယ်။',
      'I could not find that software in our catalog yet 🙏' +
      (close.length ? '\nClosest matches are below.' : '') +
      '\nRequest it on Telegram — if it is free and legitimate, we will add it.'),
      { cards: cCards, lastResults: cCards, buttons: [btnTg(), btnRoute('Software အားလုံး ကြည့်ရန်', '#/software')], chips: CHIPS });
  }

  /* generic price question */
  if (has(q, ['ဈေး', 'price', 'ဘယ်လောက်', 'how much', 'ကျပ်'])) {
    return reply('price-unknown', pick(lang,
      'ဘယ်အရာရဲ့ ဈေးနှုန်းကို သိချင်တာလဲနော်? POS ဆိုရင် "POS ဈေးနှုန်း" လို့ မေးလိုက်ပါ၊ Service ဆိုရင် ဥပမာ "Windows တင် ဈေး" လို့ မေးနိုင်ပါတယ်။\nပစ္စည်းဈေးဆိုရင် ဈေးအပြောင်းအလဲရှိလို့ ဖုန်း / Telegram ကနေ မေးပေးပါနော် — ' + CONFIG.phone,
      'Which price would you like? Ask "POS price" or e.g. "Windows install price".\nFor product prices, please call or message us as prices change — ' + CONFIG.phone),
      { buttons: contactButtons(), chips: ['POS ဈေးနှုန်း', 'Windows တင် ဈေး', 'Service ဈေးနှုန်း'] });
  }

  /* fallback — never a dead end */
  return reply('fallback', pick(lang,
    'အဲဒီမေးခွန်းကို ကျွန်မ သေချာမဖြေနိုင်သေးဘူးနော် 🙏 ဒါလေးတွေ မေးကြည့်ပါ — Software နာမည် ရိုက်ရှာတာ၊ POS ဈေးနှုန်း၊ Computer ပြဿနာ (ဥပမာ "PC နှေးနေတယ်")၊ ဆိုင်လိပ်စာ/ဖုန်း။\nလူနဲ့ တိုက်ရိုက်မေးချင်ရင်လည်း ရပါတယ်နော် 👇',
    'I am not sure about that yet 🙏 Try asking for a software name, POS prices, a computer problem (e.g. "PC is slow"), or our address/phone.\nYou can also talk to a human directly 👇'),
    { buttons: contactButtons(), chips: CHIPS });
}

/* ---------------- v2 deeper local brain ---------------- */
var ROMAN = [
  ['pos zay hnone','pos ဈေးနှုန်း'],['pos zay','pos ဈေး'],['software lo chin','software လိုချင်'],
  ['computer pyin chin','computer ပြင်ချင်'],['laptop pyin chin','laptop ပြင်ချင်'],
  ['download swal chin','download ဆွဲချင်'],['download chin','download လိုချင်'],
  ['swal chin','ဆွဲချင်'],['lo chin','လိုချင်'],['pyin chin','ပြင်ချင်'],['wal chin','ဝယ်ချင်'],
  ['yaung chin','ရောင်းချင်'],['tin chin','တင်ချင်'],['tatt chin','တပ်ချင်'],['sin chin','တပ်ချင်'],
  ['kyay zu tin par tal','ကျေးဇူးတင်ပါတယ်'],['kyay zu','ကျေးဇူး'],
  ['nay kg lar','နေကောင်းလား'],['nay kaung lar','နေကောင်းလား'],
  ['bal lout','ဘယ်လောက်'],['b lout','ဘယ်လောက်'],['bal mar','ဘယ်မှာ'],['bal lo','ဘယ်လို'],
  ['bal thu','ဘယ်သူ'],['sai lai sar','ဆိုင်လိပ်စာ'],['hsine lai sar','ဆိုင်လိပ်စာ'],
  ['lai sar','လိပ်စာ'],['sai phwint','ဆိုင်ဖွင့်'],['hsine phwint','ဆိုင်ဖွင့်'],
  ['phwint lar','ဖွင့်လား'],['pate pi lar','ပိတ်ပြီလား'],['a khu phwint','အခုဖွင့်'],
  ['pc hnay','pc နှေး'],['computer hnay','computer နှေး'],['hnay nay','နှေးနေ'],
  ['ma pwint','မပွင့်'],['pu nay','ပူနေ'],['a yan pu','အရမ်းပူ'],
  ['zay hnone','ဈေးနှုန်း'],['zay','ဈေး'],['a kha mae','အခမဲ့'],['a la kar','အခမဲ့'],
  ['san thone','စမ်းသုံး'],['thone chin','သုံးချင်'],['sharr pay','ရှာပေး'],['sha pay','ရှာပေး'],
  ['shi lar','ရှိလား'],['ya lar','ရလား'],['pay par','ပေးပါ'],['pyaw par','ပြောပါ'],
  ['sine','ဆိုင်'],['hsine','ဆိုင်'],['sai','ဆိုင်']
];
function expandRoman(q) {
  var out = ' ' + q + ' ';
  ROMAN.forEach(function (pair) {
    out = out.split(' ' + pair[0] + ' ').join(' ' + pair[1] + ' ');
    out = out.split(' ' + pair[0] + '?').join(' ' + pair[1] + '?');
  });
  return norm(out);
}
function myanmarNow(ctx) {
  var d = (ctx && ctx.now) ? new Date(ctx.now) : new Date();
  // Myanmar is UTC+6:30 year-round.
  var utc = d.getTime() + d.getTimezoneOffset() * 60000;
  return new Date(utc + (6.5 * 60 * 60000));
}
function budgetLakh(q) {
  var m = q.match(/([0-9]+(?:\.[0-9]+)?)\s*(?:သိန်း|lakh|lakhs)/);
  if (m) return parseFloat(m[1]);
  m = q.match(/([0-9]{6,})/);
  if (m) return parseInt(m[1], 10) / 100000;
  return null;
}
var NEEDS = [
  { keys:['video edit','ဗီဒီယို တည်းဖြတ်','video တည်းဖြတ်','ဗီဒီယိုဖြတ်','တည်းဖြတ်'], search:'video editor edit shotcut capcut openshot', my:'Video တည်းဖြတ်ဖို့ဆိုရင် ဒါလေးတွေ ကြည့်ပါနော် 🎬 အစပြုသူဆို လွယ်တာက စပြီး၊ ကျွမ်းလာရင် Feature စုံတာ သုံးပါ။', en:'For video editing, look at these 🎬 Start with the easy one; move to a fuller editor as you improve.' },
  { keys:['photo edit','ဓာတ်ပုံ ပြင်','photo ပြင်','image edit','ပုံတည်းဖြတ်'], search:'photo image editor gimp paint design', my:'ဓာတ်ပုံ ပြင်ဖို့ဆိုရင် ဒါလေးတွေ အဆင်ပြေပါတယ်နော် 🖼️', en:'For photo editing, these are good choices 🖼️' },
  { keys:['pdf ဖတ်','pdf reader','pdf ဖွင့်','pdf ကြည့်','pdf'], search:'pdf reader sumatra adobe', my:'PDF ဖတ်ဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 📄', en:'For reading PDFs, try these 📄' },
  { keys:['antivirus','virus ကာ','ဗိုင်းရပ်စ် ကာ','security software'], search:'antivirus security malware defender', my:'Virus ကာကွယ်ဖို့ Windows Defender ကို အရင် ဖွင့်ထားပါနော် 🛡️ ထပ်လိုရင် အောက်က အခမဲ့ Software ကြည့်ပါ။ Crack Antivirus တော့ မသုံးပါနဲ့နော်။', en:'Keep Windows Defender on first 🛡️ If you need more, see the free options below. Never use a cracked antivirus.' },
  { keys:['download manager','download မြန်','file download ဆွဲ','ဒေါင်းလုပ် မြန်'], search:'download manager downloader', my:'Download မြန်မြန်နဲ့ ရပ်ထား/ဆက်ဆွဲလို့ရအောင် ဒါလေးတွေ ကြည့်ပါနော် ⬇️', en:'For faster, resumable downloads, look at these ⬇️' },
  { keys:['screen record','screen မှတ်','မျက်နှာပြင် မှတ်','record လုပ်','recording software'], search:'screen recorder obs record capture', my:'Screen Record လုပ်ဖို့ ဒါလေးတွေ အဆင်ပြေပါတယ်နော် 🎥', en:'For screen recording, these work well 🎥' },
  { keys:['myanmar font','မြန်မာ font','ဖောင့်','font တပ်','စာရိုက်','typing','unicode','pyidaungsu'], search:'myanmar font unicode pyidaungsu typing keyboard', my:'မြန်မာစာ ရိုက်ဖို့ Unicode Font (Pyidaungsu) နဲ့ Keyboard လိုပါတယ်နော် ⌨️ အောက်မှာ ရှာပေးထားပါတယ်။', en:'For Myanmar typing you need a Unicode font (Pyidaungsu) and a keyboard ⌨️ See below.' },
  { keys:['driver','ဒရိုင်ဘာ'], search:'driver update hardware', my:'Driver ကို ထုတ်လုပ်သူ Website အစစ်ကနေ ဆွဲတာ အလုံခြုံဆုံးပါနော် ⚙️ Driver Software သုံးမယ်ဆိုရင်လည်း အောက်က စာရင်းထဲက တစ်ခုပဲ သုံးပါ၊ မသိတဲ့ Site က မဆွဲပါနဲ့နော်။', en:'Safest is the manufacturer official site for drivers ⚙️ If you use a driver tool, use one from our catalog only.' },
  { keys:['backup software','backup လုပ်','file backup','data backup software'], search:'backup sync file', my:'အရေးကြီး File တွေကို Copy နှစ်နေရာ ထားတာ အကောင်းဆုံးပါနော် 💾 Backup Software လိုရင် ဒါလေးတွေ ကြည့်ပါ။', en:'Keep two copies of important files 💾 Backup tools are below.' },
  { keys:['zip','rar','ဖိုင်ချုံ့','archive ဖွင့်','7z'], search:'zip rar archive 7-zip extract', my:'ZIP/RAR ဖိုင်တွေ ဖွင့်ဖို့/ချုံ့ဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 🗜️', en:'To open/create ZIP and RAR files, use these 🗜️' },
  { keys:['music edit','သီချင်း ပြင်','audio edit','အသံ ပြင်','အသံဖမ်း'], search:'audio music editor audacity record', my:'အသံ/သီချင်း ပြင်ဖို့ ဒါလေးတွေ ကြည့်ပါနော် 🎵', en:'For audio/music editing, look at these 🎵' },
  { keys:['coding','code ရေး','programming','ပရိုဂရမ် ရေး','developer software'], search:'code editor developer vscode programming', my:'Code ရေးဖို့ ဒါလေးတွေ အသုံးများပါတယ်နော် 💻', en:'Popular tools for coding 💻' },
  { keys:['office အခမဲ့','office free','word excel','microsoft office အစား','office အစားထိုး'], search:'office libreoffice word excel document', my:'Microsoft Office အစား အခမဲ့ တရားဝင် သုံးနိုင်တာက LibreOffice ပါနော် 📝 Word/Excel/PowerPoint ဖိုင်တွေ ဖွင့်/ပြင်/သိမ်းနိုင်ပါတယ်။ Crack Office တော့ မသုံးပါနဲ့နော်။', en:'LibreOffice is the free, legitimate Microsoft Office alternative 📝 It opens and edits Word/Excel/PowerPoint files. Avoid cracked Office.' }
];
function needReply(q, lang, apps) {
  for (var i = 0; i < NEEDS.length; i++) {
    if (has(q, NEEDS[i].keys)) {
      var found = searchApps(apps, NEEDS[i].search, 5);
      var cards = cardsOf(found, lang);
      return reply('recommend-need', pick(lang, NEEDS[i].my, NEEDS[i].en) +
        (found.length ? '' : pick(lang, '\nစာရင်းထဲမှာ အတိအကျ မတွေ့သေးရင် Telegram ကနေ တောင်းဆိုလိုက်ပါနော်။', '\nIf nothing matches exactly, request it on Telegram.')),
        { cards: cards, lastResults: cards, buttons: found.length ? [] : [btnTg()], chips: CHIPS });
    }
  }
  return null;
}
function compareReply(q, lang, apps) {
  var isCompare = has(q, ['vs', 'versus', 'နဲ့ ယှဉ်', 'ယှဉ်ပြ', 'ဘယ်ဟာ ပိုကောင်း', 'ဘယ်ဟာကောင်း', 'which is better', 'compare']);
  if (!isCompare) return null;
  if (has(q, ['ssd', 'hdd'])) return null; // hardware answer below
  if (has(q, ['laptop', 'desktop'])) return null;
  if (has(q, ['windows 10', 'windows 11'])) return null;
  var parts = q.split(/\s+(?:vs|versus|နှင့်|နဲ့)\s+/);
  if (parts.length < 2) return null;
  var a = searchApps(apps, parts[0], 1)[0];
  var b = searchApps(apps, parts[1], 1)[0];
  if (!a || !b || a.id === b.id) return null;
  var cards = cardsOf([a, b], lang);
  var rec = a.popular && !b.popular ? a : (b.popular && !a.popular ? b : a);
  return reply('compare-software', pick(lang,
    a.name + ' နဲ့ ' + b.name + ' နှစ်ခုလုံး သုံးလို့ရပါတယ်နော် ⚖️\n• ' + a.name + (a.size ? ' (' + a.size + ')' : '') + ' — ' + ((a.tagline || {}).my || '') +
    '\n• ' + b.name + (b.size ? ' (' + b.size + ')' : '') + ' — ' + ((b.tagline || {}).my || '') +
    '\nအစပြုသူအတွက် ကျွန်မ အကြံပြုတာက ' + rec.name + ' ပါ။ အသေးစိတ်ကို နှိပ်ကြည့်ပါနော်။',
    'Both ' + a.name + ' and ' + b.name + ' are fine ⚖️\n• ' + a.name + (a.size ? ' (' + a.size + ')' : '') +
    '\n• ' + b.name + (b.size ? ' (' + b.size + ')' : '') +
    '\nFor most beginners I recommend ' + rec.name + '. Tap for details.'),
    { cards: cards, lastResults: cards, chips: CHIPS });
}
function answerV2(q, lang, ctx, apps, cats, raw) {
  var name = ctx.name || '';
  /* complaint / angry customer first */
  if (has(q, ['မကျေနပ်','စိတ်ပျက်','စိတ်ဆိုး','တိုင်မယ်','refund','ငွေပြန်အမ်း','ဝန်ဆောင်မှု မကောင်း','အလိမ်ခံ','complaint','မကောင်းဘူး ဆိုင်']))
    return reply('complaint', pick(lang,
      'စိတ်မကောင်းဖြစ်ရတဲ့အတွက် တောင်းပန်ပါတယ်နော် 🙏 အဆင်မပြေတာ ဘာဖြစ်ခဲ့လဲ ပြောပြပေးပါ၊ ဆိုင်ရှင်ကို တိုက်ရိုက် ပြောနိုင်အောင် ဖုန်း ' + CONFIG.phone + ' (သို့) Telegram @kohtike1367 ကနေ ဆက်သွယ်ပေးပါနော်။ သေချာ ပြန်စစ်ဆေးပေးပါမယ်။',
      'I am very sorry about that 🙏 Please tell us what happened, and contact the owner directly on ' + CONFIG.phone + ' or Telegram @kohtike1367. We will check it properly.'),
      { buttons: contactButtons(), chips: CHIPS });
  /* small talk */
  if (has(q, ['နေကောင်းလား','how are you','နေကောင်းရဲ့လား']))
    return reply('smalltalk', pick(lang, 'နေကောင်းပါတယ်နော်' + (name ? ' ' + name : '') + ' 😊 မေးပေးတာ ကျေးဇူးပါ။ ဘာကူညီပေးရမလဲနော်?', 'I am doing well, thank you 😊 How can I help you?'), { chips: CHIPS });
  if (has(q, ['ဘယ်သူ လုပ်ထား','ဘယ်သူဖန်တီး','who made you','who created you','ဘယ်သူ သင်ပေး']))
    return reply('who-made', pick(lang, 'ကျွန်မကို NeoTech Computer က သင်ပေးထားတာပါနော် 🤖 ဆိုင် Customer တွေကို မြန်မြန် ကူညီနိုင်ဖို့ပါ။', 'I was trained by NeoTech Computer 🤖 to help our customers quickly.'), { chips: CHIPS });
  if (has(q, ['ဟာသ','joke','ရယ်စရာ']))
    return reply('joke', pick(lang, 'Computer က ဘာလို့ အေးနေလဲ သိလား? Windows တွေ ဖွင့်ထားလို့ပါ 😄 နောက်ထပ် ဘာကူညီပေးရမလဲနော်?', 'Why was the computer cold? It left its Windows open 😄 How else can I help?'), { chips: CHIPS });
  if (has(q, ['အသက်ဘယ်လောက်','how old are you','ချစ်လား','love you']))
    return reply('smalltalk', pick(lang, 'ကျွန်မက AI Agent လေးမို့ အသက်တော့ မရှိပါဘူးနော် 😊 ဒါပေမဲ့ Customer တွေကို ကူညီရတာ ကြိုက်ပါတယ်။ ဘာလိုအပ်ပါသလဲနော်?', 'I am an AI agent, so I have no age 😊 But I do enjoy helping customers. What do you need?'), { chips: CHIPS });
  /* open now? (Myanmar time) */
  if (has(q, ['အခု ဖွင့်','အခုဖွင့်','ဖွင့်နေလား','ပိတ်ပြီလား','open now','still open','အခု လာလို့','လာလို့ရသေးလား'])) {
    var mm = myanmarNow(ctx), h = mm.getHours();
    var open = h >= 9 && h < 19;
    return reply('open-now', pick(lang,
      open ? 'အခု ဖွင့်ထားပါတယ်နော် ✅ ည ၇ နာရီအထိ ဖွင့်ပါတယ်။ ပျဉ်းမနား ဆိုင်ကို လာလို့ရပါတယ်နော်၊ ဖုန်း ' + CONFIG.phone
           : 'အခု ပိတ်ချိန်ဖြစ်နေပါတယ်နော် 🌙 နေ့တိုင်း မနက် ၉ နာရီမှ ည ၇ နာရီ ဖွင့်ပါတယ်။ Telegram ကနေ စာပို့ထားလို့ရပါတယ်နော်။',
      open ? 'Yes, we are open now ✅ until 7 PM in Pyinmana. Call ' + CONFIG.phone
           : 'We are closed right now 🌙 Open daily 9 AM – 7 PM. You can leave a message on Telegram.'),
      { buttons: contactButtons(), chips: CHIPS });
  }
  /* follow-ups using context */
  var last = ctx.lastIntent || '';
  if (/^(ဈေးကော|ဈေးနှုန်းကော|price ကော|how much|ဘယ်လောက်လဲ ကော)[\s?？]*$/.test(q) || q === 'ဈေးကော') {
    if (last.indexOf('pos') === 0) return reply('pos-price', pick(lang, POS_PRICES_MY, POS_PRICES_EN), { buttons: [btnRoute('POS အသေးစိတ် ကြည့်ရန်','pos.html')].concat(contactButtons()), chips:['POS ဝယ်ချင်တယ်','POS စမ်းသုံးရန်'] });
    if (ctx.lastResults && ctx.lastResults.length)
      return reply('followup-price', pick(lang, 'အဲဒီ Software တွေက အခမဲ့ တရားဝင် Software တွေပါနော် ✅ Download ဆွဲတာ ပိုက်ဆံ မပေးရပါဘူး။', 'Those are free, legitimate software ✅ No payment to download.'), { cards: ctx.lastResults, chips: CHIPS });
    return reply('price-unknown', pick(lang, 'ဘယ်အရာရဲ့ ဈေးလဲနော်? POS / Service / ပစ္စည်း တစ်ခုခု ပြောပေးပါနော်။', 'Which price do you mean? POS, a service, or a product?'), { buttons: contactButtons(), chips:['POS ဈေးနှုန်း','Windows တင် ဈေး'] });
  }
  if (has(q, ['download link ကော','link ကော','download ကော','ဆွဲချင်တယ် အဲဒါ']) && ctx.lastResults && ctx.lastResults.length)
    return reply('followup-download', pick(lang, 'ဒီမှာပါနော် 👇 နှိပ်ပြီး အသေးစိတ် စာမျက်နှာကနေ Download ဆွဲလိုက်ပါ။', 'Here you go 👇 Tap to open the detail page and download.'), { cards: ctx.lastResults, chips: CHIPS });
  if (has(q, ['အဲဒါပဲ ယူမယ်','အဲဒါယူမယ်','ဒါပဲ ယူမယ်',"i'll take it",'ယူမယ် အဲဒါ'])) {
    if (last.indexOf('pos') === 0) return reply('pos-buy', posBuyText(lang), { buttons: contactButtons(), chips:['POS စမ်းသုံးရန်'] });
    return reply('take-it', pick(lang, 'ဟုတ်ကဲ့နော် 😊 မှာယူဖို့ ဖုန်း ' + CONFIG.phone + ' (သို့) Telegram @kohtike1367 ကနေ ဆက်သွယ်ပေးပါနော်။', 'Great 😊 To order, please call ' + CONFIG.phone + ' or message Telegram @kohtike1367.'), { buttons: contactButtons(), cards: ctx.lastResults || [], chips: CHIPS });
  }
  if (has(q, ['အသေးစိတ် ကော','အသေးစိတ်ပြော','more detail','ဆက်ပြော']) && ctx.lastResults && ctx.lastResults.length)
    return reply('followup-detail', pick(lang, 'အသေးစိတ်ကို အောက်က Card နှိပ်ပြီး ကြည့်လို့ရပါတယ်နော် 👇 Install လုပ်နည်းလည်း အဲဒီစာမျက်နှာမှာ ပါပါတယ်။', 'Tap a card below for full details and the install guide 👇'), { cards: ctx.lastResults, chips: CHIPS });
  /* POS deeper */
  if (has(q, ['pos','ပီအိုအက်စ်']) || (last.indexOf('pos') === 0 && has(q, ['barcode','printer','stock','အကြွေး','report','backup','staff','ဝန်ထမ်း']))) {
    if (has(q, ['barcode','ဘားကုဒ်','scanner','စကန်နာ']))
      return reply('pos-barcode', pick(lang,'NeoTech POS မှာ Barcode Scanner (USB) ချိတ်သုံးနိုင်သလို Camera နဲ့လည်း Scan ဖတ်နိုင်ပါတယ်နော် 📷 ပစ္စည်းကို Scan ဖတ်လိုက်တာနဲ့ အရောင်းထဲ တန်းဝင်ပြီး ဈေး/Stock အလိုအလျောက် တွက်ပေးပါတယ်။ Scanner မရှိလည်း နာမည်ရိုက်ရှာပြီး ရောင်းလို့ရပါတယ်နော်။','NeoTech POS works with a USB barcode scanner and camera scanning 📷 Scanning adds the item with price/stock automatically. You can also search by name without a scanner.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['printer','ပရင်တာ','80mm','58mm','a5','ဘောက်ချာ ထုတ်']))
      return reply('pos-printer', pick(lang,'POS ဘောက်ချာကို A4 / A5 / 80mm / 58mm Printer အမျိုးမျိုးနဲ့ ထုတ်နိုင်ပါတယ်နော် 🖨️ Thermal Printer (80mm) ဆိုရင် ဆိုင်အရောင်းအတွက် အမြန်ဆုံးပါ။ Print Customize မှာ ဆိုင်နာမည်/Logo/ပုံစံ ပြင်လို့ရပါတယ်။','POS vouchers print on A4 / A5 / 80mm / 58mm printers 🖨️ An 80mm thermal printer is fastest for shop sales. Shop name/logo/layout are customizable.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['ဝန်ထမ်း','staff','permission','ခွင့်ပြု','အလုပ်သမား']))
      return reply('pos-staff', pick(lang,'POS မှာ Owner/Admin နဲ့ ဝန်ထမ်း အကောင့် ခွဲထားနိုင်ပါတယ်နော် 👥 ဝန်ထမ်းက ယနေ့အရောင်းပဲ မြင်ရပြီး အမြတ်/ကုန်ကျစရိတ် မမြင်ရအောင် သတ်မှတ်ထားလို့ရပါတယ်။ ဘယ် Menu သုံးခွင့်ပေးမလဲဆိုတာ Admin က ရွေးပေးနိုင်ပါတယ်နော်။','POS has owner/admin and staff accounts 👥 Staff can be limited to today sales only, without seeing profit/cost. Admin controls which menus each person can use.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['stock','လက်ကျန်','ကုန်ဝင်','ကုန်ထွက်','ပစ္စည်းစာရင်း']))
      return reply('pos-stock', pick(lang,'POS မှာ လက်ကျန် Stock ကို အလိုအလျောက် တွက်ပေးပါတယ်နော် 📦 ကုန်ဝင် (ဘယ်သူ့ဆီက)၊ ကုန်ထွက် (ဘယ်သူ့ဆီ)၊ အရောင်း ခွဲမှတ်ထားပြီး Stock နည်းလာရင် သတိပေးပါတယ်။','POS tracks remaining stock automatically 📦 Goods-in, goods-out and sales are recorded separately, with low-stock awareness.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['အကြွေး','debt','အတိုး','ပေးရန်ရှိ']))
      return reply('pos-debt', pick(lang,'POS မှာ အကြွေးယူတဲ့ Customer စာရင်း၊ ပေးရန်ကျန်၊ ပြန်ဆပ်တာ မှတ်ထားနိုင်ပါတယ်နော် 📒 Supplier ကို ပေးရန်ရှိတာလည်း ခွဲမှတ်နိုင်ပါတယ်။','POS records customer debt, remaining balances and repayments 📒 Supplier payables are tracked separately too.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['report','အစီရင်ခံ','အမြတ်','စာရင်းချုပ်','profit']))
      return reply('pos-report', pick(lang,'POS မှာ နေ့စဉ်/လစဉ် အရောင်း၊ အမြတ်၊ အသုံးစရိတ် Report တွေ ကြည့်နိုင်ပြီး PDF ထုတ်လို့လည်း ရပါတယ်နော် 📊','POS shows daily/monthly sales, profit and expense reports, with PDF export 📊'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['backup','data ပျောက်','data လုံခြုံ','စာရင်း ပျောက်']))
      return reply('pos-backup', pick(lang,'POS Data က ကိုယ့် Computer ထဲမှာပဲ ရှိပြီး Auto Backup လည်း ပါပါတယ်နော် 💾 USB/Drive ထဲ Backup ဖိုင် ပုံမှန် ကူးထားရင် Computer ပျက်ရင်တောင် စာရင်း ပြန်ရနိုင်ပါတယ်။','POS data stays on your own computer with auto backup 💾 Copy the backup to USB/Drive regularly so records survive a PC failure.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['internet လို','အင်တာနက် လို','online လို','wifi လို']))
      return reply('pos-offline', pick(lang,'POS သုံးဖို့ Internet မလိုပါဘူးနော် ✅ Offline အလုပ်လုပ်ပါတယ်။ Activation Key ထည့်ချိန်မှာပဲ Internet တစ်ကြိမ် လိုပါတယ်။','No internet needed to use the POS ✅ It works offline; internet is needed once for activation.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
  }
  /* payment / delivery — never invent */
  if (has(q, ['ငွေချေ','payment method','kbzpay','kpay','wavepay','wave pay','ဘဏ် လွှဲ','ငွေလွှဲ','ဘယ်လို ပေးရ']))
    return reply('payment', pick(lang,'ငွေချေနည်းကို ဆိုင်နဲ့ တိုက်ရိုက် အတည်ပြုပေးပါနော် 🙏 ဖုန်း ' + CONFIG.phone + ' (သို့) Telegram @kohtike1367 ကနေ မေးလိုက်ရင် အဆင်ပြေဆုံး နည်းလမ်း ပြောပြပါမယ်။ ကျွန်မ မသေချာတာ မပြောချင်လို့ပါနော်။','Please confirm the payment method directly with the shop 🙏 Call ' + CONFIG.phone + ' or message Telegram @kohtike1367 for the best option.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['ပို့ပေး','delivery','အိမ်ရောက်','ပို့ခ','တင်ပို့']))
    return reply('delivery', pick(lang,'ပို့ပေးနိုင်မနိုင်နဲ့ ပို့ခက နေရာပေါ် မူတည်လို့ ဆိုင်ကို အရင် မေးပေးပါနော် 🚚 ဖုန်း ' + CONFIG.phone + ' / Telegram @kohtike1367 ပါ။ POS Activation Key ဆိုရင်တော့ Telegram ကနေ ပို့ပေးပါတယ်နော်။','Delivery availability and fee depend on your location, so please ask the shop first 🚚 ' + CONFIG.phone + ' / Telegram @kohtike1367. POS activation keys are sent via Telegram.'),{buttons:contactButtons(),chips:CHIPS});
  /* service process */
  if (has(q, ['ဘယ်လောက်ကြာ','ဘယ်နှစ်ရက်','ကြာမလဲ','how long','စောင့်ရမလား']) && has(q, ['ပြင်','service','windows','တင်','repair']))
    return reply('service-time', pick(lang,'ပြင်ချိန်က ပြဿနာပေါ် မူတည်ပါတယ်နော် ⏱️ Windows တင်တာ/Software Setup ဆိုရင် ပုံမှန် တစ်ရက်အတွင်း ရတတ်ပြီး၊ Hardware/Motherboard ဆိုရင် စစ်ဆေးပြီးမှ အချိန် ပြောပြပါမယ်။ မပြင်ခင် ဈေးနဲ့ အချိန်ကို အရင် ပြောပြပါတယ်နော်။','Repair time depends on the problem ⏱️ Windows/software setup is usually same-day; hardware/motherboard timing is quoted after diagnosis. We quote price and time before repairing.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['ဘာယူလာ','ဘာတွေ ယူလာ','charger ယူ','bring what','ယူလာရမလဲ']))
    return reply('service-bring', pick(lang,'ဆိုင်လာရင် စက်နဲ့အတူ Charger/Adapter ပါ ယူလာပေးပါနော် 🔌 အရေးကြီး File ရှိရင် ကြိုပြောပါ — မပြင်ခင် Backup လုပ်ပေးပါမယ်။ Password ရှိရင်လည်း စစ်ဆေးဖို့ လိုနိုင်ပါတယ်နော်။','Please bring the charger/adapter with the machine 🔌 Tell us about important files first — we back up before repairing. A login password may be needed for testing.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['အာမခံ','warranty ရ','warranty ရှိ','ပြန်ပျက်']))
    return reply('warranty', pick(lang,'အာမခံက ပြင်တဲ့ အမျိုးအစားနဲ့ လဲတဲ့ ပစ္စည်းပေါ် မူတည်လို့ ဆိုင်မှာ အတိအကျ မေးပေးပါနော် 🙏 ပြင်ပြီးရင် ဘာတွေ လုပ်ထားလဲ၊ ဘယ်လောက် အာမခံလဲ ရှင်းပြပေးပါမယ်။','Warranty depends on the repair type and parts, so please confirm exactly at the shop 🙏 We explain what was done and the warranty after repair.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['data ပျောက်မလား','file ပျောက်မလား','backup လုပ်ပေး','မပြင်ခင်']))
    return reply('service-backup', pick(lang,'မပြင်ခင် အရေးကြီး File တွေကို Backup အရင် လုပ်ပေးပါတယ်နော် 💾 ဒါပေမဲ့ ကိုယ့်ဘက်ကလည်း USB/Drive ထဲ Copy တစ်ခု ထားရင် ပိုလုံခြုံပါတယ်။ Data အရေးကြီးရင် ဆိုင်ကို ကြိုပြောပေးပါနော်။','We back up important files before repairing 💾 Keeping your own copy on USB/Drive is even safer. Please tell us first if data is critical.'),{buttons:contactButtons(),chips:CHIPS});
  /* second computer sell / checklist */
  if (has(q, ['စက်ရောင်း','computer ရောင်း','laptop ရောင်း','တင်ရောင်း','sell my','ရောင်းချင်']) && has(q, ['second','website','ဆိုင်','computer','laptop','စက်']))
    return reply('second-sell', pick(lang,'ကိုယ့် Computer ကို Website မှာ တင်ရောင်းနိုင်ပါတယ်နော် 💻\n၁။ Second Computer စာမျက်နှာမှာ ရောင်းရန် Form ဖြည့်ပါ\n၂။ စက်ဓာတ်ပုံ အစစ် ၆ ပုံ တင်ပါ\n၃။ NeoTech က စစ်ဆေးပြီး ဈေးသတ်မှတ်ပြီးမှ တင်ပေးပါမယ်\nဝယ်သူက ကိုယ့်ဆီ တိုက်ရိုက် ဆက်သွယ်ပါမယ်နော်။','You can list your computer on our website 💻\n1. Fill the sell form on the Second Computer page\n2. Add 6 real photos\n3. NeoTech reviews and sets the market price before publishing\nBuyers contact you directly.'),{buttons:[btnRoute('Second Computer','#/second'),btnRoute('ရောင်းရန် တင်ရန်','#/second-sell')],chips:CHIPS});
  if (has(q, ['second ဝယ်','အဟောင်း ဝယ်','တစ်ပတ်ရစ် ဝယ်','used ဝယ်','စစ်ဆေးနည်း','ဘာစစ်ရ']))
    return reply('second-checklist', pick(lang,'Second Computer ဝယ်ရင် ဒါတွေ စစ်ပါနော် ✅\n• Screen အစက်/အစင်း၊ Keyboard ခလုတ်အားလုံး၊ Touchpad\n• Battery ဘယ်လောက်ခံလဲ၊ Charger အစစ်လား\n• SSD/HDD Health၊ RAM ပမာဏ၊ အပူချိန်/Fan သံ\n• Port အားလုံး၊ Wi-Fi၊ Speaker/Camera\nကြိုတင်ငွေ မလွှဲပါနဲ့၊ စက်ကို ကိုယ်တိုင် စစ်ပြီးမှ ဝယ်ပါနော်။','When buying a used computer, check ✅\n• Screen marks, every keyboard key, touchpad\n• Battery life and original charger\n• SSD/HDD health, RAM size, heat/fan noise\n• All ports, Wi-Fi, speaker/camera\nNever pay in advance; inspect it yourself first.'),{buttons:[btnRoute('Second Computer','#/second')],chips:CHIPS});
  /* compare software */
  var cmp = compareReply(q, lang, apps);
  if (cmp) return cmp;
  /* recommend by need */
  var need = has(q, ['စက်ဝယ်','pc ဝယ်','laptop ဝယ်','computer ဝယ်']) ? null : needReply(q, lang, apps);
  if (need) return need;
  /* PC buying advice */
  if (has(q, ['pc ဝယ်','computer ဝယ်','laptop ဝယ်','စက်ဝယ်','buy a pc','buy laptop','ဘယ် laptop','ဘယ် computer','gaming pc','game ဆော့ဖို့','edit လုပ်ဖို့ စက်','ကျောင်းသုံး','ရုံးသုံး စက်','office သုံး စက်'])) {
    var lakh = budgetLakh(q);
    var use = has(q,['game','gaming','ဂိမ်း']) ? 'gaming' : has(q,['edit','video','တည်းဖြတ်']) ? 'editing' : has(q,['ကျောင်း','student','စာသင်']) ? 'student' : 'office';
    var specMy = use==='gaming' ? 'Gaming ဆိုရင် CPU အလယ်အလတ် + RAM 16GB + SSD 512GB + Graphics Card သီးသန့် ပါတာ ရွေးပါနော် 🎮 Graphics က အရေးအကြီးဆုံးပါ။'
      : use==='editing' ? 'Video Edit ဆိုရင် CPU ကောင်းကောင်း + RAM 16GB (ရရင် 32GB) + SSD မြန်မြန် + Screen အရောင်မှန်တာ ရွေးပါနော် 🎬'
      : use==='student' ? 'ကျောင်းသုံးဆိုရင် RAM 8GB အနည်းဆုံး + SSD 256GB အထက် + Battery ခံတာ ရွေးပါနော် 🎓 SSD မပါတဲ့ စက် မဝယ်ပါနဲ့နော်။'
      : 'ရုံးသုံး/အထွေထွေဆိုရင် RAM 8GB အနည်းဆုံး + SSD 256GB အထက် ဆိုရင် လုံလောက်ပါတယ်နော် 🖥️ SSD ပါတာကို ဦးစားပေး ရွေးပါ။';
    var specEn = use==='gaming' ? 'For gaming choose a mid CPU + 16GB RAM + 512GB SSD + dedicated graphics card 🎮 Graphics matters most.'
      : use==='editing' ? 'For video editing choose a strong CPU + 16GB RAM (32GB if possible) + fast SSD + colour-accurate screen 🎬'
      : use==='student' ? 'For students choose at least 8GB RAM + 256GB+ SSD + good battery 🎓 Never buy without an SSD.'
      : 'For office/general use, at least 8GB RAM + 256GB+ SSD is enough 🖥️ Prioritise the SSD.';
    return reply('pc-buying', pick(lang,
      specMy + (lakh ? '\nဘတ်ဂျက် ' + lakh + ' သိန်းဝန်းကျင်ဆိုရင် အဲဒီအတွင်း ရနိုင်တဲ့ စက်ကို ဆိုင်မှာ စစ်ပေးပါမယ်။' : '') +
      '\nပစ္စည်းဈေးက အပြောင်းအလဲရှိလို့ လက်ရှိဈေးနဲ့ ရနိုင်တဲ့ Model ကို ဖုန်း ' + CONFIG.phone + ' / Telegram ကနေ မေးပေးပါနော် — မသေချာတဲ့ ဈေး ကျွန်မ မပြောချင်လို့ပါ။',
      specEn + (lakh ? '\nWith a budget around ' + lakh + ' lakh Ks, ask us what fits.' : '') +
      '\nPrices change, so please ask the shop for current models/prices on ' + CONFIG.phone + ' / Telegram.'),
      { buttons: contactButtons().concat([btnRoute('Products ကြည့်ရန်','#/products'),btnRoute('Second Computer','#/second')]), chips: CHIPS });
  }
  if (has(q, ['laptop နဲ့ desktop','desktop နဲ့ laptop','laptop vs desktop','ဘယ်ဟာ ဝယ်ရ']))
    return reply('laptop-vs-desktop', pick(lang,'နေရာရွှေ့သုံးရမယ်ဆိုရင် Laptop၊ အိမ်မှာပဲ ထိုင်သုံးပြီး အားပိုလိုချင်/နောက်မှ Upgrade လုပ်ချင်ရင် Desktop က ပိုတန်ပါတယ်နော် 💻🖥️ တူညီတဲ့ ပိုက်ဆံမှာ Desktop က ပိုမြန်တတ်ပါတယ်။','Choose a laptop for portability; choose a desktop for more power and upgrades at home 💻🖥️ At the same budget a desktop is usually faster.'),{buttons:contactButtons(),chips:CHIPS});
  /* hardware basics */
  if (has(q, ['ssd နဲ့ hdd','hdd နဲ့ ssd','ssd vs hdd','ssd ဆိုတာ','hdd ဆိုတာ']))
    return reply('ssd-vs-hdd', pick(lang,'SSD က HDD ထက် အများကြီး မြန်ပါတယ်နော် ⚡ Windows ပွင့်တာ၊ Software ဖွင့်တာ စက္ကန့်ပိုင်းပဲ ကြာပါတယ်။ HDD က ဈေးသက်သာပြီး File အများကြီး သိမ်းဖို့ ကောင်းပါတယ်။ အကောင်းဆုံးက SSD (Windows) + HDD (File သိမ်း) တွဲသုံးတာပါ။','An SSD is much faster than an HDD ⚡ Windows and apps open in seconds. An HDD is cheaper for storing many files. Best is SSD for Windows plus HDD for storage.'),{buttons:contactButtons().concat([btnRoute('Service အသေးစိတ်','#/services')]),chips:CHIPS});
  if (has(q, ['ram ဆိုတာ','ram ဘယ်လောက်','ram လို','memory ဘယ်လောက်']))
    return reply('ram-basics', pick(lang,'RAM က တစ်ပြိုင်နက် ဖွင့်သုံးနိုင်တဲ့ ပမာဏပါနော် 🧠\n• စာရိုက်/Internet — 8GB လုံလောက်\n• Office + Browser အများကြီး — 16GB ပိုချော\n• Game/Video Edit — 16GB အနည်းဆုံး\nRAM နည်းရင် စက် နှေးပြီး Hang တတ်ပါတယ်။ တပ်ဆင်ခ စတင်ဈေး 10,000 ကျပ်ပါနော် (ပစ္စည်းဖိုး မပါ)။','RAM is how much you can run at once 🧠\n• Typing/internet — 8GB is enough\n• Office + many browser tabs — 16GB is smoother\n• Gaming/video editing — at least 16GB\nToo little RAM causes slowness and hangs. Fitting starts at 10,000 Ks (parts extra).'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['cpu ဆိုတာ','processor ဆိုတာ','cpu ဘယ်လို ရွေး']))
    return reply('cpu-basics', pick(lang,'CPU က Computer ရဲ့ ဦးနှောက်ပါနော် 🧠 Core များပြီး Generation အသစ်လေ ပိုမြန်လေပါ။ ရုံးသုံးဆိုရင် အလယ်အလတ် CPU လုံလောက်ပြီး၊ Game/Edit ဆိုရင် CPU ကောင်းကောင်း လိုပါတယ်။ Model အတိအကျက ဘတ်ဂျက်ပေါ် မူတည်လို့ ဆိုင်မှာ မေးပေးပါနော်။','The CPU is the computer brain 🧠 More cores and newer generation means faster. A mid CPU is enough for office; gaming/editing needs a stronger one. Ask the shop for models in your budget.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['gpu','graphics card','ဂရပ်ဖစ်']))
    return reply('gpu-basics', pick(lang,'Graphics Card (GPU) က Game နဲ့ Video Edit အတွက် အရေးကြီးပါတယ်နော် 🎮 ရုံးသုံး/စာရိုက်ရုံဆိုရင် သီးသန့် GPU မလိုပါဘူး။ Game ဆော့မယ်ဆိုရင် GPU ကို ဘတ်ဂျက် အများဆုံး ပေးရွေးပါနော်။','A graphics card (GPU) matters for gaming and video editing 🎮 Office/typing does not need a dedicated GPU. For gaming, spend the biggest share on the GPU.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['windows 10 နဲ့ 11','windows 11 နဲ့ 10','windows 10 vs 11','windows ဘယ်ဟာ']))
    return reply('windows-compare', pick(lang,'စက်အသစ်/အားကောင်းရင် Windows 11၊ စက်ဟောင်း/အားနည်းရင် Windows 10 က ပိုချောပါတယ်နော် 🪟 Windows 10 က Update ရပ်သွားပြီမို့ လုံခြုံရေးအတွက် ရရင် Windows 11 တင်တာ ပိုကောင်းပါတယ်။ ဆိုင်မှာ Windows တင်ပေးခြင်း စတင်ဈေး 25,000 ကျပ်ပါ။','Windows 11 for newer/stronger PCs; Windows 10 runs smoother on older/weaker ones 🪟 Windows 10 updates have ended, so Windows 11 is safer if supported. Installation starts at 25,000 Ks.'),{buttons:contactButtons().concat([btnRoute('Service အသေးစိတ်','#/services')]),chips:CHIPS});
  if (has(q, ['windows တင် နည်း','windows install လုပ်နည်း','how to install windows','windows ပြန်တင် နည်း']))
    return reply('windows-install-steps', pick(lang,'Windows တင်နည်း အကျဉ်းပါနော် 🪟\n၁။ အရေးကြီး File တွေ အရင် Backup လုပ်ပါ\n၂။ Microsoft အစစ် Site ကနေ Windows ဆွဲပြီး Bootable USB လုပ်ပါ\n၃။ USB ကနေ Boot တက်ပြီး Install လုပ်ပါ\n၄။ Driver + Update + အခြေခံ Software တပ်ပါ\nကိုယ်တိုင် မလုပ်ရဲရင် ဆိုင်မှာ တင်ပေးပါတယ် — စတင်ဈေး 25,000 ကျပ်၊ Backup အရင် လုပ်ပေးပါတယ်နော်။','Windows install overview 🪟\n1. Back up important files first\n2. Download Windows from Microsoft and make a bootable USB\n3. Boot from USB and install\n4. Install drivers, updates and basic software\nWe can do it for you from 25,000 Ks, backup first.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['printer ဝယ်','ပရင်တာ ဝယ်','printer ရွေး','ဘယ် printer','scanner ဝယ်','scanner ရွေး']))
    return reply('printer-buying', pick(lang,'Printer ရွေးရင် ဒါတွေ ကြည့်ပါနော် 🖨️\n• နေ့တိုင်း စာရွက်များများ ထုတ်ရင် Ink Tank (မင်ပုလင်း) အမျိုးအစား ပိုတန်ပါတယ်\n• ဆိုင်ဘောက်ချာဆို 80mm Thermal Printer\n• Wi-Fi ပါရင် ဖုန်းကနေပါ ထုတ်လို့ရပါတယ်\n• Scanner ပါတဲ့ All-in-One ဆိုရင် Scan/Copy ပါ ရပါတယ်\nလက်ရှိဈေးနဲ့ Model ကို ဆိုင်မှာ မေးပေးပါနော်။ Setup လုပ်ပေးခြင်း စတင်ဈေး 15,000 ကျပ်ပါ။','Choosing a printer 🖨️\n• Heavy daily printing: ink-tank models are cheapest to run\n• Shop vouchers: 80mm thermal printer\n• Wi-Fi models print from phones too\n• All-in-one models add scan/copy\nAsk the shop for current models/prices. Setup starts at 15,000 Ks.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['router','ရောက်တာ','wifi အားနည်း','wifi မမိ','လိုင်းအားနည်း']))
    return reply('router-basics', pick(lang,'Wi-Fi အားနည်းရင် Router ကို အိမ်အလယ်နဲ့ မြင့်တဲ့နေရာ ထားပါနော် 📶 နံရံထူရင် အားကျပါတယ်။ အိမ်ကျယ်ရင် Router အားကောင်းတာ (သို့) ထပ်ဆင့် တစ်လုံး လိုနိုင်ပါတယ်။ Setup လုပ်ပေးခြင်း စတင်ဈေး 15,000 ကျပ်ပါနော်။','For weak Wi-Fi, place the router centrally and high 📶 Thick walls weaken it. Large homes may need a stronger router or a second access point. Setup starts at 15,000 Ks.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['ups','မီးပျက်','အင်ဗာတာ','inverter','မီးအားကျ']))
    return reply('ups-basics', pick(lang,'မီးပျက်တတ်တဲ့ နေရာမှာ UPS သုံးရင် Computer ကို ရုတ်တရက် မပိတ်ဘဲ Save လုပ်ချိန် ရပါတယ်နော် 🔋 Desktop ဆိုရင် UPS အထူးလိုပြီး၊ Laptop က Battery ပါလို့ ပိုခံပါတယ်။ ကိုယ့်စက် Watt နဲ့ ကိုက်တာ ရွေးရပါမယ် — ဆိုင်မှာ မေးပေးပါနော်။','A UPS gives you time to save work when power cuts 🔋 Desktops especially need one; laptops have batteries. Choose by your PC wattage — ask the shop.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['ဘယ်ဟာ အကောင်းဆုံး','which is best','အကောင်းဆုံး software','best app'])) {
    var pop2 = apps.filter(function(a){return a.popular;}).slice(0,5);
    var pcards = cardsOf(pop2.length?pop2:apps.slice(0,5), lang);
    return reply('which-best', pick(lang,'ဘာအတွက် သုံးမှာလဲပေါ် မူတည်ပါတယ်နော် ⭐ အသုံးအများဆုံးတွေကို ပြထားပါတယ်။ Video/Photo/PDF စသဖြင့် လိုအပ်ချက်လေး ပြောရင် အတိအကျ ရွေးပေးပါမယ်။','It depends what you need it for ⭐ Here are the most popular. Tell me the job (video/photo/PDF…) and I will pick exactly.'),{cards:pcards,lastResults:pcards,chips:['Video Edit Software','PDF Software','Office Software အခမဲ့']});
  }
  return null;
}

/* ---------------- free image generation ----------------
   Primary: Cloudflare Workers AI FLUX.1 schnell via worker POST /image
   (free 10,000 neurons/day). Fallback: Pollinations classic (free, no key,
   1 image/45s per IP, small logo). Per-visitor cap: CONFIG.imageDailyLimit. */
var IMAGE_WORDS = [
  ['ကွန်ပျူတာဆိုင်', 'modern computer shop interior, shelves with laptops and PCs, blue neon lighting'],
  ['ဂိမ်းကွန်ပျူတာ', 'gaming PC with RGB lighting and curved monitor'],
  ['gaming pc', 'gaming PC with RGB lighting and curved monitor'],
  ['မားသားဘုတ်', 'computer motherboard close-up with glowing circuits'],
  ['motherboard', 'computer motherboard close-up with glowing circuits'],
  ['လက်တော့', 'modern laptop on a desk'], ['laptop', 'modern laptop on a desk'],
  ['ကွန်ပျူတာ', 'desktop computer setup'], ['computer', 'desktop computer setup'],
  ['ဖုန်း', 'smartphone product photo'], ['phone', 'smartphone product photo'],
  ['ကြောင်', 'cute cat'], ['cat', 'cute cat'],
  ['ခွေး', 'happy dog'], ['dog', 'happy dog'],
  ['တောင်', 'green mountains landscape'], ['mountain', 'green mountains landscape'],
  ['ဘုရား', 'golden pagoda in Myanmar at sunset'], ['pagoda', 'golden pagoda in Myanmar at sunset'],
  ['စေတီ', 'golden pagoda in Myanmar at sunset'],
  ['မြန်မာ', 'Myanmar traditional scene'], ['myanmar', 'Myanmar traditional scene'],
  ['ပိုစတာ', 'eye-catching poster design, clean layout, no text'],
  ['poster', 'eye-catching poster design, clean layout, no text'],
  ['လိုဂို', 'modern minimal logo design, blue gradient, no text'],
  ['logo', 'modern minimal logo design, blue gradient, no text'],
  ['ရိုဘော့', 'friendly robot assistant'], ['robot', 'friendly robot assistant'],
  ['ကောင်မလေး', 'portrait of a smiling young woman, modest clothing'],
  ['ကောင်လေး', 'portrait of a smiling young man'],
  ['မိန်းကလေး', 'portrait of a smiling young woman, modest clothing'],
  ['ယောက်ျားလေး', 'portrait of a smiling young man'],
  ['girl', 'portrait of a smiling young woman, modest clothing'],
  ['boy', 'portrait of a smiling young man'],
  ['အစားအစာ', 'delicious food photography'], ['food', 'delicious food photography'],
  ['ကား', 'modern car on a road'], ['car', 'modern car on a road'],
  ['ဆိုင်ကယ်', 'motorcycle on a road'], ['motorcycle', 'motorcycle on a road'],
  ['ပန်း', 'colorful flowers'], ['flower', 'colorful flowers'],
  ['သစ်ပင်', 'big green tree in a park'], ['tree', 'big green tree in a park'],
  ['ပင်လယ်', 'beautiful sea beach at sunset'], ['beach', 'beautiful sea beach at sunset'],
  ['နေဝင်ချိန်', 'sunset sky'], ['sunset', 'sunset sky'],
  ['လမင်း', 'full moon in night sky'], ['moon', 'full moon in night sky'],
  ['ကြယ်', 'starry night sky'], ['star', 'starry night sky'],
  ['အိမ်', 'beautiful modern house'], ['house', 'beautiful modern house'],
  ['မြို့', 'city skyline at dusk'], ['city', 'city skyline at dusk'],
  ['ရွာ', 'peaceful Myanmar village'], ['village', 'peaceful Myanmar village'],
  ['လယ်ကွင်း', 'green rice fields in Myanmar'], ['rice field', 'green rice fields in Myanmar'],
  ['မြစ်', 'wide river landscape'], ['river', 'wide river landscape'],
  ['တံတား', 'long bridge over a river'], ['bridge', 'long bridge over a river'],
  ['ငှက်', 'colorful bird on a branch'], ['bird', 'colorful bird on a branch'],
  ['ဆင်', 'elephant in nature'], ['elephant', 'elephant in nature'],
  ['ကျား', 'tiger in jungle'], ['tiger', 'tiger in jungle'],
  ['မြင်း', 'horse running in a field'], ['horse', 'horse running in a field'],
  ['ကော်ဖီ', 'cup of coffee on a wooden table'], ['coffee', 'cup of coffee on a wooden table'],
  ['လက်ဖက်ရည်', 'cup of Myanmar tea'], ['tea', 'cup of tea'],
  ['စာအုပ်', 'stack of books'], ['book', 'stack of books'],
  ['ဂစ်တာ', 'acoustic guitar'], ['guitar', 'acoustic guitar'],
  ['ပီယာနို', 'grand piano'], ['piano', 'grand piano'],
  ['ဘောလုံး', 'football in a stadium'], ['football', 'football in a stadium'],
  ['ဂိမ်း', 'video game artwork'], ['game', 'video game artwork'],
  ['အလုပ်ခန်း', 'modern office workspace'], ['office', 'modern office workspace'],
  ['ကျောင်း', 'school building with students'], ['school', 'school building'],
  ['ဈေး', 'busy Myanmar market'], ['market', 'busy Myanmar market'],
  ['ဆေးရုံ', 'modern hospital building'], ['hospital', 'modern hospital building'],
  ['မိုးရွာ', 'rainy day street scene'], ['rain', 'rainy day street scene'],
  ['နှင်း', 'snowy winter landscape'], ['snow', 'snowy winter landscape'],
  ['နဂါး', 'majestic dragon artwork'], ['dragon', 'majestic dragon artwork'],
  ['အာကာသ', 'outer space with planets'], ['space', 'outer space with planets'],
  ['ကမ္ဘာ', 'planet Earth from space'], ['earth', 'planet Earth from space'],
  ['အပြာရောင်', 'blue color theme'], ['အနီရောင်', 'red color theme'],
  ['အစိမ်းရောင်', 'green color theme'], ['ရွှေရောင်', 'golden color theme'],
  ['လှလှ', 'beautiful'], ['ချစ်စရာ', 'cute'], ['ကြီးကြီး', 'large and grand'],
  ['kyaung', 'cute cat'], ['khway', 'happy dog'], ['taung', 'green mountains landscape'],
  ['phaya', 'golden pagoda in Myanmar at sunset'], ['ဆိုင်', 'modern shop interior'],
  ['pan', 'colorful flowers'], ['ain', 'beautiful modern house'], ['kar', 'modern car on a road']
];
var IMAGE_BLOCKED = ['porn', 'pornographic', 'nude', 'naked', 'sex', 'sexual', 'erotic',
  'child porn', 'underage', 'minor sex', 'lolita', 'hentai', 'xxx', 'nsfw',
  'အဝတ်မပါ', 'အဝတ်ဗလာ', 'လိင်ဆက်ဆံ', 'ညစ်ညမ်း', 'pon asit', 'a wut ma par'];
function imageBlocked(text) {
  var q = ' ' + norm(text) + ' ';
  for (var i = 0; i < IMAGE_BLOCKED.length; i++) {
    var w = IMAGE_BLOCKED[i];
    if (/^[a-z ]+$/.test(w)) { if (q.indexOf(' ' + w + ' ') !== -1 || q.indexOf(' ' + w) !== -1) return true; }
    else if (q.indexOf(w) !== -1) return true;
  }
  return false;
}
function translateImagePrompt(subject) {
  var s = ' ' + norm(subject) + ' ', out = [];
  var sorted = IMAGE_WORDS.slice().sort(function (a, b) { return b[0].length - a[0].length; });
  sorted.forEach(function (pair) {
    if (s.indexOf(pair[0]) !== -1) { out.push(pair[1]); s = s.split(pair[0]).join(' '); }
  });
  var rest = s.replace(/[က-႟]+/g, ' ')
    .replace(/\b(please|image|picture|photo|draw|generate|create|make|pon|htoke|swal|lote|pay|par|tal|chin|a|an|the|of|for|me)\b/g, ' ')
    .replace(/\s+/g, ' ').trim();
  if (rest && out.join(' ').indexOf(rest) === -1) out.push(rest);
  var prompt = out.join(', ').trim();
  if (!prompt) prompt = 'beautiful digital artwork';
  return prompt + ', detailed, high quality, vibrant colors';
}
function parseImageRequest(input, ctx) {
  var raw = String(input || '').trim();
  var q = expandRoman(norm(raw));
  if (/^(နောက်တစ်ပုံ|နောက်ပုံ|another one|another image|regenerate|pon naut ta pon)[\s?？!.]*$/.test(q)) {
    if (ctx && (ctx.lastImageSubject || ctx.lastImagePrompt))
      return { subject: ctx.lastImageSubject || '', prompt: ctx.lastImagePrompt || translateImagePrompt(ctx.lastImageSubject || ''), regenerate: true };
    return { subject: '', prompt: '', needSubject: true };
  }
  var trigger = null, m;
  if (has(q, ['ပုံထုတ်', 'ပုံဆွဲ', 'ပုံဖန်တီး', 'ပုံလုပ်', 'ဓာတ်ပုံထုတ်', 'ဓာတ်ပုံဆွဲ', 'image ထုတ်', 'poster ထုတ်', 'poster လုပ်', 'ပိုစတာ ထုတ်', 'ပိုစတာ လုပ်', 'pon htoke', 'pon swal', 'pon lote']) ||
      /(ပုံ|ဓာတ်ပုံ|ပိုစတာ|poster)\s*[^?？]*?(ထုတ်|ဆွဲ|ဖန်တီး|လုပ်ပေး)/.test(q))
    trigger = 'my';
  else if (/\b(generate|create|make|draw|paint)\b[^.?!]*\b(image|picture|photo|poster|logo|artwork|drawing)\b/.test(q) ||
           /\b(image|picture)\s+(generate|generation|create)\b/.test(q) ||
           /^\s*(draw|paint)\s+(a|an|the|me)\b/.test(q))
    trigger = 'en';
  if (!trigger) return null;
  var subject = q
    .replace(/ပုံထုတ်ပေးပါ|ပုံထုတ်ပေး|ပုံထုတ်ပါ|ပုံထုတ်|ပုံဆွဲပေးပါ|ပုံဆွဲပေး|ပုံဆွဲ|ပုံဖန်တီးပေးပါ|ပုံဖန်တီးပေး|ပုံဖန်တီး|ပုံလုပ်ပေးပါ|ပုံလုပ်ပေး|ပုံလုပ်|ဓာတ်ပုံထုတ်ပေး|ဓာတ်ပုံထုတ်|ဓာတ်ပုံဆွဲ/g, ' ')
    .replace(/poster ထုတ်ပေးပါ|poster ထုတ်ပေး|poster ထုတ်|poster လုပ်ပေးပါ|poster လုပ်ပေး|poster လုပ်|ပိုစတာ ထုတ်ပေးပါ|ပိုစတာ ထုတ်|ပိုစတာ လုပ်ပေးပါ|ပိုစတာ လုပ်/g, ' poster ')
    .replace(/\b(please|generate|create|make|draw|paint|image|picture|photo|artwork|drawing|pon|htoke|swal|lote|pay|par|tal|chin|ပေးပါ|ပေး|ပါ|နော်|တစ်ပုံ|တပုံ|လိုချင်တယ်|လိုချင်)\b/g, ' ')
    .replace(/ထုတ်ပေးပါ|ထုတ်ပေး|ဆွဲပေးပါ|ဆွဲပေး|ဖန်တီးပေးပါ|ဖန်တီးပေး|လုပ်ပေးပါ|လုပ်ပေး/g, ' ')
    .replace(/(^|\s)ပုံ(\s|$)/g, ' ')
    .replace(/[?？!.၊,]+/g, ' ')
    .replace(/\s+/g, ' ').trim();
  // "ကြောင်ပုံ" style: subject glued to ပုံ
  subject = subject.replace(/(\S)ပုံ$/, '$1').replace(/^ပုံ\s*/, '').trim();
  if (imageBlocked(raw) || imageBlocked(subject)) return { subject: subject, prompt: '', blocked: true };
  if (!subject || subject.length < 2) return { subject: '', prompt: '', needSubject: true };
  return { subject: subject, prompt: translateImagePrompt(subject) };
}
function pollinationsUrl(prompt, seed) {
  return 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt) +
    '?width=768&height=768&seed=' + (seed || 42);
}
function imageDayKey(now) {
  var d = myanmarNow({ now: now || Date.now() });
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
function checkImageLimit(record, now) {
  var today = imageDayKey(now);
  var rec = (record && record.date === today) ? { date: today, count: record.count || 0 }
                                             : { date: today, count: 0 };
  var limit = CONFIG.imageDailyLimit || 10;
  return { allowed: rec.count < limit, remaining: Math.max(0, limit - rec.count),
           limit: limit, record: rec };
}
function imageReplyText(lang, subject) {
  return pick(lang,
    'ပုံထုတ်ပေးလိုက်ပါပြီနော် 🎨' + (subject ? ' (' + subject + ')' : '') + '\nDownload နှိပ်ပြီး သိမ်းလို့ရပါတယ်။ မကြိုက်ရင် "နောက်တစ်ပုံ" လို့ ပြောလိုက်ပါနော်။',
    'Here is your image 🎨' + (subject ? ' (' + subject + ')' : '') + '\nTap Download to save it. Say "another one" for a new version.');
}
function imageAnswer(req, lang, seed) {
  if (req.blocked)
    return reply('image-blocked', pick(lang,
      'စိတ်မရှိပါနဲ့နော် 🙏 အဲဒီလို ပုံမျိုးတော့ ထုတ်မပေးနိုင်ပါဘူး။ တခြား ပုံလေး ပြောင်းမေးကြည့်ပါနော် — ဥပမာ "ကြောင်ပုံ ထုတ်ပေး"၊ "gaming PC ပုံ ထုတ်ပေး"။',
      'Sorry 🙏 I cannot generate that kind of image. Try something else — e.g. "draw a cat" or "gaming PC image".'),
      { chips: ['ကြောင်ပုံ ထုတ်ပေး', 'Gaming PC ပုံ ထုတ်ပေး', 'POS ဈေးနှုန်း'] });
  if (req.needSubject)
    return reply('image-ask', pick(lang,
      'ဟုတ်ကဲ့နော် 🎨 ဘာပုံ ထုတ်ပေးရမလဲ? ဥပမာ — "ကြောင်ပုံ ထုတ်ပေး"၊ "ဘုရားပုံ ထုတ်ပေး"၊ "NeoTech ဆိုင်ပိုစတာ ထုတ်ပေး" လို့ ပြောလိုက်ပါနော်။ တစ်နေ့ကို ပုံ ' + (CONFIG.imageDailyLimit || 10) + ' ပုံ အခမဲ့ ထုတ်လို့ရပါတယ်နော်။',
      'Sure 🎨 What image shall I make? E.g. "draw a cat", "pagoda at sunset image", "computer shop poster". You can make ' + (CONFIG.imageDailyLimit || 10) + ' free images a day.'),
      { chips: ['ကြောင်ပုံ ထုတ်ပေး', 'ဘုရားပုံ ထုတ်ပေး', 'Gaming PC ပုံ ထုတ်ပေး'] });
  var sd = seed || Math.floor(Math.random() * 1000000);
  return reply('image', imageReplyText(lang, req.subject), {
    image: { subject: req.subject, prompt: req.prompt, seed: sd,
             src: pollinationsUrl(req.prompt, sd), source: 'pollinations' },
    imageRequest: req,
    chips: ['နောက်တစ်ပုံ', 'ပုံထုတ်ပေးပါ', 'POS ဈေးနှုန်း']
  });
}
/* Async: try worker /image (Cloudflare FLUX) first, Pollinations fallback.
   Enforces the per-visitor daily cap via ctx.imageRecord (UI persists it). */
function generateImage(input, ctx, fetchFn) {
  ctx = ctx || {};
  var lang = isMy(norm(input)) ? 'my' : 'en';
  var req = parseImageRequest(input, ctx);
  if (!req) return Promise.resolve(null);
  if (req.blocked || req.needSubject) return Promise.resolve(imageAnswer(req, lang));
  var quota = checkImageLimit(ctx.imageRecord, ctx.now);
  if (!quota.allowed) {
    var r = reply('image-limit', pick(lang,
      'ဒီနေ့အတွက် အခမဲ့ ပုံ ' + quota.limit + ' ပုံ ပြည့်သွားပါပြီနော် 🙏 မနက်ဖြန် ပြန်ထုတ်လို့ရပါမယ်။ တခြား ဘာကူညီပေးရမလဲနော်?',
      'You have used today\'s ' + quota.limit + ' free images 🙏 Please come back tomorrow. How else can I help?'),
      { chips: CHIPS });
    r.imageRecord = quota.record;
    return Promise.resolve(r);
  }
  var seed = Math.floor(Math.random() * 1000000);
  var base = imageAnswer(req, lang, seed);
  base.imageRecord = { date: quota.record.date, count: quota.record.count + 1 };
  base.lastImageSubject = req.subject; base.lastImagePrompt = req.prompt;
  var endpoint = (ctx.endpoint !== undefined ? ctx.endpoint : CONFIG.endpoint) || '';
  var doFetch = fetchFn || (typeof fetch === 'function' ? fetch : null);
  if (!endpoint || !doFetch) return Promise.resolve(base);
  var timeoutMs = ctx.imageTimeoutMs || CONFIG.imageTimeoutMs || 60000;
  var ctrl = null, timer = null;
  var opts = { method: 'POST', headers: { 'Content-Type': 'application/json' },
               body: JSON.stringify({ prompt: req.prompt, size: 768, seed: seed }) };
  if (typeof AbortController !== 'undefined') { ctrl = new AbortController(); opts.signal = ctrl.signal; }
  var fetchPromise = Promise.resolve().then(function () { return doFetch(endpoint.replace(/\/$/, '') + '/image', opts); })
    .then(function (res) { if (!res || !res.ok) throw new Error('bad response'); return res.json(); })
    .then(function (data) {
      if (data && data.image) {
        base.image = { subject: req.subject, prompt: req.prompt, seed: seed,
                       src: String(data.image), source: 'cloudflare' };
        return base;
      }
      throw new Error('empty image');
    });
  var timeoutPromise = new Promise(function (_, reject) {
    timer = setTimeout(function () { if (ctrl) try { ctrl.abort(); } catch (e) {} reject(new Error('timeout')); }, timeoutMs);
  });
  return Promise.race([fetchPromise, timeoutPromise])
    .then(function (r) { clearTimeout(timer); return r; })
    .catch(function () { clearTimeout(timer); return base; }); // Pollinations fallback
}

/* Hybrid router: local exact facts first, Gemini (via worker) for general
   questions only, local fallback on empty/error/timeout/quota. */
var LOCAL_FIRST = true;
function routeAnswer(input, ctx, fetchFn) {
  ctx = ctx || {};
  var local = answer(input, ctx);
  if (local.intent === 'image' || local.intent === 'image-ask' || local.intent === 'image-blocked')
    return generateImage(input, ctx, fetchFn).then(function (r) { return r || local; });
  var endpoint = (ctx.endpoint !== undefined ? ctx.endpoint : CONFIG.endpoint) || '';
  var doFetch = fetchFn || (typeof fetch === 'function' ? fetch : null);
  if (local.intent !== 'fallback' || !endpoint || !doFetch) return Promise.resolve(local);
  var msgs = (ctx.messages && ctx.messages.length ? ctx.messages : [{ role:'user', content:String(input||'') }]).slice(-8)
    .map(function(m){ return { role: m.role === 'user' ? 'user' : 'assistant', content: String(m.content || m.text || '').slice(0,2000) }; });
  var timeoutMs = ctx.timeoutMs || CONFIG.endpointTimeoutMs || 12000;
  var ctrl = null, timer = null;
  var opts = { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ messages: msgs }) };
  if (typeof AbortController !== 'undefined') { ctrl = new AbortController(); opts.signal = ctrl.signal; }
  var fetchPromise = Promise.resolve().then(function(){ return doFetch(endpoint, opts); })
    .then(function(res){ if (!res || !res.ok) throw new Error('bad response'); return res.json(); })
    .then(function(data){
      if (data && data.reply) return reply('remote', String(data.reply), { chips: CHIPS });
      throw new Error('empty reply');
    });
  var timeoutPromise = new Promise(function(_, reject){
    timer = setTimeout(function(){ if (ctrl) try{ctrl.abort();}catch(e){} reject(new Error('timeout')); }, timeoutMs);
  });
  return Promise.race([fetchPromise, timeoutPromise])
    .then(function(r){ clearTimeout(timer); return r; })
    .catch(function(){ clearTimeout(timer); return local; });
}

function posBuyText(lang) {
  return pick(lang,
    'POS ဝယ်ယူနည်းပါနော် 🛒\n၁။ အရင် ၁၅ ရက် အခမဲ့ စမ်းသုံးကြည့်ပါ\n၂။ ကြိုက်ရင် ဖုန်း ' + CONFIG.phone + ' (သို့) Telegram @kohtike1367 ကနေ မှာယူပါ\n၃။ ငွေချေပြီးရင် Activation Key ကို Telegram ကနေ ပို့ပေးပါမယ်\n၄။ POS ထဲ Key ထည့်ပြီး Activate လုပ်ရုံပါပဲနော်\nဈေးနှုန်း — ၁ လ 25,000 / ၃ လ 60,000 / ၆ လ 110,000 / ၁ နှစ် 200,000 / ၃ နှစ် 450,000 ကျပ် ပါနော်။',
    'How to buy NeoTech POS 🛒\n1. Try it free for 15 days first\n2. Order by phone ' + CONFIG.phone + ' or Telegram @kohtike1367\n3. After payment we send your activation key on Telegram\n4. Enter the key in the POS to activate\nPrices — 1mo 25,000 / 3mo 60,000 / 6mo 110,000 / 1yr 200,000 / 3yr 450,000 Ks.');
}

function troubleReply(lang, my, en, apps, search) {
  var extra = { buttons: contactButtons().concat([btnRoute('Service အသေးစိတ်', '#/services')]), chips: CHIPS };
  if (search) {
    var found = searchApps(apps, search, 3);
    if (found.length) { extra.cards = cardsOf(found, lang); extra.lastResults = extra.cards; }
  }
  return reply('troubleshoot', pick(lang, my, en), extra);
}
function troubleshoot(q, lang, apps) {
  if (has(q, ['shortcut virus', 'shortcut ဖြစ်', 'usb virus', 'ဖိုင်တွေ shortcut', 'virus', 'ဗိုင်းရပ်စ်', 'malware']))
    return troubleReply(lang,
      'Virus / Shortcut Virus ဖြစ်နိုင်ပါတယ်နော် 🦠\n၁။ USB ကို တခြား Computer တွေမှာ မထိုးပါနဲ့\n၂။ Shortcut တွေကို မနှိပ်ပါနဲ့၊ Data အစစ်က ဖျောက်ထားတာ ဖြစ်တတ်ပါတယ်\n၃။ NeoTech Error Fixer နဲ့ အခမဲ့ စစ်ဆေးရှင်းလင်းနိုင်ပါတယ် (အောက်မှာ ကြည့်ပါ)\n၄။ မရရင် ဆိုင်ယူလာပါ — Virus ရှင်းခြင်း စတင်ဈေး 20,000 ကျပ်ပါနော်',
      'This sounds like a virus / shortcut virus 🦠\n1. Do not plug the USB into other computers\n2. Do not click the shortcuts — your real data is usually just hidden\n3. Try the free NeoTech Error Fixer below\n4. If it persists, bring it to us — virus clean-up starts at 20,000 Ks',
      apps, 'neotech error fixer shortcut virus');
  if (has(q, ['နှေးနေ', 'နှေးတယ်', 'နှေး', 'slow', 'လေးနေ', 'hang', 'ဟမ်း', 'စောင့်နေရ']))
    return troubleReply(lang,
      'PC နှေးရင် ဒီအဆင့်လေးတွေ စစ်ကြည့်ပါနော် 🐢\n၁။ Restart တစ်ခါ လုပ်ကြည့်ပါ\n၂။ Task Manager (Ctrl+Shift+Esc) မှာ CPU/Memory အများဆုံးသုံးနေတဲ့ Program ကို ပိတ်ပါ\n၃။ C: Drive နေရာလွတ် 15% အထက် ရှိပါစေ\n၄။ Startup Program တွေ လျှော့ပါ\n၅။ HDD သုံးနေရင် SSD လဲလိုက်ရင် အများကြီး မြန်လာပါမယ် (တပ်ဆင်ခ စတင်ဈေး 10,000 ကျပ်)\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'If your PC is slow, try these steps 🐢\n1. Restart once\n2. In Task Manager (Ctrl+Shift+Esc), close the heaviest program\n3. Keep at least 15% free space on C:\n4. Reduce startup programs\n5. Upgrading HDD to SSD makes a huge difference (fitting from 10,000 Ks)\nStill slow? Bring it in and we will check it.',
      apps, null);
  if (has(q, ['မပွင့်တော့', 'မပွင့်ဘူး', 'power မလာ', 'no power', "won't turn on", 'wont turn on', 'not turning on', 'ဖွင့်မရ', 'ပါဝါ မလာ']))
    return troubleReply(lang,
      'Computer မပွင့်ရင် ဒီလိုစစ်ပါနော် 🔌\n၁။ မီးကြိုး / Adapter သေချာတပ်ထားလား၊ မီးလာလား စစ်ပါ\n၂။ Laptop ဆိုရင် Charger တပ်ပြီး ၁၅ မိနစ်စောင့်ပြီးမှ ဖွင့်ကြည့်ပါ\n၃။ Power ခလုတ်ကို ၁၅ စက္ကန့် ဖိထားပြီး ပြန်ဖွင့်ကြည့်ပါ\n၄။ Fan သံ / မီးလုံး လုံးဝမလာရင် Motherboard/Power ပြဿနာ ဖြစ်နိုင်ပါတယ်\nဆိုင်မှာ စစ်ဆေးပြင်ပေးပါတယ် — Motherboard/Power ပြင် စတင်ဈေး 40,000 ကျပ်ပါနော်။',
      'If the computer will not turn on 🔌\n1. Check the power cable/adapter and the outlet\n2. For laptops, charge 15 minutes then try again\n3. Hold the power button 15 seconds, then turn on\n4. No fan/light at all may mean a motherboard/power fault\nWe can diagnose it — motherboard/power repair starts at 40,000 Ks.',
      apps, null);
  if (has(q, ['blue screen', 'အပြာရောင် screen', 'bsod', 'screen အပြာ']))
    return troubleReply(lang,
      'Blue Screen (BSOD) ဖြစ်ရင် 🟦\n၁။ Error Code ကို ဓာတ်ပုံရိုက်ထားပါ (ဥပမာ MEMORY_MANAGEMENT)\n၂။ မကြာသေးခင် တပ်ထားတဲ့ Driver/Software ကို ပြန်ဖြုတ်ကြည့်ပါ\n၃။ Windows Update လုပ်ပါ\n၄။ RAM / SSD ချို့ယွင်းရင်လည်း ဖြစ်တတ်ပါတယ်\nဆိုင်ယူလာရင် စစ်ဆေးပေးပါတယ်နော် — PC နှေးခြင်း/Virus ရှင်းခြင်း စတင်ဈေး 20,000 ကျပ်ပါ။',
      'For a blue screen (BSOD) 🟦\n1. Photograph the error code (e.g. MEMORY_MANAGEMENT)\n2. Remove recently installed drivers/software\n3. Run Windows Update\n4. Faulty RAM/SSD can also cause it\nBring it in for diagnosis — clean-up/diagnosis starts at 20,000 Ks.',
      apps, null);
  if (has(q, ['wifi', 'wi-fi', 'internet မရ', 'အင်တာနက် မရ', 'net မရ', 'လိုင်းမရ', 'no internet']))
    return troubleReply(lang,
      'Wi-Fi / Internet မရရင် 📶\n၁။ Router ကို ပိတ်ပြီး ၃၀ စက္ကန့်နေမှ ပြန်ဖွင့်ပါ\n၂။ ဖုန်းနဲ့ အဲဒီ Wi-Fi ရလား စစ်ပါ — ဖုန်းလည်းမရရင် လိုင်းဘက်ကပါ\n၃။ Computer မှာ Wi-Fi ကို Forget လုပ်ပြီး Password ပြန်ထည့်ချိတ်ပါ\n၄။ Airplane Mode ပိတ်ထားလား စစ်ပါ\nမရရင် ဆိုင်မှာ Wi-Fi/Network Setup လုပ်ပေးပါတယ် — စတင်ဈေး 15,000 ကျပ်ပါနော်။',
      'No Wi-Fi / internet 📶\n1. Restart the router (off 30 seconds)\n2. Test the same Wi-Fi on your phone — if the phone also fails, it is the line\n3. Forget the network on the PC and reconnect with the password\n4. Make sure Airplane Mode is off\nWe offer Wi-Fi/network setup from 15,000 Ks.',
      apps, null);
  if (has(q, ['printer', 'ပရင်တာ', 'မထုတ်နိုင်', 'print မရ', 'စာမထွက်']))
    return troubleReply(lang,
      'Printer မထုတ်ရင် 🖨️\n၁။ Printer ဖွင့်ထားလား၊ စာရွက်/မင် ရှိလား စစ်ပါ\n၂။ USB ကြိုး (သို့) Wi-Fi ချိတ်ဆက်မှု စစ်ပါ\n၃။ Print Queue ထဲက အလုပ်ဟောင်းတွေ ရှင်းပြီး ပြန်ထုတ်ကြည့်ပါ\n၄။ Default Printer မှန်လား စစ်ပါ\nမရရင် Printer Setup လုပ်ပေးပါတယ် — စတင်ဈေး 15,000 ကျပ်ပါနော်။',
      'Printer not printing 🖨️\n1. Check power, paper and ink\n2. Check the USB cable or Wi-Fi connection\n3. Clear old jobs in the print queue and retry\n4. Check the default printer is correct\nWe offer printer setup from 15,000 Ks.',
      apps, null);
  if (has(q, ['ပူနေ', 'အရမ်းပူ', 'overheat', 'ပူပြီး ပိတ်', 'fan သံကျယ်']))
    return troubleReply(lang,
      'Computer အရမ်းပူရင် 🌡️\n၁။ လေဝင်လေထွက် ပိတ်နေတဲ့နေရာမှာ မသုံးပါနဲ့၊ စာအုပ်ပုံပေါ် မတင်ပါနဲ့\n၂။ Fan ပေါက်က ဖုန်တွေ သန့်ရှင်းပါ\n၃။ အတွင်းပိုင်း သန့်ရှင်းရေးနဲ့ Thermal Paste လဲရင် အများကြီး သက်သာပါတယ် — စတင်ဈေး 25,000 ကျပ်ပါနော်\nပူပြီး အလိုအလျောက် ပိတ်နေရင် ဆိုင်ယူလာပါနော်။',
      'If the computer overheats 🌡️\n1. Do not block the vents or use it on soft surfaces\n2. Clean dust from the fan vents\n3. Internal cleaning + new thermal paste helps a lot — from 25,000 Ks\nIf it shuts down from heat, please bring it in.',
      apps, null);
  if (has(q, ['password မေ့', 'စကားဝှက် မေ့', 'forgot password', 'password မမှတ်မိ', 'login မရ', 'pin မေ့']))
    return troubleReply(lang,
      'Password မေ့သွားရင် 🔐\n၁။ Microsoft Account နဲ့ ဝင်ထားရင် account.microsoft.com ကနေ Password ပြန်ချိန်းနိုင်ပါတယ်\n၂။ PIN မေ့ရင် "I forgot my PIN" ကနေ ပြန်သတ်မှတ်နိုင်ပါတယ်\n၃။ အရေးကြီးဖိုင်တွေ ရှိရင် ကိုယ်တိုင် အတင်းမလုပ်ပါနဲ့နော် — Data ပျောက်နိုင်ပါတယ်\nဆိုင်ယူလာရင် တရားဝင်နည်းလမ်းနဲ့ ကူညီစစ်ဆေးပေးပါတယ်နော်။',
      'Forgot your password 🔐\n1. With a Microsoft account, reset it at account.microsoft.com\n2. For a forgotten PIN, use "I forgot my PIN"\n3. If important files are on it, do not force it — data could be lost\nBring it in and we will help through legitimate methods.',
      apps, null);
  if (has(q, ['data ပျောက်', 'ဖိုင်ပျောက်', 'file ပျောက်', 'ဖျက်မိ', 'deleted', 'data recovery', 'ပြန်ရချင်', 'format ချမိ']))
    return troubleReply(lang,
      'Data ပျောက်သွားရင် အရေးကြီးတာက ⚠️\n၁။ အဲဒီ Drive/USB ကို ဆက်မသုံးပါနဲ့ — ရေးမိလေ ပြန်ရဖို့ ခက်လေပါ\n၂။ Recycle Bin ထဲ အရင်ကြည့်ပါ\n၃။ Format ချမိရင်လည်း ဘာမှ အသစ်မရေးဘဲ ဆိုင်ယူလာပါနော်\nData Backup/ပြန်လည်ရယူရန် အကူအညီ စတင်ဈေး 15,000 ကျပ်ပါ။ ပြန်ရနိုင်မရနိုင်က အခြေအနေပေါ် မူတည်လို့ ပွင့်လင်းစွာ စစ်ဆေးပြောပြပါတယ်နော်။',
      'If data is lost, most important ⚠️\n1. Stop using that drive/USB — writing more makes recovery harder\n2. Check the Recycle Bin first\n3. Even after a format, bring it in without writing anything new\nBackup/recovery help starts at 15,000 Ks; we will honestly assess the chances.',
      apps, null);
  if (has(q, ['black screen', 'screen မဲ', 'မျက်နှာပြင် မဲ', 'display မလာ']))
    return troubleReply(lang,
      'Screen မဲနေရင် ⬛\n၁။ Brightness တင်ကြည့်ပါ၊ Caps Lock မီးလာလား စစ်ပါ\n၂။ HDMI/Display ကြိုး သေချာတပ်ထားလား စစ်ပါ\n၃။ Power ခလုတ် ၁၅ စက္ကန့် ဖိပြီး ပြန်ဖွင့်ကြည့်ပါ\nမရရင် Screen/Graphics ပြဿနာ ဖြစ်နိုင်လို့ ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'Black screen ⬛\n1. Raise brightness; check if the Caps Lock light responds\n2. Check the HDMI/display cable\n3. Hold power 15 seconds and restart\nIf it persists, it may be a screen/graphics fault — bring it in for diagnosis.',
      apps, null);
  return null;
}

var NeoTechAI = { CONFIG: CONFIG, answer: answer, routeAnswer: routeAnswer, searchApps: searchApps, closestApps: closestApps, expandRoman: expandRoman, CHIPS: CHIPS,
  parseImageRequest: parseImageRequest, translateImagePrompt: translateImagePrompt,
  pollinationsUrl: pollinationsUrl, checkImageLimit: checkImageLimit,
  generateImage: generateImage, imageBlocked: imageBlocked, IMAGE_WORDS: IMAGE_WORDS };
if (typeof module !== 'undefined' && module.exports) module.exports = NeoTechAI;
if (typeof window !== 'undefined') window.NeoTechAI = NeoTechAI;

/* ---------------- browser UI ---------------- */
if (typeof document === 'undefined' || typeof window === 'undefined') return;

var CSS = [
'.ntai-fab{position:fixed;right:18px;bottom:24px;z-index:980;display:flex;align-items:center;gap:9px;border:1px solid rgba(125,211,252,.55);cursor:pointer;color:#fff;font:800 15px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;padding:10px 16px 10px 10px;border-radius:999px;background:linear-gradient(145deg,#1d6fe0,#0b2f66 70%);box-shadow:0 16px 38px rgba(0,16,48,.55),inset 0 1px 0 rgba(255,255,255,.4)}',
'.ntai-fab:hover{filter:brightness(1.12)}',
'.ntai-logo{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:50%;font-size:19px;font-weight:900;font-style:italic;color:#fff;background:radial-gradient(circle at 32% 28%,#7dd3fc,#1d6fe0 55%,#082a5c);box-shadow:inset 0 1px 2px rgba(255,255,255,.7),0 4px 12px rgba(0,20,60,.5)}',
'.ntai-panel{position:fixed;right:18px;bottom:92px;z-index:981;width:min(392px,calc(100vw - 20px));height:min(600px,calc(100dvh - 116px));display:none;flex-direction:column;overflow:hidden;border-radius:22px;border:1px solid rgba(125,211,252,.4);background:linear-gradient(170deg,#0a2a57,#061a38 60%);color:#eaf4ff;font:400 15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 30px 70px rgba(0,8,32,.65)}',
'.ntai-panel.open{display:flex}',
'.ntai-head{display:flex;align-items:center;gap:10px;padding:13px 14px;background:linear-gradient(120deg,#17457f,#0c2c5c);border-bottom:1px solid rgba(125,211,252,.3)}',
'.ntai-title{flex:1;min-width:0}.ntai-title b{font-size:16px;display:block}.ntai-title span{font-size:12px;color:#a9cdf5}',
'.ntai-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#34d399;margin-right:5px;box-shadow:0 0 8px #34d399}',
'.ntai-iconbtn{flex:none;width:36px;height:36px;border-radius:50%;border:1px solid rgba(125,211,252,.4);background:rgba(255,255,255,.08);color:#fff;font-size:17px;cursor:pointer;line-height:1}',
'.ntai-history{display:none;flex-direction:column;gap:8px;padding:12px;overflow:auto;flex:1}',
'.ntai-history.open{display:flex}',
'.ntai-hrow{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.07);border:1px solid rgba(125,211,252,.25);border-radius:14px;padding:10px 12px}',
'.ntai-hrow button:first-child{flex:1;text-align:left;background:none;border:0;color:#eaf4ff;font:600 14px system-ui,sans-serif;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.ntai-hrow small{display:block;color:#93b8e4;font-weight:400}',
'.ntai-del{flex:none;background:none;border:0;color:#fda4af;font-size:16px;cursor:pointer}',
'.ntai-msgs{flex:1;overflow:auto;padding:14px 12px;display:flex;flex-direction:column;gap:10px}',
'.ntai-msg{max-width:88%;padding:10px 13px;border-radius:16px;white-space:normal;word-break:break-word}',
'.ntai-msg.user{align-self:flex-end;background:linear-gradient(145deg,#2b8cff,#1450b4);color:#fff;border-bottom-right-radius:5px}',
'.ntai-msg.bot{align-self:flex-start;background:rgba(255,255,255,.09);border:1px solid rgba(125,211,252,.22);border-bottom-left-radius:5px}',
'.ntai-cards{display:flex;flex-direction:column;gap:8px;margin-top:9px}',
'.ntai-card{display:block;text-decoration:none;color:#eaf4ff;background:rgba(6,27,58,.75);border:1px solid rgba(56,189,248,.45);border-radius:13px;padding:9px 12px}',
'.ntai-card b{color:#7dd3fc}.ntai-card span{display:block;font-size:13px;color:#c4dcf7}.ntai-card em{font-style:normal;font-size:12px;color:#93b8e4}',
'.ntai-btns{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}',
'.ntai-btns a{text-decoration:none;color:#fff;font-weight:700;font-size:13px;padding:7px 12px;border-radius:999px;background:linear-gradient(145deg,#1d6fe0,#0b3a7d);border:1px solid rgba(125,211,252,.5)}',
'.ntai-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 12px 10px}',
'.ntai-chips button{cursor:pointer;color:#bae6fd;background:rgba(14,80,160,.35);border:1px solid rgba(56,189,248,.55);border-radius:999px;padding:7px 12px;font:700 13px system-ui,sans-serif}',
'.ntai-imgwrap{margin-top:9px}',
'.ntai-img{width:100%;max-width:320px;border-radius:14px;border:1px solid rgba(56,189,248,.5);display:block;background:rgba(6,27,58,.8);min-height:120px}',
'.ntai-imgnote{font-size:12px;color:#93b8e4;margin-top:5px}',
'.ntai-typing{align-self:flex-start;color:#a9cdf5;font-size:13px;padding:4px 8px}',
'.ntai-form{display:flex;gap:8px;padding:11px;border-top:1px solid rgba(125,211,252,.3);background:rgba(4,18,42,.6)}',
'.ntai-input{flex:1;min-width:0;border:1px solid rgba(125,211,252,.45);border-radius:999px;background:rgba(255,255,255,.09);color:#fff;padding:11px 15px;font:400 15px system-ui,sans-serif;outline:none}',
'.ntai-input::placeholder{color:#93b8e4}',
'.ntai-send{flex:none;width:44px;height:44px;border-radius:50%;border:0;cursor:pointer;color:#fff;font-size:18px;background:linear-gradient(145deg,#2b8cff,#0b3a7d);box-shadow:0 8px 20px rgba(0,30,90,.5)}',
'@media (max-width:640px){.ntai-fab{right:12px;bottom:calc(84px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));padding:8px 13px 8px 8px}.ntai-panel{right:10px;left:10px;width:auto;bottom:calc(150px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));height:min(560px,calc(100dvh - 230px))}.promo-dock{bottom:calc(156px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))!important}}',
'@media (min-width:641px){.promo-card{bottom:96px!important}}'
].join('\n');

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function loadStore() {
  try {
    var s = JSON.parse(window.localStorage.getItem(CONFIG.storageKey) || 'null');
    if (s && Array.isArray(s.sessions)) return s;
  } catch (e) {}
  return { name: '', activeId: null, sessions: [] };
}
function saveStore(store) {
  try { window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(store)); } catch (e) {}
}
function newSession(store) {
  var s = { id: 'c' + Date.now().toString(36) + Math.floor(Math.random() * 1e4),
    title: 'Chat အသစ်', created: Date.now(), updated: Date.now(), messages: [],
    context: { lastIntent: '', lastResults: [] } };
  store.sessions.unshift(s); store.activeId = s.id; saveStore(store);
  return s;
}
function activeSession(store) {
  for (var i = 0; i < store.sessions.length; i++)
    if (store.sessions[i].id === store.activeId) return store.sessions[i];
  return store.sessions[0] || newSession(store);
}

function init() {
  if (document.querySelector('.ntai-fab')) return;
  var style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  var store = loadStore();
  var session = activeSession(store);

  var fab = document.createElement('button');
  fab.className = 'ntai-fab'; fab.type = 'button';
  fab.setAttribute('aria-label', 'NeoTech AI Agent ဖွင့်ရန်');
  fab.innerHTML = '<span class="ntai-logo" aria-hidden="true">N</span><span>NeoTech AI</span>';

  var panel = document.createElement('section');
  panel.className = 'ntai-panel'; panel.setAttribute('aria-label', 'NeoTech AI Agent chat');
  panel.innerHTML =
    '<div class="ntai-head"><span class="ntai-logo" aria-hidden="true">N</span>' +
    '<div class="ntai-title"><b>NeoTech AI Agent</b><span><span class="ntai-dot"></span>Online · မြန်မာ / English</span></div>' +
    '<button type="button" class="ntai-iconbtn" data-act="history" aria-label="Chat history">☰</button>' +
    '<button type="button" class="ntai-iconbtn" data-act="new" aria-label="New chat">+</button>' +
    '<button type="button" class="ntai-iconbtn" data-act="close" aria-label="Close chat">✕</button></div>' +
    '<div class="ntai-history" aria-label="Chat sessions"></div>' +
    '<div class="ntai-msgs" role="log" aria-live="polite"></div>' +
    '<div class="ntai-chips"></div>' +
    '<form class="ntai-form"><input class="ntai-input" type="text" autocomplete="off" ' +
    'placeholder="မေးချင်တာ ရိုက်ပါ… / Ask anything…" aria-label="Message NeoTech AI">' +
    '<button class="ntai-send" type="submit" aria-label="Send message">➤</button></form>';
  document.body.appendChild(fab); document.body.appendChild(panel);

  var msgsEl = panel.querySelector('.ntai-msgs'),
      chipsEl = panel.querySelector('.ntai-chips'),
      histEl = panel.querySelector('.ntai-history'),
      input = panel.querySelector('.ntai-input'),
      form = panel.querySelector('.ntai-form');

  function renderChips(chips) {
    chipsEl.innerHTML = '';
    (chips || []).forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c;
      b.addEventListener('click', function () { send(c); });
      chipsEl.appendChild(b);
    });
  }
  function msgHtml(m) {
    var html = esc(m.text).replace(/\n/g, '<br>');
    if (m.cards && m.cards.length) {
      html += '<div class="ntai-cards">' + m.cards.map(function (c) {
        return '<a class="ntai-card" href="' + esc(c.href) + '"><b>' + esc(c.name) + '</b>' +
          (c.tagline ? '<span>' + esc(c.tagline) + '</span>' : '') +
          (c.size ? '<em>' + esc(c.size) + '</em>' : '') + '</a>';
      }).join('') + '</div>';
    }
    if (m.image && m.image.src) {
      html += '<div class="ntai-imgwrap"><img class="ntai-img" alt="' + esc(m.image.subject || 'NeoTech AI image') +
        '" loading="lazy" src="' + esc(m.image.src) + '">' +
        '<div class="ntai-btns"><a href="' + esc(m.image.src) + '" download="neotech-ai-image.jpg" target="_blank" rel="noopener">⬇️ Download</a></div>' +
        (m.image.source === 'pollinations' ? '<div class="ntai-imgnote">အခမဲ့ ပုံထုတ်စနစ်ဖြင့် ထုတ်ထားပါသည် · ပုံတစ်ပုံပြီး နောက်တစ်ပုံ ၄၅ စက္ကန့်ခန့် စောင့်ရနိုင်ပါသည်</div>' : '') +
        '</div>';
    } else if (m.image && m.image.subject) {
      html += '<div class="ntai-imgnote">🎨 ' + esc(m.image.subject) + ' (ပုံကြီးလို့ History မှာ မသိမ်းထားပါ)</div>';
    }
    if (m.buttons && m.buttons.length) {
      html += '<div class="ntai-btns">' + m.buttons.map(function (b) {
        var ext = /^https?:/.test(b.href) ? ' target="_blank" rel="noopener"' : '';
        return '<a href="' + esc(b.href) + '"' + ext + '>' + esc(b.label) + '</a>';
      }).join('') + '</div>';
    }
    return html;
  }
  function appendMsg(m) {
    var d = document.createElement('div');
    d.className = 'ntai-msg ' + (m.role === 'user' ? 'user' : 'bot');
    d.innerHTML = msgHtml(m);
    var imgEl = d.querySelector ? d.querySelector('.ntai-img') : null;
    if (imgEl) imgEl.addEventListener('error', function () {
      var note = document.createElement('div'); note.className = 'ntai-imgnote';
      note.textContent = 'ပုံတက်မလာသေးပါနော် 🙏 ခဏနေမှ "နောက်တစ်ပုံ" လို့ ပြန်ပြောကြည့်ပါ။';
      imgEl.parentNode.appendChild(note);
    });
    msgsEl.appendChild(d);
    msgsEl.scrollTop = msgsEl.scrollHeight;
    return d;
  }
  function renderSession() {
    msgsEl.innerHTML = ''; histEl.classList.remove('open'); msgsEl.style.display = '';
    if (!session.messages.length) {
      appendMsg({ role: 'bot', text: 'မင်္ဂလာပါ' + (store.name ? ' ' + store.name : '') +
        ' 🙏 ကျွန်မက NeoTech AI Agent ပါနော်။ Software ရှာတာ၊ POS ဈေးနှုန်း၊ Computer ပြဿနာတွေ မေးလို့ရသလို ပုံလည်း ထုတ်ပေးနိုင်ပါတယ်နော် — ဥပမာ \'ကြောင်ပုံ ထုတ်ပေး\'။' });
      renderChips(CHIPS);
    } else {
      session.messages.forEach(appendMsg);
      var last = session.messages[session.messages.length - 1];
      renderChips(last && last.chips && last.chips.length ? last.chips : CHIPS);
    }
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }
  function renderHistory() {
    histEl.innerHTML = '';
    if (!store.sessions.length) histEl.innerHTML = '<p>Chat မရှိသေးပါဘူးနော်</p>';
    store.sessions.forEach(function (s) {
      var row = document.createElement('div'); row.className = 'ntai-hrow';
      var open = document.createElement('button'); open.type = 'button';
      open.innerHTML = esc(s.title || 'Chat') + '<small>' + esc(new Date(s.updated).toLocaleString()) + '</small>';
      open.setAttribute('aria-label', 'Open chat ' + (s.title || ''));
      open.addEventListener('click', function () {
        session = s; store.activeId = s.id; saveStore(store); renderSession(); input.focus();
      });
      var del = document.createElement('button'); del.type = 'button'; del.className = 'ntai-del';
      del.textContent = '🗑'; del.setAttribute('aria-label', 'Delete this chat');
      del.addEventListener('click', function () {
        store.sessions = store.sessions.filter(function (x) { return x.id !== s.id; });
        if (!store.sessions.length) session = newSession(store);
        else if (session.id === s.id) { session = store.sessions[0]; store.activeId = session.id; }
        saveStore(store); renderHistory();
      });
      row.appendChild(open); row.appendChild(del); histEl.appendChild(row);
    });
  }
  function pushMsg(m) {
    var stored = m;
    if (m.image && m.image.src && m.image.src.indexOf('data:') === 0 && m.image.src.length > 300000) {
      stored = {}; for (var k in m) stored[k] = m[k];
      stored.image = { subject: m.image.subject, prompt: m.image.prompt, source: m.image.source, src: '' };
    }
    session.messages.push(stored); session.updated = Date.now();
    if (m.role === 'user' && session.messages.filter(function (x) { return x.role === 'user'; }).length === 1)
      session.title = m.text.slice(0, 42);
    saveStore(store); appendMsg(m);
  }
  function loadImageRecord() {
    try { return JSON.parse(window.localStorage.getItem(CONFIG.imageStorageKey) || 'null'); }
    catch (e) { return null; }
  }
  function localAnswer(text) {
    return answer(text, {
      apps: (typeof APPS !== 'undefined' ? APPS : []),
      categories: (typeof CATEGORIES !== 'undefined' ? CATEGORIES : []),
      name: store.name,
      lastIntent: session.context.lastIntent,
      lastResults: session.context.lastResults
    });
  }
  function applyReply(r) {
    if (r.name) store.name = r.name;
    session.context.lastIntent = r.intent || '';
    if (r.lastResults) session.context.lastResults = r.lastResults;
    else if (r.cards && r.cards.length) session.context.lastResults = r.cards;
    if (r.lastImageSubject) session.context.lastImageSubject = r.lastImageSubject;
    if (r.lastImagePrompt) session.context.lastImagePrompt = r.lastImagePrompt;
    if (r.imageRecord) { try { window.localStorage.setItem(CONFIG.imageStorageKey, JSON.stringify(r.imageRecord)); } catch (e) {} }
    pushMsg({ role: 'bot', text: r.text, cards: r.cards || [], buttons: r.buttons || [], chips: r.chips || [], image: r.image || null });
    renderChips(r.chips && r.chips.length ? r.chips : CHIPS);
    if (r.openHref) {
      window.location.hash = r.openHref;
      if (window.innerWidth <= 640) closePanel();
    }
  }
  function send(text) {
    text = String(text || '').trim(); if (!text) return;
    pushMsg({ role: 'user', text: text });
    input.value = ''; renderChips([]);
    var typing = document.createElement('div');
    typing.className = 'ntai-typing';
    typing.textContent = parseImageRequest(text, session.context)
      ? 'ပုံထုတ်နေပါတယ်… ခဏစောင့်ပါနော် 🎨' : 'NeoTech AI ရိုက်နေပါတယ်…';
    msgsEl.appendChild(typing); msgsEl.scrollTop = msgsEl.scrollHeight;
    function done(r) { typing.remove(); applyReply(r); }
    var history = session.messages.map(function (m) { return { role: m.role, content: m.text }; });
    var started = Date.now();
    routeAnswer(text, {
      apps: (typeof APPS !== 'undefined' ? APPS : []),
      categories: (typeof CATEGORIES !== 'undefined' ? CATEGORIES : []),
      name: store.name, lastIntent: session.context.lastIntent,
      lastResults: session.context.lastResults, messages: history,
      lastImageSubject: session.context.lastImageSubject || '',
      lastImagePrompt: session.context.lastImagePrompt || '',
      imageRecord: loadImageRecord()
    }).then(function (r) {
      var wait = Math.max(0, 450 - (Date.now() - started));
      setTimeout(function () { done(r); }, wait);
    }).catch(function () { done(localAnswer(text)); });
  }
  function openPanel() { panel.classList.add('open'); renderSession(); setTimeout(function () { input.focus(); }, 60); }
  function closePanel() { panel.classList.remove('open'); fab.focus(); }

  fab.addEventListener('click', function () {
    panel.classList.contains('open') ? closePanel() : openPanel();
  });
  panel.querySelector('[data-act="close"]').addEventListener('click', closePanel);
  panel.querySelector('[data-act="new"]').addEventListener('click', function () {
    session = newSession(store); renderSession(); input.focus();
  });
  panel.querySelector('[data-act="history"]').addEventListener('click', function () {
    var show = !histEl.classList.contains('open');
    if (show) { renderHistory(); histEl.classList.add('open'); msgsEl.style.display = 'none'; }
    else { histEl.classList.remove('open'); msgsEl.style.display = ''; }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
  });
  panel.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (a && (a.getAttribute('href') || '').charAt(0) === '#' && window.innerWidth <= 640) closePanel();
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
