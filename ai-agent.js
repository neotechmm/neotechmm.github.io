/* NeoTech Website Customer AI Agent v10 (comprehensive upgrade: contextual follow-ups, clarify, tables/code, stop/edit/export, offline/retry, storage pruning) (local build, 20,000+ cases, full-page black Gemini-app-style chat at #/ai) — deep local brain + free image
   generation (Cloudflare FLUX via worker /image only — no watermarked fallback)
   + optional Gemini
   via Cloudflare Worker (CONFIG.endpoint). Local exact facts/prices/catalog
   always answer first; Gemini only handles general questions; local fallback
   on error/quota. NEVER put an API key in this file. */
(function () {
'use strict';
var NEOTECH_AI_LOGO='assets/neotech-ai-logo.png?v=20261225';
var NEOTECH_DOLL='data:image/webp;base64,UklGRpARAABXRUJQVlA4IIQRAABwTACdASrAAMAAPnk4l0gko6IhKPZqsJAPCUAaAiOyUZYVs/0/F0HXhe+YNz3fMd+znrQel3/Nb6VvPv+JyUjclmD+MSl7ifuE1Ye3XhD8tco/+g/MDjDADfo/9q4sPsd7AXfgeKRQC/Rvo66GvrL2C/51/cd+ANqTUaXcwwlZGQVD+fzxra/wpX0LpiksphGsjiuRi30xtRyax1mYV2ynUMxmu9A22aWCxRVdsxrWirvIR7e8KvvDVfq1I+Pu+sio+YQDpAq05YZa+NnSqN70iuuzW5FnyU1b/x+zPq/0zHm0B/s/YaOYgv69qo3uoiKVtX+iIjaeNtRg+MoLCO/ZHMEk0Bc6C9mXuAtoM4BMLAjNAnL13r2HGLVd738tTGGd+UKJfeR2Z+V3+gTnWIuEg9X8oWRff7yVwUOjuoyQx4GSnQ8fvEsrICiWwe461J8N48r/dHoA6ia/ZdsbojeAd4gB9RKzoqK5iwKmGSrGi9h6Y3Upss5Vzq46cFNN21dLl+BWmN5rmBAeqvVzsQkxlQA7YNlYXN28zFlMhsmmMdGrtRYuv+iq+p3fKShlJCq2hPGQ8bsTVnyfDuv0Fzg8iHWzMAY6ET45ms5+FKI9S7y13V0XHC48kEm+LtJhyXnXCMlNKvteqw22etoytfYRUrvtKx0rZ+HZ5YnL12Lb0+ki5/wO1xvQqxIh0bucm1iJaBDDAPo4drW1RFLvRRdGS32x0yY0wK1F7jedmkKORYQDRFRMM8QnYmtRMMu70UYAk9gMQm0hYOp+sh3H9bvF1veJbtd5bv9/v+YLabUOFKHXXqyquKtzYNGWAAD++1Xj9/9R7+/hVisOEImBAsvZMw/fqPQYw4MXsGS4b7Elc5Gnf3GLWv6mgdkTAwnQRE/beb2438cqyQstdjENzGhncwzRMT/U5Y/NABR6AD5EnFc2h9KX8WYuyUDKUooikInY0aT8sXPIBRYGEMNGtGNMk7UA5OWwq6HTVlWsR6q6tW0CswUyxG3ynySuv46IFe8ko1ZV54PwL7P1IDjxHdFtTx4LJCuA5ExRh+PUQzOB3h/4+DFa2/ji/NVBVXML7IP6zAerIPgxp+q6Yfsua9hfjzUUGZVgxeBH3BQhRJ6wK4dw9PVvwIhU5Oy0Cf/8wlhiWbmh4eypiSnexD+sR2l/0Zv8T3L3CEmW1kGQ8Hadn3i7/97Zhkoy46Wi+CeBtsiL0Dqv30bvgP6tfmyHnBoEp5VPjiBjMvQa4QKWBgHeYeaG/Muibc1dUAqvq/7kuXP2LgfgHninoQD7OEbTLDXCqtOLbQ6A4EmBr8C9/13Ukuxfl/5Ei9TV2I6LKCxqhefT0HVxcpS7wyH2bDivb6SvMQL2Z9oQdb2BjoegFgLpzutpr7h3IKfPcSTjhoHl6PLgZujmw6mZ7BNSGNgGKRvtnesQ1V8ZAd7skXGQN7uOCuQ6r5onjNVZ3yaImSw41wkPAFajzEsJy/p0E1MjbLzQ94Jk1HRhu9btKmUo0dvJIDXv8F8iPA4JLL4b271K6prU5TAGYcBrI4spbeN3u6aKcTyNIhaBa+t1JqN6lm2L3VdPSdWlHwAPwjQ/uKvxB+PFD9Vrk+ZoolcdJrG20x15rJcXzbOxU/RcKTZ+5j9EEI/r2tMLs9XSPfjveCkzKVKT48FKW62wePgKvBb4rR+WyKcUamXNLwLTXZMJU6EUEqUJCMCZa29FqCOjoPImv2fRe2ZbgwU9G0I2IuRBUaCQklPt77uUPC2Z7RzrWkP94Xet8p5Mtsi0bI+1Fkx/kHJnbZ1GkYh7VdfGiSsxfsC8mKNCsROLSs47rRYR6gHlU3u2cch4LLj/5Gm82THc4GDBy91W/lab0v/a7ohHKnQGN7/AiKXoYa5zoJUybDFmTYLdKL4QI4HRyROaGts7CZrhzgfRgkZsUUogFNq00nL/9Jj3ImhMFaR3Ml+Am+2QD79+5v6ecT9kYu2bI60cwgE1cA3k/wV81aIZAXHkG2p+NkZKNvLR/sPaAsCI9a3xZIjtqQ9vdN/gHHLbSGDZegvtQbWp8K3Mlj0iAeISt7H/fzwYFEdkmDLtgXYv6J1icDCDGjiVr2TLGLf5XKwcyJrvOCSvtVdXkI48+VO9G0C72XiQOvKzvDsc61/Qwp+cnMT+XofM2sGQELlmI6nYuxH5mXH4VY95zrE7dBB636uoHUFSsk+4WuaYYhG0x7lDOOcI6xuSJCNJCEq/I5Dv1eY8r7i8H99xjsK5tKOMwMv4NwfwvRfKL4jn2MgZTn4JWyXbZPulLHEXgn1uAgg1x9o3l/4Jgn8426ok/I5m5tnVCL+2r8hJmx77E+3KoLROW6wKXNnjg9a5OUpwoVcETlzRSZ/hRyyhK6iX4DlFQxUfzzBLLe2GrO3pRBm7f0xLGyX+PzQ9vaSZfkqN2oivpFgUurW/3X8aORL+7thekK2svZGkP9MKlOSjc+w9Ns7Xo7O4YlWvUMMUa3ke2aOht8GRGOYjZM0ymT72+CTR7g1F4lW/15kyBO6yTz764rJo+YQtwZseqrv9ULG/D/xB/tH/R1aw02anyH7JENPNKpkScFcP9/9U+K2w5dz1uqwsHbnMR793Z/R3K2O8wKhd+ocFlej2/fowrWyqT/j7JxBmPZWoaorvCpe07yIAdQpvPcfp6+bzkIchZPE5MFTficRJIWpfymg4/nah83n9Pzms9Dwl4kncteoTWo5eaes1BJVzxtm5HXD/12x+XtUVG3DP9bT8MJt+KXwvOFPhutgiFHFYQXQApcTVmBYhZPq28NCwRvzSOLLODgyfQxRZ0+bv9NNKF/qP7rmxhVXyz8HVvC+kYn2y9dpX5ZhvoqlAoTQJS7Pv2kflFOXZTEtVjVVPQakeTrmvAhxAYG4cRAboZ/Rw0pZrMDdV/go3OUaGoIIp0/3FLEaxe9IC4r/78x0ht9UjSgn80pZUf7IC7Yg24vH4GJA+Us9H9tr6/06b2jViy5J1bgcohRfbp8Qdbq6tYG/1NLIrVRF+KrWBrZVO/bhfjCx5+Htn1ey254XcMFj/sjPRX6xx+aIpekuLXjPiPxyUXFLK39xYdYjymc9RR+4BDzTtPI9fyt3F6w4OA1ydqYiMgJ99qcBQS6n1oYRJAnh4Gk7ULEvWL11AhQ6lMIw0UBtBbTdpMji4ZFNMB/EodppgfmxdBJz2dUibQYXU+KKT7tBum8ilYQpvkB1RYeAiw/MR6mGVEGxigmDu9o6SHD2/3da3AB+W6Xk1O7hQvdhzlaGESRa6U4FEspBdC4vuVzSCOKnLf4Mi4JqsPNo5U/JrHV7DjlBXPohK9WWXnLMfD18yfQW+QUBH1149Q7k2S6OYkZgTWbF3dHor8SP+jaX2l8FPxb0461B9fNyzK8B4ZzK41ZzAhsL1vNRSAT2igcL8ytZAJa7w3KhsUEqHuguJIrLws09B0aNBNAE3hCg7llEM/OjuU1MYWrl79CfWP4OLwq7XLXDg4Td5tEmGyFcHbRu17tGzgsZ9dLaB0SVeCn7ED8PVzabTcjqcCUyUjH4JMH3IeMhO7PsQBO28IZjV+Je8iCMT0Kv6/SkVe3azBxK8hKB/qKKwVy6V2u1nF+qeQ9qHD11V+RfSbDZGVUJ0NYn653fahyeGfz7Loj9KXApa8TCHeAMkFiEqm9+85fNLbRuXjLPbC7L86P5Htj3U37UUHiKSGvEtbrm37SqmNd7qk3Si1wjUh/qRIPFvwyjoKkqFZEqZupp6kkG+H7KCZvbUPUMv+tDOGHnSWineOuCJDiil6spwtD+Qo5cIf4sxmiR+bVosRpJyvFf0mS7p6x5Oo0QhAIOjSleK7wVKlwy6+UetWE5At6vuPL4EVIwRAycx9YuA3xvnHow1XyDJNN7+z1CLhpENdP6Ov6JfzqDPp6aBL3Zq7BRDb8QfJOQ7p8UUhrvcjVd5IWC7/L+SnNs0OCRNizCplaz4aCjteM+2Q6UzSbtAbKmBoSe5ncSz49TvdnCT0i5zxAode/KFXQAdZGkgYhTyGmQb1KJKc/JSLNC4Yql3EcSBJxZvB331GxkMye1ON/56TRCkJ4Oog9gBf/SYTYs3PN5yazDXOC7D0x7K9q2cDKcICEYL5+mpnsbaRBhrh8LEMA7IapF/kN4btUVeYROizX5lHhYb/h2m2CzS5NgwSj8Mf0bRe6n4HNxcM7cG4UaEzNG0CWqzL1U86OcQaRpiIo4N7FNcgzLhzgdtuZSmfJrc3L66k6y/w6ynbihaDLjxNnJLh7m6qhImJ7YUnJ6B3+GgZYdNe7M+xsCNTVuSP0nJ501i9oXfsPw7YaV6c4YRQKjmGwgtY/G1RRQMy5dinl8sL08r3pJCRA0PX3rF5OtdVLhXXR177+LwtlpRNldFHd7PUDnZu8lGFfQTyvztg2zMrHdW3MpyvSPcvIg+/GOOdl1H0fSJaycIk9KneQp4jFn0cM0w3qbGN0P15+/YeidPqb4lX2HqAzJPjEUJ8TLeAkqiHrqIfmAeq5O8fXD150TA5+FCVrR23C9Hj27WRGu+VY1FrJrCGKg/IAEHG3BTBQdDn7UBlt8/2GlV/zxX1OPCE7xVHQm4Akwu3sfbyKK1ykT9wkMl0PvwrMiIgiPBjjU9kxBqY3S99CUjoms/fh7p8d6GfjVPE9tI50hw0FViyulA4sp2J6K9KhCoH68gKadgU6DKy2hrYEiPMxQdcV4k7smYCb5WU3V2srb8mT9D9dtsn5BJkMhd3JxMXqtThEyrN49wiHubpH4XxwPDp/YE4FP2o8yl9goW4C5X9TlSv72uNYFSoGUscw6lnG3mNDDm+v341N0WSnXsZcxLL1TjgdqaJYulAHmZhOe1NLWN6zHlGPdeuUn6iQij1hxZWWXqsWv8qK6kY3EARYqp50E/zM81tsJrsRgJAzUULp+Jq2Snm5HjDdpf5nKkzku8181SOt7xYIZQaWO0wf4wCHTai+ZtWmtrubjhGJ4l9/F9MRiMqx3lp/adjpHMve4IZgr4zkyvLonQuWEK8T/ASi0IQfLXCP2CbETG5krp+xXaKsV2f4+OGuYyCIJl4Ow8n2gH7CIm3a4wcEqgHy+rwo48TfGCLb2NbJ170w5S4IyX3ZSoKYfLglEYKvCySkX1u36Ts3iQvuP/KMXUtgo1xjP32jYECyWN8xnz3/yTTRN0gixjoLfdOxneXArLJpvy8yjmxxGS7EynAxaPMVwD7JxW2Hw+7VI7/mVlCLr3xizoOt723BaTww0RKSlYTMXP7TVf8efR9f5DM75IZN1994HeH18Ki38y3pQ/DuT5QugTtoOP2MaIJhNI4qUmpUp0Rj4PZwwn81FoaiCgYrvxtTwMgR88nG22eevyq2BXMNXGMwU1xMEGcPqtSWeGlqk20NelkBO/h3sQmpklcUprYNbmE5+LAFFmoYeXR64/C1c31PD1LebMbrif+XMAoWbMi7Ahb2JHvoiKmNRsFHNdMtoY3i8BjP0ZZod5jrEntKYFEkLfaEjiiQg1IVqYNJ+EwSKqT1hYEMhoJ5JdLLifyiNFp/TIYzg9hQBhvQvuzc/qzdAy62Ad+/jn3FzbCA2Gjie/hEEW1JEstCRPfdn8Q3lm79CGIVdyzrhU/MnCbFORWL/df0is4BAY+50pcmaPq8YveEUYORPbIa4kd0N3pgkEVMl5zpGUTK7fYULk9yabEZ/U10lwjNguclsQapVfIhAReronqB6RoaogLqY08ksUxSUxeUXd2Gh4rxvE3IekgLh1WILU4YFX5XHtfxS95Pg/H4fPmdJZ0Y5i7TJ7SEjpUkWmm/HjjUSYwOiZuAl/sqFSxGKB6Zh7QvSEZtDSx50cbEEBDp2KL7HubRWKoAhbxbNGMa1PwisrWQ2T4noAAGbmAjALVAtDU9BtvKab3gi6AqmXuVszI1edZXqZqaXgIThyu8X85JJsbcvXQEAwbQBWgzB5bJPsIa1KsBm1kAAAAA=='; /* chosen Myanmar doll avatar 2026-12-25 */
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
  youtube: 'https://www.youtube.com/@neotechcomputer',
  facebook: 'https://www.facebook.com/neotechcomputer2026'
};

/* ---------------- pure brain (testable in Node) ---------------- */
var _normCache = (typeof Map !== 'undefined') ? new Map() : null;
function norm(s) {
  var key = String(s == null ? '' : s);
  if (_normCache && _normCache.has(key)) return _normCache.get(key);
  var out = key.toLowerCase()
    .replace(/[၀-၉]/g, function (d) { return '၀၁၂၃၄၅၆၇၈၉'.indexOf(d); })
    .replace(/[\u200b\u200c\u200d\ufeff]/g, '')
    .replace(/စျေး/g, 'ဈေး').replace(/ဒေါင်းလုတ်/g, 'ဒေါင်းလုပ်')
    .replace(/ဆော့ဝဲ/g, 'ဆော့ဖ်ဝဲ').replace(/စော့ဝဲ/g, 'ဆော့ဖ်ဝဲ')
    .replace(/ကွန်ပြူတာ/g, 'ကွန်ပျူတာ').replace(/ဝယ်ခြင်/g, 'ဝယ်ချင်')
    .replace(/လိုခြင်/g, 'လိုချင်').replace(/ပြင်ခြင်/g, 'ပြင်ချင်')
    .replace(/ဘလောက်/g, 'ဘယ်လောက်').replace(/အလကား/g, 'အခမဲ့')
    .replace(/အစမ်းသုံး/g, 'စမ်းသုံး').replace(/ဖုန်းနံပတ်/g, 'ဖုန်းနံပါတ်')
    .replace(/ဒေါင်းလော့|ဒေါင်းလုဒ်|ဒေါင်းလုတ်/g, 'ဒေါင်းလုပ်')
    .replace(/ဆော့ဖ်ဝဲလ်|ဆော့ဖ်ဝဲ|စော့ဖ်ဝဲ/g, 'ဆော့ဖ်ဝဲ')
    .replace(/ကွန်ပျုတာ|ကွန်ပျူတာ|ကွန်ပြူတာ/g, 'ကွန်ပျူတာ')
    .replace(/လက်တော့ပ်|လက်တော့|လပ်တော့/g, 'laptop')
    .replace(/ဈေးနူန်း|စျေးနူန်း|ဈေးနှုန်း/g, 'ဈေးနှုန်း')
    .replace(/ပျဥ်းမနား|ပျဉ်းမနား/g, 'ပျဉ်းမနား')
    .replace(/ဘယ်လောက်ကြလဲ|ဘယ်လောက်ကျလဲ/g, 'ဘယ်လောက်လဲ')
    .replace(/ဖွင့်ချိန်/g, 'ဖွင့်ချိန်').replace(/ပိတ်ချိန်/g, 'ပိတ်ချိန်')
    .replace(/ဝယ်ခြင်|ဝယ်ချင်/g, 'ဝယ်ချင်').replace(/ရောင်းခြင်/g, 'ရောင်းချင်')
    .replace(/သုံးခြင်/g, 'သုံးချင်').replace(/ကြည့်ခြင်/g, 'ကြည့်ချင်')
    .replace(/တပ်ခြင်/g, 'တပ်ချင်').replace(/ဆွဲခြင်/g, 'ဆွဲချင်')
    .replace(/ပြင်ခြင်/g, 'ပြင်ချင်').replace(/လိုခြင်/g, 'လိုချင်')
    .replace(/ဒေါင်းလောက်|ဒေါင်းလုဒ်/g, 'ဒေါင်းလုပ်')
    .replace(/ဆော့ဝဲလ်|ဆော့ဝဲ/g, 'ဆော့ဖ်ဝဲ')
    .replace(/ဝယ်ခြင်|လိုခြင်|ပြင်ခြင်|သုံးခြင်|ဆွဲခြင်|တပ်ခြင်/g, function (m) { return m.replace('ခြင်', 'ချင်'); })
    .replace(/ဘယ်လောက်ကြမလဲ|ဘယ်လောက်ကျမလဲ/g, 'ဘယ်လောက်လဲ')
    .replace(/ဖွင့်ထားလား/g, 'ဖွင့်နေလား')
    .replace(/မရပု|မရဖူး/g, 'မရဘူး').replace(/ပု(?=\s|$)/g, 'ဘူး').replace(/ဖူး(?=\s|$)/g, 'ဘူး').replace(/မလာပု|မလာဖူး/g, 'မလာဘူး')
    .replace(/ဒေါင်းချင်/g, 'ဒေါင်းလုပ် ဆွဲချင်').replace(/ဒေါင်းပေး/g, 'ဒေါင်းလုပ် ဆွဲပေး')
    .replace(/ဝယ်မလို့/g, 'ဝယ်ချင်').replace(/ပြင်မလို့/g, 'ပြင်ချင်').replace(/တပ်မလို့/g, 'တပ်ချင်')
    .replace(/ဘယ်လောက်ရှိလဲ/g, 'ဘယ်လောက်လဲ').replace(/ဘယ်လောက်ပေးရလဲ/g, 'ဘယ်လောက်လဲ')
    .replace(/အားသွင်းမဝင်/g, 'အားမဝင်').replace(/အားမဝင်တော့/g, 'အားမဝင်')
    .replace(/\s+/g, ' ').trim();
  if (_normCache) { if (_normCache.size > 8000) _normCache.clear(); _normCache.set(key, out); }
  return out;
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
  'ဖိုင်ရွှေ့': 'file transfer share', 'ဖိုင်ပို့': 'file share transfer',
  'စခရင်ရှော့': 'screenshot capture screen', 'screenshot': 'screenshot capture screen',
  'စကားဝှက်သိမ်း': 'password manager vault', 'password manager': 'password manager vault',
  'အဝေးထိန်း': 'remote desktop anydesk teamviewer rustdesk', 'remote': 'remote desktop',
  'bootable': 'bootable usb rufus ventoy', 'usb boot': 'bootable usb rufus ventoy',
  'partition': 'partition disk minitool aomei', 'ဒစ်ခ်': 'disk drive health',
  'uninstall': 'uninstaller remove program', 'ဖြုတ်ချ': 'uninstaller remove',
  'ဖိုင်ရှာ': 'file search everything listary', 'clipboard': 'clipboard ditto copy',
  'terminal': 'terminal powershell tabby', 'database': 'database sql dbeaver heidisql',
  'virtual machine': 'virtual machine virtualbox vm', 'vm': 'virtualbox virtual machine',
  'တိုရင့်': 'torrent qbittorrent download', 'torrent': 'torrent qbittorrent',
  'ပုံကြည့်': 'image viewer photo xnview irfanview', 'image viewer': 'image viewer photo',
  'pdf ပြင်': 'pdf editor merge pdf24 stirling', 'pdf ပေါင်း': 'pdf merge combine',
  'video ပြောင်း': 'video converter handbrake convert', 'convert': 'converter handbrake',
  'email': 'email mail thunderbird', 'အီးမေးလ်': 'email mail thunderbird',
  'cloud': 'cloud storage drive dropbox sync', 'sync': 'sync backup syncthing',
  'စာဝှက်': 'encryption veracrypt cryptomator', 'encryption': 'encryption veracrypt',
  'firewall': 'firewall simplewall security', 'network scan': 'network scanner ip angry',
  'အပူချိန်စစ်': 'temperature monitor hwmonitor core temp', 'disk health': 'disk health crystaldiskinfo smart',
  'duplicate': 'duplicate finder czkawka cleaner', 'သန့်ရှင်း software': 'cleaner ccleaner bleachbit',
  'စာသားမှတ်': 'notes notepad text editor', 'notepad': 'notepad text editor',
  'ဘာသာပြန်': 'translate dictionary', 'dictionary': 'dictionary translate',
  'ဂိမ်းဆော့': 'game gaming steam', 'steam': 'steam game launcher',
  'အသံနားထောင်': 'music player audio foobar spotify', 'music player': 'music player audio',
  'live stream': 'live stream obs broadcast', 'stream': 'stream obs record',
  'ကီးဘုတ်': 'keyboard myanmar typing keymagic', 'keyboard': 'keyboard typing myanmar',
  'အသံချဲ့': 'audio volume sound', 'အလင်းချိန်': 'brightness display',
  'screenshot ရိုက်': 'screenshot capture greenshot flameshot sharex',
  'youtube download': 'youtube download yt-dlp video', 'video download': 'video download yt-dlp downloader'
};
var STOP = ['software', 'ဆော့ဖ်ဝဲ', 'app', 'application', 'download', 'ဒေါင်းလုပ်', 'ဆွဲချင်', 'ရှာ', 'လိုချင်', 'ရှိလား', 'ရှိသလား', 'ရလား', 'ပေးပါ', 'please', 'free', 'အခမဲ့', 'for', 'windows', 'pc', 'computer', 'ကွန်ပျူတာ', 'the', 'a', 'an', 'i', 'want', 'need', 'find', 'search', 'get', 'how', 'to', 'ဘယ်လို', 'ဘယ်မှာ', 'ဘာတွေ', 'ဘာလဲ', 'ရမလား', 'လုပ်ချင်', 'သုံးချင်', 'သုံးဖို့', 'အတွက်', 'chin', 'tal', 'par', 'lar', 'pay', 'lo', 'mar', 'ko', 'ka', 'ma', 'shi', 'ya'];

var _appTextCache = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;
function appText(a) {
  if (_appTextCache && a && typeof a === 'object' && _appTextCache.has(a)) return _appTextCache.get(a);
  var t = a.tagline || {}, d = a.desc || {};
  var out = norm([a.name, a.keywords, t.my, t.en, d.my, d.en, a.cat].join(' '));
  if (_appTextCache && a && typeof a === 'object') _appTextCache.set(a, out);
  return out;
}
var _synEntries = null, _aliasEntries = null;
var _appMetaCache = (typeof WeakMap !== 'undefined') ? new WeakMap() : null;
function appMeta(a) {
  if (_appMetaCache && a && typeof a === 'object' && _appMetaCache.has(a)) return _appMetaCache.get(a);
  var name = norm(a.name);
  var meta = { name: name, keywords: norm(a.keywords), text: appText(a),
    words: name.split(/[^a-z0-9]+/).filter(Boolean),
    idSpaced: norm(String(a.id || '').replace(/-/g, ' ')),
    idFlat: String(a.id || '').replace(/-/g, ''),
    toks: name.split(/[^a-z0-9\u1000-\u109f]+/).filter(function (t) { return t.length >= 3; }) };
  if (_appMetaCache && a && typeof a === 'object') _appMetaCache.set(a, meta);
  return meta;
}
function lev(a, b) { /* bounded: callers only care about distance <= 2 */
  if (Math.abs(a.length - b.length) > 2) return 3;
  var prev = [], cur = [], i, j;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) {
    cur[0] = i; var rowMin = i;
    for (j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < rowMin) rowMin = cur[j];
    }
    if (rowMin > 2) return 3;
    var tmp = prev; prev = cur; cur = tmp;
  }
  return prev[b.length];
}
function containsBounded(text, t) {
  var i = text.indexOf(t);
  while (i !== -1) {
    if (i === 0 || !/[a-z0-9]/.test(text[i - 1])) return true;
    i = text.indexOf(t, i + 1);
  }
  return false;
}
function searchApps(apps, query, limit) {
  apps = apps || [];
  var q = norm(query), expanded = q;
  if (!_synEntries) _synEntries = Object.keys(SYNONYMS);
  _synEntries.forEach(function (k) { if (q.indexOf(k) !== -1) expanded += ' ' + SYNONYMS[k]; });
  if (typeof ALIASES !== 'undefined') {
    if (!_aliasEntries) _aliasEntries = Object.keys(ALIASES);
    _aliasEntries.forEach(function (k) { if (q.indexOf(k) !== -1) expanded += ' ' + ALIASES[k]; });
  }
  var tokens = expanded.split(/[\s,\/|]+/).filter(function (t) {
    return t.length >= 2 && STOP.indexOf(t) === -1 &&
      !/^(ရှာ|ပေး|လို|ရှိ|ရ|ပါ|နော်|တယ်|လား|ချင်)+$/.test(t);
  });
  if (!tokens.length) {
    if (q.length < 3) return [];
    return apps.filter(function (a) { return appMeta(a).name.indexOf(q) !== -1; }).slice(0, limit || 5);
  }
  var scored = [];
  apps.forEach(function (a) {
    var meta = appMeta(a), name = meta.name, text = meta.text, score = 0;
    if (name && q.indexOf(name) !== -1) score += 100;
    if (a.id && q.indexOf(String(a.id).toLowerCase()) !== -1) score += 100; /* train300k id search */
    tokens.forEach(function (t) {
      var bounded = t.length > 5 || containsBounded(name, t);
      var boundedKw = t.length > 5 || containsBounded(meta.keywords, t);
      if (name === t) score += 60;
      else if (bounded && name.indexOf(t) !== -1) score += 40;
      else if (boundedKw && meta.keywords.indexOf(t) !== -1) score += 18;
      else if (t.length > 5 && text.indexOf(t) !== -1) score += 8;
      else if (/^[a-z0-9]+$/.test(t) && t.length >= 4) {
        var words = meta.words, best = 99;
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
    var words = appMeta(a).words, best = 99;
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

/* Embedded catalog snapshot (2026-12-24, 288 apps): site APPS/CATEGORIES
   live inside the site IIFE closure, NOT on window, so the agent cannot read
   them live. If the site ever exposes window.APPS, that live data wins. */
var EMBEDDED_APPS = [["psiphon","vpn","Psiphon 3 Portable","vpn internet psiphon proxy tunnel",1,"10.6 MB","Windows အတွက် portable VPN — install လုပ်စရာ မလိုပါ","https://drive.usercontent.google.com/download?id=1bbv10wVt29n6IA53lRkXx8O5SDVGtI2v&export=download&confirm=t","Portable build (from NeoTech)"],["chrome","browser","Google Chrome","browser chrome google web internet",1,"≈13 MB","Google ၏ အမြန်နှုန်းကောင်းပြီး အသုံးများသော web browser","https://dl.google.com/chrome/install/375.126/chrome_installer.exe","Latest from Google"],["firefox","browser","Mozilla Firefox","browser firefox mozilla web internet privacy",0,"≈93 MB","Mozilla ၏ privacy ကို ဦးစားပေးသော web browser","https://download.mozilla.org/?product=firefox-latest-ssl&os=win64&lang=en-US","Latest from Mozilla"],["edge","browser","Microsoft Edge","browser edge microsoft windows web internet",0,"≈2 MB","Windows မှာ ပါပြီးသား Microsoft ၏ browser","https://go.microsoft.com/fwlink/?linkid=2109047&Channel=Stable&language=en","Latest from Microsoft"],["brave","browser","Brave Browser","browser brave adblock ad blocker privacy web internet",0,"≈1.3 MB","ကြော်ငြာနှင့် tracker များ ပိတ်ပေးသော မြန်ဆန်သည့် browser","https://laptop-updates.brave.com/latest/winx64","Latest from Brave"],["opera","browser","Opera","browser opera vpn ad blocker web internet",0,"≈3.4 MB","Ad blocker နှင့် အခမဲ့ VPN ပါပြီးသား browser","https://net.geo.opera.com/opera/stable/windows","Latest from Opera"],["vlc","media","VLC media player","media player video vlc movie mp4 mkv",1,"≈44 MB","Video နှင့် အသံဖိုင် အမျိုးမျိုးကို ဖွင့်နိုင်ပါတယ်","https://download.videolan.org/pub/videolan/vlc/3.0.24/win64/vlc-3.0.24-win64.exe","3.0.24 (64-bit)"],["obs","media","OBS Studio","obs studio recording streaming live screen capture",0,"≈185 MB","အခမဲ့ screen recording နှင့် live streaming","https://cdn-fastly.obsproject.com/downloads/OBS-Studio-33.0.3-Windows-x64-Installer.exe","33.0.3 (64-bit)"],["libreoffice","office","LibreOffice","office libreoffice writer calc impress word excel powerpoint document",0,"≈359 MB","အခမဲ့ office suite — Writer၊ Calc၊ Impress","https://download.documentfoundation.org/libreoffice/stable/26.8.3/win/x86_64/LibreOffice_26.8.3_Win_x86-64.msi","26.8.3 (64-bit)"],["pyidaungsu","utilities","Pyidaungsu Myanmar Font","pyidaungsu myanmar font keyboard unicode burmese မြန်မာ font keyboard ပြည်ထောင်စု ဖောင့်",0,"≈185 KB","မြန်မာနိုင်ငံ အမျိုးသား စံသတ်မှတ် Unicode font နှင့် keyboard လမ်းညွှန်","https://raw.githubusercontent.com/myomintun79/mm-unicode-guide-for-Linux/main/Pyidaungsu-2.5.3_Regular.ttf","2.5.3 Regular"],["padauk","utilities","Padauk Myanmar Font","padauk myanmar font unicode sil burmese shan mon karen မြန်မာ font ပိတောက် ဖောင့်",0,"≈487 KB","SIL International ၏ အခမဲ့ မြန်မာ Unicode font","https://raw.githubusercontent.com/google/fonts/main/ofl/padauk/Padauk-Regular.ttf","Regular (Google Fonts)"],["noto-sans-myanmar","utilities","Noto Sans Myanmar Font","noto sans myanmar font google unicode burmese android မြန်မာ font ဖောင့်",0,"≈766 KB","မြန်မာစာအတွက် Google ၏ Noto font","https://raw.githubusercontent.com/google/fonts/main/ofl/notosansmyanmar/NotoSansMyanmar%5Bwdth%2Cwght%5D.ttf","Variable (Google Fonts)"],["myanmar3","utilities","Myanmar3 Font","myanmar3 mm3 myanmar font unicode nlp burmese မြန်မာ font ဖောင့်",0,"≈100 KB","Myanmar NLP ၏ ဂန္ထဝင် မြန်မာ Unicode font","https://raw.githubusercontent.com/AungMyoKyaw/Myanmar-Unicode-Fonts/master/Myanmar3/mm3_05-Jan-2011.ttf","1.358 (Myanmar NLP)"],["zawgyi-one","utilities","Zawgyi-One Font","zawgyi zawgyi-one font legacy burmese myanmar ဇော်ဂျီ font ဖောင့်",0,"≈333 KB","Zawgyi စာအဟောင်းများအတွက်သာ — legacy font","https://raw.githubusercontent.com/mpdf/mpdf/development/ttfonts/ZawgyiOne.ttf","3.0 (Zawgyi.net)"],["keymagic","utilities","KeyMagic Myanmar Keyboard","keymagic myanmar keyboard burmese typing unicode pyidaungsu mm မြန်မာ keyboard လက်ကွက်",0,"≈7.3 MB","Windows အတွက် အခမဲ့ မြန်မာ keyboard software","https://github.com/thantthet/keymagic-3/releases/download/v1.4.0/KeyMagic3-Setup-1.4.0.exe","KeyMagic 3 · v1.4.0"],["keyman-pyidaungsumm","utilities","Keyman PyidaungsuMM Keyboard","keyman pyidaungsumm keyboard myanmar unicode typing burmese မြန်မာ keyboard လက်ကွက် ပြည်ထောင်စု",0,"18 MB","Keyman ၏ မြန်မာ Unicode keyboard — PyidaungsuMM layout","https://drive.usercontent.google.com/download?id=1QJatsYHayif1UavXMKr7mmeEMmcTNS8i&export=download&confirm=t","2.1"],["myanmar-fonts-pack","utilities","Myanmar Fonts Pack","myanmar fonts pack rar burmese font collection မြန်မာ font ဖောင့် စုစည်း",0,"91 MB","မြန်မာ font များ စုစည်းထားသော RAR pack တစ်ခု","https://drive.usercontent.google.com/download?id=1AXc30X36dNytPWuMiFWrD2o_5F1MSMbd&export=download&confirm=t","Font pack (RAR)"],["fonts-pack","utilities","Fonts Pack","fonts pack rar font collection design printing font ဖောင့် စုစည်း",0,"404 MB","Font စုစည်းမှု အကြီး RAR pack တစ်ခု (404 MB)","https://drive.usercontent.google.com/download?id=17IiEk-W-B-LTY4k23y0JidkF13ru3S77&export=download&confirm=t","Font pack (RAR)"],["myanmar-fonts-collection","utilities","MYANMAR_FONTS_COLLECTION","myanmar fonts collection drive folder burmese font မြန်မာ font ဖောင့်",0,"","Google Drive ပေါ်က မြန်မာ font folder များ — လိုတာရွေးယူပါ","https://drive.google.com/drive/folders/1fj_Zmx2TzrXQAHEPbqVIaSvWSv7IeHGq","Google Drive folder"],["fonts-alha","utilities","Fonts အလှ","fonts alha decorative myanmar font drive folder မြန်မာ font အလှ ဖောင့်",0,"","Google Drive ပေါ်က မြန်မာ font အလှများ","https://drive.google.com/drive/folders/1a6m-qZmbguVJoFP1L4LF6oeoPktv9PIH","Google Drive folder"],["7zip","utilities","7-Zip","7zip 7-zip zip rar archive extract compress tool utility",1,"≈1.6 MB","ZIP၊ RAR နှင့် 7z file များကို ဖွင့်ရန် / ချုံ့ရန်","https://www.7-zip.org/a/7z2606-x64.exe","26.06 (64-bit)"],["telegram","chat","Telegram Desktop","telegram chat message desktop file",1,"≈67 MB","Computer မှ chat လုပ်ရန်နှင့် file ပို့ရန်","https://telegram.org/dl/desktop/win64","Latest from Telegram"],["zoom","chat","Zoom","zoom meeting video call class online",1,"≈113 MB","Online အစည်းအဝေးနှင့် သင်တန်းများအတွက်","https://zoom.us/client/latest/ZoomInstallerFull.exe","Latest from Zoom"],["vscode","developer","Visual Studio Code","vscode visual studio code editor programming developer",0,"≈250 MB","Programmer များအတွက် အခမဲ့ code editor","https://update.code.visualstudio.com/latest/win32-x64-user/stable","Latest from Microsoft"],["git","developer","Git","git github version control git bash developer programming",0,"≈72 MB","Code project များအတွက် version control","https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.2/Git-2.56.1.2-64-bit.exe","2.56.1.2 (64-bit)"],["nodejs","developer","Node.js","node nodejs javascript npm server developer programming js",0,"≈35 MB","Browser ပြင်ပမှာ JavaScript run ရန် (LTS)","https://nodejs.org/dist/v26.15.1/node-v26.15.1-x64.msi","26.15.1 LTS (64-bit)"],["python","developer","Python","python programming language pip idle developer code",0,"≈34 MB","စတင်လေ့လာသူများနှင့် ပညာရှင်များအတွက် လူကြိုက်များသော programming language","https://www.python.org/ftp/python/3.15.3/python-3.15.3-amd64.exe","3.15.3 (64-bit)"],["notepadplusplus","developer","Notepad++","notepad++ notepad plus plus text editor code editor npp developer",0,"≈7 MB","ပေါ့ပါးမြန်ဆန်သော code နှင့် text editor","https://github.com/notepad-plus-plus/notepad-plus-plus/releases/download/v8.9.9.1/npp.8.9.9.1.Installer.x64.exe","8.9.9.1 (64-bit)"],["android-studio","developer","Android Studio","android studio google kotlin java app development ide emulator developer",0,"≈1.5 GB","Android app များအတွက် တရားဝင် IDE","https://dl.google.com/dl/android/studio/install/2026.2.3.7/android-studio-rabbit3-patch1-windows.exe","2026.2.3 Patch 1 (64-bit)"],["rufus","utilities","Rufus","rufus bootable usb windows installation iso format tool",0,"≈2.0 MB","Windows တင်ရန် bootable USB stick လုပ်ရန်","https://github.com/pbatard/rufus/releases/download/v4.16/rufus-4.16.exe","4.16 (Portable)"],["ventoy","utilities","Ventoy","ventoy bootable usb multi iso windows linux tool",0,"≈16.6 MB","ISO file များစွာအတွက် USB stick တစ်ခု","https://github.com/ventoy/Ventoy/releases/download/v1.1.19/ventoy-1.1.19-windows.zip","1.1.19"],["crystaldiskinfo","utilities","CrystalDiskInfo","crystaldiskinfo ssd hdd health smart disk check tool",0,"≈6.2 MB","SSD / HDD ကျန်းမာရေး စစ်ဆေးရန်","https://downloads.sourceforge.net/project/crystaldiskinfo/9.9.5/CrystalDiskInfo9_9_5.exe","9.9.5"],["cpuz","utilities","CPU-Z","cpu-z cpuz cpu ram motherboard specs check tool",0,"≈4.8 MB","CPU၊ RAM နှင့် motherboard အသေးစိတ် ကြည့်ရန်","https://download.cpuid.com/cpu-z/cpu-z_2.20-en.exe","2.20"],["hwmonitor","utilities","HWMonitor","hwmonitor temperature cpu gpu fan voltage monitor tool",0,"≈3.6 MB","CPU / GPU အပူချိန်နှင့် fan speed ကြည့်ရန်","https://download.cpuid.com/hwmonitor/hwmonitor_1.68.exe","1.68"],["revo-uninstaller","utilities","Revo Uninstaller Free","revo uninstaller remove program clean leftover tool",0,"≈11.8 MB","Program များနှင့် ကျန်ရစ်သော file များ ဖယ်ရှားရန်","https://download.revouninstaller.com/download/revosetup.exe","Free version (latest)"],["everything","utilities","Everything","everything search file finder voidtools tool",0,"≈2.0 MB","PC ပေါ်က file ကို ချက်ချင်း ရှာရန်","https://www.voidtools.com/Everything-1.4.1.1032.x64-Setup.exe","1.4.1.1032 (64-bit)"],["sharex","utilities","ShareX","sharex screenshot screen capture record gif tool",0,"≈168 MB","Screenshot၊ screen recording နှင့် annotation","https://github.com/ShareX/ShareX/releases/download/v22.5.0/ShareX-22.5.0-setup-x64.exe","22.5.0 (64-bit)"],["sumatra-pdf","office","Sumatra PDF","sumatra pdf reader ebook epub document office",0,"≈11.1 MB","ပေါ့ပါးမြန်ဆန်သော PDF reader","https://www.sumatrapdfreader.org/dl/rel/3.6.1/SumatraPDF-3.6.1-64-install.exe","3.6.1 (64-bit)"],["qbittorrent","utilities","qBittorrent","qbittorrent torrent magnet download client tool",0,"≈50.6 MB","အခမဲ့ open-source torrent client","https://downloads.sourceforge.net/project/qbittorrent/qbittorrent-win32/qbittorrent-5.3.1/qbittorrent_5.3.1_x64_setup.exe","5.3.1 (64-bit)"],["fdm","utilities","Free Download Manager","free download manager fdm resume download accelerator tool",0,"≈54.1 MB","File များ ပိုမြန်မြန် download လုပ်ရန်နှင့် ပြတ်သွားရင် ဆက်ရန်","https://files2.freedownloadmanager.org/6/latest/fdm_x64_setup.exe","Latest from FDM"],["anydesk","utilities","AnyDesk","anydesk remote desktop support control help tool",0,"≈8.7 MB","Remote support — technician က အဝေးမှ ကူညီရန်","https://download.anydesk.com/AnyDesk.exe","Latest from AnyDesk"],["teamviewer","utilities","TeamViewer","teamviewer remote desktop support meeting control tool",0,"≈82.9 MB","Remote support နှင့် online အစည်းအဝေး","https://download.teamviewer.com/download/TeamViewer_Setup_x64.exe","Latest from TeamViewer"],["audacity","media","Audacity","audacity audio editor record mp3 voice media",0,"≈49.8 MB","အသံ record လုပ်ရန်နှင့် ပြင်ရန် အခမဲ့","https://github.com/audacity/audacity/releases/download/Audacity-4.0.2/audacity-win-4.0.2-x86_64.msi","4.0.2 (64-bit)"],["handbrake","media","HandBrake","handbrake video converter mp4 compress shrink media",0,"≈25.3 MB","Video file များ ပြောင်းရန်နှင့် အရွယ်အစား လျှော့ရန်","https://github.com/HandBrake/HandBrake/releases/download/1.11.2/HandBrake-1.11.2-x86_64-Win_GUI.exe","1.11.2 (64-bit)"],["gimp","graphics","GIMP","gimp photo editor image design graphics poster",0,"≈185.8 MB","အခမဲ့ ဓာတ်ပုံ ပြင်ခြင်းနှင့် design","https://download.gimp.org/pub/gimp/v3.2/windows/gimp-3.2.8-setup.exe","3.2.8"],["paintdotnet","graphics","Paint.NET","paint.net paintdotnet photo editor image graphics design",0,"≈90.5 MB","Layer ပါသော လွယ်ကူသည့် ဓာတ်ပုံ ပြင်ခြင်း","https://github.com/paintdotnet/release/releases/download/v5.2.1/paint.net.5.2.1.install.x64.zip","5.2.1 (64-bit)"],["shotcut","media","Shotcut","shotcut video editor edit youtube tiktok media",0,"≈142.8 MB","YouTube နှင့် social media အတွက် အခမဲ့ video editor","https://github.com/mltframework/shotcut/releases/download/v26.11.15/shotcut-win64-26.11.15.exe","26.11.15 (64-bit)"],["potplayer","media","PotPlayer","potplayer media player video movie subtitle",0,"≈51.3 MB","Subtitle ရွေးချယ်စရာ များသော မြန်ဆန်သည့် media player","https://t1.daumcdn.net/potplayer/PotPlayer/Version/Latest/PotPlayerSetup64.exe","Latest from PotPlayer"],["discord","chat","Discord","discord chat voice video call gaming community server",1,"≈157 MB","Community နှင့် gamer များအတွက် chat၊ အသံနှင့် video call","https://discord.com/api/downloads/distributions/app/installers/latest?channel=stable&platform=win&arch=x64","Latest from Discord"],["spotify","media","Spotify","spotify music song podcast listen audio",1,"≈1 MB","သီချင်းနှင့် podcast — ကြော်ငြာပါသော free version","https://download.scdn.co/SpotifySetup.exe","Latest from Spotify"],["thunderbird","office","Mozilla Thunderbird","thunderbird mozilla email mail gmail outlook client",0,"≈86 MB","Mozilla ၏ free email app — account အားလုံးအတွက်","https://download.mozilla.org/?product=thunderbird-latest&os=win64&lang=en-US","162.0 (64-bit)"],["filezilla","developer","FileZilla","filezilla ftp sftp upload website hosting file transfer",0,"≈13 MB","FTP / SFTP ဖြင့် website သို့ file တင်ရန်","https://download.filezilla-project.org/client/FileZilla_3.72.1_win64_sponsored2-setup.exe","3.72.1 (64-bit)"],["winscp","developer","WinSCP","winscp sftp scp ftp server upload linux hosting",0,"","Server သို့ လုံခြုံစွာ file လွှဲရန် (SFTP / SCP / FTP)","https://downloads.sourceforge.net/project/winscp/WinSCP/6.7.2/WinSCP-6.7.2-Setup.exe","6.7.2"],["putty","developer","PuTTY","putty ssh telnet terminal linux server vps",0,"≈3.7 MB","Linux server သို့ ချိတ်ရန် SSH terminal","https://the.earth.li/~sgtatham/putty/latest/w64/putty-64bit-0.85-installer.msi","0.85 (64-bit)"],["keepass","utilities","KeePass","keepass password manager safe vault security",0,"","Password အားလုံးကို database တစ်ခုတည်းမှာ လုံခြုံစွာ သိမ်းရန်","https://downloads.sourceforge.net/project/keepass/KeePass%202.x/2.62/KeePass-2.62-Setup.exe","2.62"],["inkscape","graphics","Inkscape","inkscape vector logo design illustrator svg drawing",0,"≈113 MB","Free vector ပုံဆွဲ — logo၊ icon နှင့် print design","https://media.inkscape.org/dl/resources/file/inkscape-1.4.4_2026-05-05_dcaf3e7-x64.signed.exe","1.4.4 (64-bit)"],["blender","graphics","Blender","blender 3d modelling animation rendering design",0,"≈366 MB","Free 3D modelling၊ animation နှင့် video editing","https://download.blender.org/release/Blender5.3/blender-5.3.1-windows-x64.msi","5.3.1 (64-bit)"],["foxit-reader","office","Foxit PDF Reader","foxit pdf reader viewer sign annotate document",0,"≈354 MB","မြန်ဆန်သော free PDF reader — ကြည့်၊ မှတ်ချက်ရေး၊ လက်မှတ်ထိုးရန်","https://cdn01.foxitsoftware.com/product/reader/desktop/win/2026.2.2/FoxitPDFReader202622_L10N_Setup_x64.exe","2026.2.2 (64-bit)"],["malwarebytes","utilities","Malwarebytes","malwarebytes malware virus scan remove security antivirus",0,"≈2.8 MB","Malware၊ spyware နှင့် adware ရှာဖွေ ဖယ်ရှားရန်","https://downloads.malwarebytes.com/file/mb-windows","Latest from Malwarebytes"],["ccleaner","utilities","CCleaner","ccleaner clean junk temp cache disk space startup",0,"≈84 MB","Junk file များ ရှင်းပြီး disk နေရာ လွတ်စေရန်","https://download.ccleaner.com/ccsetup.exe","Latest from CCleaner (Free)"],["windirstat","utilities","WinDirStat","windirstat disk space full drive folder size clean",0,"≈2.4 MB","Hard disk မှာ ဘာတွေ နေရာယူနေလဲ ကြည့်ရန်","https://github.com/windirstat/windirstat/releases/download/release/v2.9.3/WinDirStat-x64.msi","2.9.3 (64-bit)"],["k-lite","media","K-Lite Codec Pack","k-lite codec pack video play mpc-hc media player classic",0,"≈39 MB","Video file အားလုံးနီးပါး ဖွင့်ရန် — codec များနှင့် MPC-HC player","https://files3.codecguide.com/K-Lite_Codec_Pack_2030_Standard.exe","20.3.0 Standard"],["dropbox","utilities","Dropbox","dropbox cloud storage sync backup share files",0,"","Cloud storage — file များ device တိုင်းမှာ ရရန်","https://www.dropbox.com/download?plat=win","Latest from Dropbox"],["google-drive","utilities","Google Drive for desktop","google drive desktop cloud sync storage files",0,"≈263 MB","Google Drive file များကို Windows Explorer ထဲမှာ သုံးရန်","https://dl.google.com/drive-file-stream/GoogleDriveSetup.exe","Latest from Google"],["temurin-jdk","developer","Eclipse Temurin JDK","java jdk temurin adoptium eclipse development kit",0,"≈171 MB","Eclipse Adoptium ၏ free Java Development Kit (JDK 21 LTS)","https://api.adoptium.net/v3/installer/latest/21/ga/windows/x64/jdk/hotspot/normal/eclipse","21.0.13 LTS (64-bit)"],["viber","chat","Viber","viber chat call message video call",1,"≈2.8 MB","အခမဲ့ message၊ အသံနှင့် video call များ","https://download.cdn.viber.com/desktop/windows/ViberSetup.exe","Latest from Viber"],["whatsapp","chat","WhatsApp","whatsapp chat call message video call meta",1,"≈0.8 MB","PC မှာ WhatsApp message နှင့် call များ","https://get.microsoft.com/installer/download/9NKSQGP7F2NH?cid=website","Latest from Meta (Microsoft Store installer)"],["signal","chat","Signal","signal chat private encrypted message call",0,"≈144 MB","Privacy ကောင်းသော end-to-end encrypted messaging","https://updates.signal.org/desktop/signal-desktop-win-x64-8.39.3.exe","8.39.3"],["line","chat","LINE","line chat call message sticker",0,"≈0.9 MB","PC မှာ LINE chat၊ call နှင့် sticker များ","https://desktop.line-scdn.net/win/new/LineInst.exe","Latest from LINE"],["slack","chat","Slack","slack chat team work channel message meeting",0,"≈167 MB","အလုပ်အတွက် team chat နှင့် channel များ","https://slack.com/ssb/download-win64","Latest from Slack"],["microsoft-teams","chat","Microsoft Teams","microsoft teams meeting chat call office work",0,"≈308 MB","အလုပ်နှင့် ကျောင်းအတွက် meeting၊ chat နှင့် call များ","https://go.microsoft.com/fwlink/?linkid=2196106","Latest from Microsoft"],["tor-browser","browser","Tor Browser","tor browser privacy anonymous onion vpn",0,"≈127 MB","Tor network မှတစ်ဆင့် private browsing","https://dist.torproject.org/torbrowser/16.0.4/tor-browser-windows-x86_64-portable-16.0.4.exe","16.0.4"],["proton-vpn","vpn","Proton VPN","proton vpn free privacy secure internet",1,"≈135 MB","Proton Mail ထုတ်လုပ်သူများရဲ့ အခမဲ့ VPN","https://vpn.protondownload.com/download/ProtonVPN_v5.1.10_x64.exe","5.1.10"],["cloudflare-warp","vpn","Cloudflare WARP","cloudflare warp 1.1.1.1 vpn dns fast internet",0,"≈60 MB","Cloudflare ရဲ့ ပိုမြန်ပြီး ပို private ဖြစ်သော internet","https://1111-releases.cloudflareclient.com/windows/Cloudflare_WARP_Release-x64.msi","Latest from Cloudflare"],["capcut","media","CapCut","capcut video editor edit tiktok reels shorts",1,"≈632 MB","TikTok၊ Reels နှင့် Shorts အတွက် လွယ်ကူသော video editor","https://sf16-web-tos-buz.capcutstatic.com/obj/capcut-web-buz-sg/packages/CapCut_9_9_0_4252_capcutpc_0_creatortool.exe","9.9.0.4252"],["figma","graphics","Figma","figma design ui ux graphic prototype",0,"≈0.3 MB","Browser သို့မဟုတ် app မှာ UI design နှင့် prototyping","https://www.figma.com/download/desktop/win","Latest from Figma"],["wps-office","office","WPS Office","wps office word excel powerpoint pdf document",1,"≈267 MB","Word၊ Excel နှင့် PowerPoint file များအတွက် အခမဲ့ office suite","https://wdl1.pcfg.cache.wpscdn.com/wpsdl/wpsoffice/download/12.2.0.23196/500.1001/WPSOffice_23196.exe","12.2.0.23196"],["onlyoffice","office","ONLYOFFICE Desktop Editors","onlyoffice office word excel powerpoint document pdf",0,"≈300 MB","Microsoft Office ပုံစံနှင့် တူသော အခမဲ့ office editor များ","https://download.onlyoffice.com/install/desktop/editors/windows/distrib/onlyoffice/DesktopEditors_x64.exe","Latest from ONLYOFFICE"],["acrobat-reader","office","Adobe Acrobat Reader","adobe acrobat reader pdf read sign",1,"≈1.2 MB","Adobe ၏ တရားဝင် PDF reader","https://admdownload.adobe.com/bin/live/readerdc64_en_xa_crd_install.exe","Latest from Adobe"],["pdf24-creator","office","PDF24 Creator","pdf24 creator pdf create merge split compress ocr",0,"≈411 MB","PDF များ အခမဲ့ ဖန်တီး၊ ပေါင်း၊ ခွဲ၊ ချုံ့နိုင်ပါတယ်","https://download.pdf24.org/pdf24-creator.exe","11.36.1"],["peazip","utilities","PeaZip","peazip zip rar 7z extract archive compress",0,"≈11.6 MB","ZIP၊ RAR နှင့် 7Z အတွက် အခမဲ့ file archiver","https://github.com/peazip/PeaZip/releases/download/11.5.0/peazip-11.5.0.WIN64.exe","11.5.0"],["bandizip","utilities","Bandizip","bandizip zip rar 7z extract archive compress",0,"≈7.4 MB","ZIP၊ RAR နှင့် 7Z အတွက် မြန်ဆန်လွယ်ကူသော archiver","https://dl.bandisoft.com/bandizip.std/BANDIZIP-SETUP-STD-X64.EXE","Latest from Bandisoft"],["jdownloader","utilities","JDownloader 2","jdownloader download manager file host link",0,"≈31 MB","File-host link များအတွက် download manager","https://installer.jdownloader.org/winget/2026-11-30/JDownloader2Setup_windows-amd64_v1_8_0_514.exe","2.0 (Java bundled)"],["steam","utilities","Steam","steam games gaming valve store library",1,"≈2.4 MB","အကြီးဆုံး PC game store နှင့် library","https://cdn.cloudflare.steamstatic.com/client/installer/SteamSetup.exe","Latest from Valve"],["epic-games-launcher","utilities","Epic Games Launcher","epic games launcher fortnite games store free games",0,"≈264 MB","Epic ၏ game store — အပတ်တိုင်း အခမဲ့ game များ","https://launcher-public-service-prod06.ol.epicgames.com/launcher/api/installer/download/EpicGamesLauncherInstaller.msi","Latest from Epic Games"],["nvidia-app","utilities","NVIDIA App","nvidia app driver geforce graphics update",0,"≈185 MB","NVIDIA driver နှင့် game setting များ app တစ်ခုတည်းမှာ","https://us.download.nvidia.com/nvapp/client/11.0.9.603/x64/NVIDIA_app_v11.0.9.603_x64.exe","11.0.9.603"],["intel-dsa","utilities","Intel Driver & Support Assistant","intel driver support assistant update graphics wifi bluetooth",0,"≈8.7 MB","သင့် PC အတွက် Intel driver update များ ရှာပေးပါတယ်","https://dsadata.intel.com/installer","Latest from Intel"],["facebook","webapps","Facebook","facebook fb social media friends groups pages web online app",0,"","သူငယ်ချင်း၊ page နှင့် group များနှင့် browser ထဲမှာ ဆက်သွယ်ရန်","https://www.facebook.com/","Web version — always up to date"],["messenger","webapps","Messenger","messenger facebook chat message video call web online app",0,"","Facebook သူငယ်ချင်းများနှင့် browser ကနေ chat လုပ်ရန်","https://www.messenger.com/","Web version — always up to date"],["youtube","webapps","YouTube","youtube video music watch shorts live stream web online app",0,"","Video၊ သီချင်းနှင့် live stream များကို browser ထဲမှာ ကြည့်ရန်","https://www.youtube.com/","Web version — always up to date"],["tiktok","webapps","TikTok","tiktok short video watch entertainment web online app",0,"","Video တိုများကို browser ထဲမှာ ကြည့်ရှုရှာဖွေရန်","https://www.tiktok.com/","Web version — always up to date"],["powertoys","utilities","Microsoft PowerToys","powertoys microsoft fancyzones powerrename color picker text extractor windows tools",1,"≈343 MB","Microsoft ရဲ့ Windows ကိရိယာများ — window စီရန်၊ rename၊ color picker","https://github.com/microsoft/PowerToys/releases/download/v0.96.1/PowerToysUserSetup-0.96.1-x64.exe","0.96.1 (64-bit)"],["process-explorer","utilities","Process Explorer","process explorer sysinternals task manager cpu ram slow pc lock file",0,"≈4.4 MB","PC နှေးစေတဲ့ program ကို အတိအကျ ကြည့်ရန် (Sysinternals)","https://download.sysinternals.com/files/ProcessExplorer.zip","Latest from Microsoft Sysinternals"],["autoruns","utilities","Autoruns","autoruns sysinternals startup boot slow windows services",0,"≈3.3 MB","Windows နဲ့အတူ စတက်တဲ့ program အားလုံးကို ထိန်းချုပ်ရန် (Sysinternals)","https://download.sysinternals.com/files/Autoruns.zip","Latest from Microsoft Sysinternals"],["teracopy","utilities","TeraCopy","teracopy copy files faster pause resume verify backup",0,"≈15.4 MB","File ကြီးများ ပိုမြန်မြန် copy ကူးရန်၊ pause/resume နဲ့ စစ်ဆေးရန်","https://www.codesector.com/files/teracopy.exe","Latest from Code Sector"],["treesize-free","utilities","TreeSize Free","treesize free disk space full drive c folder size",0,"≈16.3 MB","Disk space စားနေတာကို folder အလိုက် ရှာရန်","https://downloads.jam-software.de/treesize_free/TreeSizeFreeSetup.exe","Latest from JAM Software"],["bluescreenview","utilities","BlueScreenView","bluescreenview bsod blue screen crash dump driver nirsoft",0,"≈0.1 MB","Windows crash ဖြစ်တဲ့ အကြောင်းရင်း ကြည့်ရန် — blue-screen (BSOD) report ဖတ်ရန်","https://www.nirsoft.net/utils/bluescreenview-x64.zip","Latest from NirSoft"],["crystaldiskmark","utilities","CrystalDiskMark","crystaldiskmark ssd speed test benchmark hdd usb",0,"≈4.5 MB","SSD / HDD / USB speed ကို တစ်ချက် နှိပ်ပြီး စမ်းရန်","https://sourceforge.net/projects/crystaldiskmark/files/9.0.3/CrystalDiskMark9_0_3.exe/download","9.0.3"],["testdisk-photorec","utilities","TestDisk & PhotoRec","testdisk photorec recover deleted files photos partition raw format",0,"≈27.4 MB","ဖျက်မိတဲ့ ဓာတ်ပုံ/file ပြန်ယူရန်နှင့် ပျောက်တဲ့ partition ပြင်ရန်","https://www.cgsecurity.org/testdisk-7.2.win64.zip","7.2 (64-bit)"],["autohotkey","utilities","AutoHotkey","autohotkey automation hotkey shortcut text expansion script",0,"≈3.7 MB","စာရိုက်ခြင်း၊ shortcut နဲ့ ထပ်ခါထပ်ခါ အလုပ်များကို အလိုအလျောက် လုပ်ရန်","https://www.autohotkey.com/download/ahk-v2.exe","Latest v2 from AutoHotkey"],["localsend","utilities","LocalSend","localsend send files phone pc wifi airdrop transfer",0,"≈14.9 MB","ဖုန်းနဲ့ PC အကြား Wi-Fi နဲ့ file ပို့ရန် — internet မလိုပါ","https://github.com/localsend/localsend/releases/download/v1.17.0/LocalSend-1.17.0-windows-x86-64.exe","1.17.0 (64-bit)"],["xnview-mp","graphics","XnView MP","xnview mp photo viewer heic convert resize batch images",0,"≈76.1 MB","ဓာတ်ပုံများ ကြည့်ရန်၊ စီစဉ်ရန်နှင့် အများကြီး တစ်ခါတည်း convert လုပ်ရန် (format 500+)","https://download.xnview.com/XnViewMP-win-x64.exe","Latest from XnView (64-bit)"],["krita","graphics","Krita","krita digital painting drawing illustration art photoshop alternative",0,"≈156.9 MB","အခမဲ့ digital painting နှင့် illustration — Photoshop အစားထိုး","https://download.kde.org/stable/krita/5.2.13/krita-x64-5.2.13-setup.exe","5.2.13 (64-bit)"],["faststone","graphics","FastStone Image Viewer","faststone image viewer photo heic slideshow resize",0,"≈12.5 MB","ပေါ့ပါးမြန်ဆန်တဲ့ ဓာတ်ပုံ viewer — မြန်မြန် ပြင်နိုင်ပြီး slideshow ပါဝင်ပါတယ်","https://www.faststone.org/DN/FSViewerSetup85.exe","8.5"],["kodi","media","Kodi","kodi media centre movies music library tv player",0,"≈77.6 MB","PC ကို ရုပ်ရှင်နဲ့ သီချင်းအတွက် media centre အဖြစ် ပြောင်းရန်","https://mirrors.kodi.tv/releases/windows/win64/kodi-21.3-Omega-x64.exe","21.3 Omega (64-bit)"],["foobar2000","media","foobar2000","foobar2000 music player mp3 flac audio",0,"≈7.6 MB","သီချင်း အများကြီးအတွက် ပေါ့ပါးပြီး အရည်အသွေးမြင့် music player","https://www.foobar2000.org/files/foobar2000-x64_v2.25.5.exe","2.25.5 (64-bit)"],["bleachbit","it-service","BleachBit","clean junk cache temp privacy disk cleaner github it service tool",0,"≈14.4 MB","Junk file များ ရှင်းပြီး disk နေရာ လွတ်စေရန်","https://github.com/bleachbit/bleachbit/releases/download/v6.0.6/BleachBit-6.0.6-setup.exe","v6.0.6"],["bulk-crap-uninstaller","it-service","Bulk Crap Uninstaller","uninstall remove programs bloatware cleanup github it service tool",0,"≈9.0 MB","Program အများကြီးနှင့် ကျန်ရစ်ဖိုင်များကို တစ်ခါတည်း ဖျက်ရန်","https://github.com/BCUninstaller/Bulk-Crap-Uninstaller/releases/download/v6.3/BCUninstaller_6.3.0_setup.exe","v6.3"],["librehardwaremonitor","it-service","LibreHardwareMonitor","temperature fan sensor cpu gpu monitor hardware github it service tool",0,"≈6.3 MB","CPU, GPU, fan နှင့် အပူချိန် စောင့်ကြည့်ရန်","https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/releases/download/v0.9.6/LibreHardwareMonitor.zip","v0.9.6"],["fancontrol","it-service","FanControl","fan control curve temperature cooling rgb github it service tool",0,"≈13.9 MB","Case / CPU fan များကို curve ဖြင့် ထိန်းရန်","https://github.com/Rem0o/FanControl.Releases/releases/download/V289/FanControl_289_net_4_8_Installer.exe","V289"],["gsmartcontrol","it-service","GSmartControl","smart hdd ssd health test drive github it service tool",0,"≈24.6 MB","HDD/SSD ကျန်းမာရေးကို S.M.A.R.T. ဖြင့် စစ်ရန်","https://github.com/ashaduri/gsmartcontrol/releases/download/v2.0.2/gsmartcontrol-2.0.2-win64.exe","v2.0.2"],["driverstore-explorer","it-service","DriverStore Explorer","driver store remove old drivers cleanup github it service tool",0,"≈858 KB","Driver အဟောင်းများကို ကြည့်ပြီး ဖျက်ရန်","https://github.com/lostindark/DriverStoreExplorer/releases/download/v1.0.75/DriverStoreExplorer-v1.0.75.zip","v1.0.75"],["balena-etcher","it-service","balenaEtcher","etcher flash iso usb bootable sd card github it service tool",0,"≈261 MB","ISO/IMG ကို USB / SD card သို့ ရေးရန်","https://github.com/balena-io/etcher/releases/download/v2.1.12/Etcher-2.1.12.Setup.exe","v2.1.12"],["raspberry-pi-imager","it-service","Raspberry Pi Imager","raspberry pi imager sd card os github it service tool",0,"≈22.3 MB","Raspberry Pi နှင့် OS image များ ရေးရန်","https://github.com/raspberrypi/rpi-imager/releases/download/v2.1.0/imager_2.1.0.exe","v2.1.0"],["unetbootin","it-service","UNetbootin","unetbootin bootable usb linux iso github it service tool",0,"≈4.6 MB","ISO file မှ bootable USB ဖန်တီးရန်","https://github.com/unetbootin/unetbootin/releases/download/702/unetbootin-windows-702.exe","702"],["rescuezilla","it-service","Rescuezilla","rescuezilla backup clone restore disk image rescue github it service tool",0,"≈1.48 GB","Disk တစ်ခုလုံး backup / clone / restore လုပ်ရန် (boot ISO)","https://github.com/rescuezilla/rescuezilla/releases/download/2.6.2/rescuezilla-2.6.2-64bit.noble.iso","2.6.2"],["rustdesk","it-service","RustDesk","rustdesk remote desktop support anydesk teamviewer github it service tool",0,"≈25.2 MB","Support အလုပ်အတွက် အခမဲ့ remote desktop","https://github.com/rustdesk/rustdesk/releases/download/1.5.5/rustdesk-1.5.5-x86_64.exe","1.5.5"],["mremoteng","it-service","mRemoteNG","mremoteng rdp ssh vnc remote connections github it service tool",0,"≈41.6 MB","RDP, SSH, VNC connection များကို တစ်နေရာတည်း စီမံရန်","https://github.com/mRemoteNG/mRemoteNG/releases/download/v1.76.20/mRemoteNG-Installer-1.76.20.24615.msi","v1.76.20"],["tabby","it-service","Tabby Terminal","tabby terminal ssh serial console github it service tool",0,"≈162 MB","SSH နှင့် serial ပါသော ခေတ်မီ terminal","https://github.com/Eugeny/tabby/releases/download/v1.0.238/tabby-1.0.238-setup-x64.exe","v1.0.238"],["windows-terminal","it-service","Windows Terminal","windows terminal powershell cmd wsl console github it service tool",0,"≈22.9 MB","Tab ပါသော Microsoft ၏ ခေတ်မီ terminal","https://github.com/microsoft/terminal/releases/download/v1.25.3521.0/Microsoft.WindowsTerminal_1.25.3521.0_8wekyb3d8bbwe.msixbundle","v1.25.3521.0"],["powershell","it-service","PowerShell 7","powershell 7 shell script automation admin github it service tool",0,"≈352 MB","PowerShell 7 — ခေတ်မီ Windows automation shell","https://github.com/PowerShell/PowerShell/releases/download/v7.7.1/PowerShell-7.7.1.msixbundle","v7.7.1"],["angry-ip-scanner","it-service","Angry IP Scanner","ip scanner network scan devices ports github it service tool",0,"≈24.0 MB","Network ကို scan လုပ်ပြီး device အားလုံး ရှာရန်","https://github.com/angryip/ipscan/releases/download/3.12.2/ipscan-3.12.2-setup.exe","3.12.2"],["simplewall","it-service","simplewall Firewall","firewall simplewall block apps internet github it service tool",0,"≈1.1 MB","App များ internet သုံးခွင့်ကို ထိန်းရန် ပေါ့ပါးသော firewall","https://github.com/henrypp/simplewall/releases/download/v.3.8.7/simplewall-3.8.7-setup.exe","v.3.8.7"],["amnezia-vpn","it-service","AmneziaVPN","amnezia vpn server wireguard github it service tool",0,"≈111 MB","ကိုယ်ပိုင် VPN server အတွက် VPN client","https://github.com/amnezia-vpn/amnezia-client/releases/download/5.1.1.10/AmneziaVPN_5.1.1.10_windows_x64.exe","5.1.1.10"],["hiddify","it-service","Hiddify","hiddify vpn proxy subscription github it service tool",0,"≈48.8 MB","Protocol အမျိုးမျိုးသုံး proxy/VPN client","https://github.com/hiddify/hiddify-app/releases/download/v5.9.15/Hiddify-Windows-Setup-x64.exe","v5.9.15"],["v2rayn","it-service","v2rayN","v2rayn v2ray xray proxy vpn github it service tool",0,"≈161 MB","Windows အတွက် V2Ray/Xray proxy client","https://github.com/2dust/v2rayN/releases/download/7.25.6/v2rayN-windows-64.zip","7.25.6"],["rclone","it-service","Rclone","rclone cloud sync google drive backup github it service tool",0,"≈30.3 MB","Google Drive နှင့် cloud storage သို့ file sync လုပ်ရန်","https://github.com/rclone/rclone/releases/download/v1.76.1/rclone-v1.76.1-windows-amd64.zip","v1.76.1"],["syncthing","it-service","Syncthing","syncthing sync folders devices backup github it service tool",0,"≈13.9 MB","ကိုယ့် device အချင်းချင်း folder sync လုပ်ရန်","https://github.com/syncthing/syncthing/releases/download/v2.2.0/syncthing-windows-amd64-v2.2.0.zip","v2.2.0"],["duplicati","it-service","Duplicati","duplicati backup encrypted cloud schedule github it service tool",0,"≈105 MB","Cloud နှင့် local drive သို့ encrypted backup","https://github.com/duplicati/duplicati/releases/download/v2.4.1.2_stable_2026-11-30/duplicati-2.4.1.2_stable_2026-11-30-win-x64-gui.msi","v2.4.1.2_stable_2026-11-30"],["kopia","it-service","KopiaUI Backup","kopia backup encrypted snapshot github it service tool",0,"≈108 MB","UI လွယ်ကူသော မြန်ဆန်သည့် encrypted backup","https://github.com/kopia/kopia/releases/download/v0.23.1/KopiaUI-Setup-0.23.1.exe","v0.23.1"],["veracrypt","it-service","VeraCrypt","veracrypt encrypt drive vault password github it service tool",0,"≈42.5 MB","Drive encrypt လုပ်ပြီး လုံခြုံသော vault ဖန်တီးရန်","https://github.com/veracrypt/VeraCrypt/releases/download/VeraCrypt_1.26.31/VeraCrypt.Setup.1.26.31.exe","VeraCrypt_1.26.31"],["cryptomator","it-service","Cryptomator","cryptomator encrypt cloud vault drive github it service tool",0,"≈51.9 MB","Cloud မတင်ခင် file များ encrypt လုပ်ရန်","https://github.com/cryptomator/cryptomator/releases/download/1.20.0/Cryptomator-1.20.0-x64.exe","1.20.0"],["bitwarden","it-service","Bitwarden","bitwarden password manager vault login github it service tool",0,"≈717 KB","Login အားလုံးအတွက် အခမဲ့ password manager","https://github.com/bitwarden/clients/releases/download/desktop-v2026.11.2/oss-Bitwarden-Installer-2026.11.2.exe","desktop-v2026.11.2"],["clamav","it-service","ClamAV Antivirus","clamav antivirus scan virus malware github it service tool",0,"≈214 MB","Cisco ၏ open-source antivirus engine","https://github.com/Cisco-Talos/clamav/releases/download/clamav-1.5.5/clamav-1.5.5.win.x64.msi","clamav-1.5.5"],["system-informer","it-service","System Informer","system informer process hacker task manager github it service tool",0,"≈28.9 MB","Technician များအတွက် အဆင့်မြင့် Task Manager","https://github.com/winsiderss/systeminformer/releases/download/v4.0.26241.138/systeminformer-4.0.26241.138-release-setup.exe","v4.0.26241.138"],["nanazip","it-service","NanaZip","nanazip 7zip zip rar archive extract github it service tool",0,"≈12.0 MB","Windows 11 အတွက် ခေတ်မီ 7-Zip","https://github.com/M2Team/NanaZip/releases/download/7.0.1935.0/NanaZip_7.0.1935.0.msixbundle","7.0.1935.0"],["imhex","it-service","ImHex","imhex hex editor binary firmware github it service tool",0,"≈36.5 MB","File နှင့် firmware အတွက် hex editor","https://github.com/WerWolv/ImHex/releases/download/v1.38.1/imhex-1.38.1-Windows-x86_64.msi","v1.38.1"],["notepad3","it-service","Notepad3","notepad3 text editor notepad syntax github it service tool",0,"≈4.7 MB","Syntax အရောင်ပါသော မြန်ဆန်သည့် Notepad အစားထိုး","https://github.com/rizonesoft/Notepad3/releases/download/RELEASE_7.26.602.1/Notepad3_7.26.602.1_x64_Setup.exe","RELEASE_7.26.602.1"],["greenshot","it-service","Greenshot","greenshot screenshot capture annotate github it service tool",0,"≈3.8 MB","မှတ်ချက်ရေးနိုင်သော screenshot tool","https://github.com/greenshot/greenshot/releases/download/v1.3.328/Greenshot-INSTALLER-1.3.328-RELEASE.exe","v1.3.328"],["flameshot","it-service","Flameshot","flameshot screenshot capture blur annotate github it service tool",0,"≈18.2 MB","မြှား၊ စာသား၊ blur ပါသော screenshot","https://github.com/flameshot-org/flameshot/releases/download/v15.0.0/Flameshot-15.0.0-win64.msi","v15.0.0"],["screentogif","it-service","ScreenToGif","screentogif gif record screen github it service tool",0,"≈7.1 MB","Screen ကို GIF အဖြစ် record လုပ်ရန်","https://github.com/NickeManarin/ScreenToGif/releases/download/2.43.2/ScreenToGif.2.43.2.Light.Setup.x64.msi","2.43.2"],["yt-dlp","it-service","yt-dlp","yt-dlp download video youtube audio github it service tool",0,"≈22.6 MB","Website မှ video/audio download လုပ်ရန် (command line)","https://github.com/yt-dlp/yt-dlp/releases/download/2026.12.12/yt-dlp.exe","2026.12.12"],["stirling-pdf","it-service","Stirling PDF","stirling pdf merge split convert edit github it service tool",0,"≈223 MB","PDF များကို offline merge / split / convert / ပြင်ရန်","https://github.com/Stirling-Tools/Stirling-PDF/releases/download/v3.6.2/Stirling-PDF-windows-x86_64.msi","v3.6.2"],["imageglass","it-service","ImageGlass","imageglass image viewer photo heic webp github it service tool",0,"≈35.7 MB","မြန်ဆန်ပြီး ခေတ်မီသော image viewer","https://github.com/d2phap/ImageGlass/releases/download/10.1.0.1221/ImageGlass_10.1.0.1221_win-x64.msi","10.1.0.1221"],["xdm","it-service","Xtreme Download Manager","xdm download manager accelerator resume github it service tool",0,"≈64.2 MB","Download မြန်စေသော download manager","https://github.com/subhra74/xdm/releases/download/9.0.13/xdm-9.0.13-x64.msi","9.0.13"],["dbeaver","it-service","DBeaver Community","dbeaver database mysql postgresql sqlite sql github it service tool",0,"≈111 MB","MySQL, PostgreSQL, SQLite စသည်တို့အတွက် database tool","https://github.com/dbeaver/dbeaver/releases/download/26.3.0/dbeaver-ce-26.3.0-windows-x86_64.exe","26.3.0"],["heidisql","it-service","HeidiSQL","heidisql mysql mariadb database sql github it service tool",0,"≈17.4 MB","ပေါ့ပါးသော MySQL/MariaDB/SQL Server manager","https://github.com/HeidiSQL/HeidiSQL/releases/download/v12.23/HeidiSQL_12.23.0.7453_Setup.exe","v12.23"],["sandboxie-plus","it-service","Sandboxie Plus","sandboxie sandbox isolate test malware github it service tool",0,"≈24.4 MB","သံသယရှိတဲ့ program များကို sandbox ထဲ run ရန်","https://github.com/sandboxie-plus/Sandboxie/releases/download/v1.19.2/Sandboxie-Plus-x64-v1.19.2.exe","v1.19.2"],["scrcpy","it-service","scrcpy","scrcpy android phone mirror control usb github it service tool",0,"≈11.0 MB","Android ဖုန်းကို PC ပေါ်မှာ ပြပြီး ထိန်းရန်","https://github.com/Genymobile/scrcpy/releases/download/v5.1/scrcpy-win64-v5.1.zip","v5.1"],["flow-launcher","it-service","Flow Launcher","flow launcher search apps alt space github it service tool",0,"≈97.1 MB","Alt+Space နှိပ်ပြီး ရိုက်ရှာနိုင်သော quick launcher","https://github.com/Flow-Launcher/Flow.Launcher/releases/download/v2.1.4/Flow-Launcher-Setup.exe","v2.1.4"],["ditto","it-service","Ditto Clipboard","ditto clipboard history copy paste github it service tool",0,"≈5.5 MB","Clipboard history — ကူးထားတဲ့စာ မပျောက်စေရန်","https://github.com/sabrogden/Ditto/releases/download/3.25.113.0/DittoSetup_3_25_113_0.exe","3.25.113.0"],["open-shell","it-service","Open-Shell Menu","open shell start menu classic windows github it service tool",0,"≈9.5 MB","Windows 10/11 အတွက် ဂန္ထဝင် Start menu","https://github.com/Open-Shell/Open-Shell-Menu/releases/download/v4.4.198/OpenShellSetup_4_4_198.exe","v4.4.198"],["double-commander","it-service","Double Commander","double commander file manager two panel total github it service tool",0,"≈10.1 MB","Total Commander လို panel နှစ်ခုပါ file manager","https://github.com/doublecmd/doublecmd/releases/download/v1.2.12/doublecmd-1.2.12.x86_64-win64.exe","v1.2.12"],["czkawka","it-service","Czkawka","czkawka duplicate files similar photos cleanup github it service tool",0,"≈27.4 MB","ထပ်နေတဲ့ / ဆင်တူတဲ့ file များ ရှာရန်","https://github.com/qarmin/czkawka/releases/download/12.0.2/windows_krokiet_on_windows_all_backends.zip","12.0.2"],["dismtools","it-service","DISMTools","dismtools dism windows image driver repair github it service tool",0,"≈91.3 MB","Windows image servicing အတွက် DISM GUI","https://github.com/CodingWonders/DISMTools/releases/download/v0.8.2_upd1/dt_setup.exe","v0.8.2_upd1"],["win11debloat","it-service","Win11Debloat","win11debloat windows 11 bloatware remove tweak github it service tool",0,"≈773 KB","Windows 11 bloatware ဖျက်ပြီး setting ချိန်ရန်","https://github.com/Raphire/Win11Debloat/releases/download/2026.12.09/Win11Debloat.zip","2026.12.09"],["hwinfo","it-service","HWiNFO","hwinfo hardware sensor temperature voltage monitor system info",0,"","Hardware အချက်အလက် အပြည့်အစုံနဲ့ sensor စောင့်ကြည့်ရန်","https://www.hwinfo.com/download/","Latest (official)"],["gpu-z","it-service","GPU-Z","gpu-z graphics card vga sensor temperature techpowerup",0,"","Graphics card အချက်အလက်နဲ့ sensor စစ်ရန်","https://www.techpowerup.com/download/techpowerup-gpu-z/","Latest (official)"],["geek-uninstaller","it-service","Geek Uninstaller","geek uninstaller remove program leftover force uninstall",0,"≈4.9 MB","ဖျက်မရတဲ့ program နဲ့ ကျန်ရစ်ဖိုင်များ အတင်းဖျက်ရန်","https://geekuninstaller.com/geek.zip","Latest (official)"],["process-monitor","it-service","Process Monitor","process monitor procmon sysinternals microsoft trace registry",0,"≈7.3 MB","File နဲ့ registry လုပ်ဆောင်မှုတိုင်းကို တိုက်ရိုက် ကြည့်ရန်","https://download.sysinternals.com/files/ProcessMonitor.zip","Latest (official)"],["sysinternals-suite","it-service","Sysinternals Suite","sysinternals suite microsoft autoruns process explorer toolkit",0,"≈378 MB","Microsoft technician toolkit အပြည့်အစုံ ZIP တစ်ခုတည်း","https://download.sysinternals.com/files/SysinternalsSuite.zip","Latest (official)"],["wiztree","it-service","WizTree","wiztree disk space analyzer full drive treemap",0,"","Disk နေရာ ဘာက စားနေလဲ စက္ကန့်ပိုင်းအတွင်း ရှာရန်","https://www.diskanalyzer.com/download","Latest (official)"],["memtest86","it-service","MemTest86","memtest86 ram memory test bootable usb bsod",0,"","RAM ပျက်မပျက် bootable USB ဖြင့် စစ်ရန်","https://www.memtest86.com/downloads/memtest86-usb.zip","Latest (official)"],["aomei-backupper","it-service","AOMEI Backupper Standard","aomei backupper backup clone restore system image",0,"","System backup၊ clone နဲ့ restore အခမဲ့ လုပ်ရန်","https://www.ubackup.com/download.html","Latest (official)"],["minitool-partition-wizard","it-service","MiniTool Partition Wizard Free","minitool partition wizard resize partition disk manager",0,"","Disk partition အရွယ်ပြောင်း၊ ရွှေ့၊ ပြင်ရန်","https://www.minitool.com/partition-manager/partition-wizard-home.html","Latest (official)"],["aomei-partition-assistant","it-service","AOMEI Partition Assistant Standard","aomei partition assistant migrate os ssd partition",0,"","Partition စီမံခြင်းနဲ့ OS ကို SSD ဆီ ရွှေ့ရန်","https://www.diskpart.com/download.html","Latest (official)"],["advanced-ip-scanner","it-service","Advanced IP Scanner","advanced ip scanner network lan scan devices",0,"","Network scan လုပ်ပြီး device အားလုံး ကြည့်ရန်","https://www.advanced-ip-scanner.com/download/","Latest (official)"],["wireless-network-watcher","it-service","Wireless Network Watcher","wireless network watcher nirsoft wifi devices connected",0,"≈0.5 MB","Wi-Fi ကို ဘယ်သူတွေ ချိတ်ထားလဲ ကြည့်ရန်","https://www.nirsoft.net/utils/wnetwatcher.zip","Latest (official)"],["usbdeview","it-service","USBDeview","usbdeview nirsoft usb devices uninstall not recognized",0,"≈0.1 MB","ချိတ်ခဲ့ဖူးတဲ့ USB device အားလုံး ကြည့်ပြီး ဖျက်ရန်","https://www.nirsoft.net/utils/usbdeview-x64.zip","Latest (official)"],["whocrashed","it-service","WhoCrashed","whocrashed bsod blue screen crash dump driver",0,"","Blue screen ဖြစ်စေတဲ့ driver ကို ရှာရန်","https://www.resplendence.com/whocrashed","Latest (official)"],["ddu","it-service","Display Driver Uninstaller (DDU)","ddu display driver uninstaller nvidia amd gpu driver clean",0,"","Graphics driver ပြန်မတင်ခင် လုံးဝ ဖယ်ရှားရန်","https://www.wagnardsoft.com/display-driver-uninstaller-DDU-","Latest (official)"],["sdio","it-service","Snappy Driver Installer Origin","sdio snappy driver installer offline drivers pack",0,"","Internet မရှိတဲ့ PC အတွက် offline driver pack","https://www.snappy-driver-installer.org/","Latest (official)"],["3dp-net","it-service","3DP Net","3dp net network driver offline ethernet wifi fresh install",0,"","Windows အသစ်တင်ပြီးချိန် network driver တစ်ချက် တင်ရန်","https://www.3dpchip.com/3dpchip/index_eng.html","Latest (official)"],["patch-my-pc","it-service","Patch My PC Home Updater","patch my pc updater update programs software",0,"","Program ၃၀၀ ကျော်ကို တစ်ချက်တည်း update လုပ်ရန်","https://patchmypc.com/home-updater-download","Latest (official)"],["hd-tune","it-service","HD Tune","hd tune hard disk health smart bad sector benchmark",0,"","Hard disk ကျန်းမာရေး၊ benchmark နဲ့ error scan","https://www.hdtune.com/download.html","Latest (official)"],["core-temp","it-service","Core Temp","core temp cpu temperature monitor overheat",0,"","CPU temperature စောင့်ကြည့်ပြီး အပူလွန်ရင် သတိပေးရန်","https://www.alcpu.com/CoreTemp/","Latest (official)"],["furmark","it-service","FurMark","furmark gpu stress test benchmark temperature",0,"","GPU stress test နဲ့ temperature စစ်ရန်","https://geeks3d.com/furmark/downloads/","Latest (official)"],["batteryinfoview","it-service","BatteryInfoView","batteryinfoview nirsoft battery health wear laptop",0,"≈0.1 MB","Laptop battery ကျန်းမာရေး၊ wear level နဲ့ cycle","https://www.nirsoft.net/utils/batteryinfoview.zip","Latest (official)"],["hdd-low-level-format","it-service","HDD Low Level Format Tool","hdd low level format tool erase wipe drive",0,"","Drive ဖျက်ပြီး ပြန်ကောင်းအောင် low-level format","https://hddguru.com/software/HDD-LLF-Low-Level-Format-Tool/","Latest (official)"],["sd-card-formatter","it-service","SD Memory Card Formatter","sd card formatter microsd format sd association",0,"","SD နဲ့ microSD card အတွက် တရားဝင် formatter","https://www.sdcard.org/downloads/formatter/","Latest (official)"],["yumi","it-service","YUMI Multiboot USB Creator","yumi multiboot usb creator iso bootable",0,"","Bootable ISO အများကြီး USB တစ်ခုတည်းမှာ ထည့်ရန်","https://pendrivelinux.com/yumi-multiboot-usb-creator/","Latest (official)"],["hirens-bootcd","it-service","Hiren's BootCD PE","hirens bootcd pe rescue usb repair tools winpe",0,"","Repair tool များပါ bootable rescue Windows","https://www.hirensbootcd.org/download/","Latest (official)"],["clonezilla","it-service","Clonezilla","clonezilla disk image clone backup bootable",0,"","Bootable USB ကနေ disk image/clone အခမဲ့ လုပ်ရန်","https://clonezilla.org/downloads.php","Latest (official)"],["ultraviewer","it-service","UltraViewer","ultraviewer remote desktop support teamviewer alternative",0,"","Customer ကို အဝေးက ကူညီရန် TeamViewer လို tool","https://ultraviewer.net/en/download.html","Latest (official)"],["recuva","it-service","Recuva","recuva recover deleted files photos undelete",0,"","ဖျက်မိတဲ့ ဓာတ်ပုံနဲ့ file များ ပြန်ရှာရန်","https://www.ccleaner.com/recuva/download","Latest (official)"],["freefilesync","it-service","FreeFileSync","freefilesync folder sync backup compare",0,"","Folder sync/backup ကို နှိုင်းယှဉ်ပုံဖြင့် လုပ်ရန်","https://freefilesync.org/download.php","Latest (official)"],["hasleo-backup","it-service","Hasleo Backup Suite Free","hasleo backup suite free clone rescue windows",0,"","Windows backup၊ clone နဲ့ rescue media အခမဲ့","https://www.easyuefi.com/backup-software/backup-suite-free.html","Latest (official)"],["netsetman","it-service","NetSetMan Free","netsetman network profile ip dns switch",0,"","Network setting ကို ဆိုင်/အိမ်/customer အလိုက် ပြောင်းရန်","https://www.netsetman.com/en/freeware","Latest (official)"],["wireshark","it-service","Wireshark","wireshark packet analyzer network capture",0,"","ခက်တဲ့ network ပြဿနာအတွက် packet ခွဲခြမ်းရန်","https://www.wireshark.org/download.html","Latest (official)"],["oo-shutup10","it-service","O&O ShutUp10++","oo shutup10 privacy telemetry tracking windows",0,"","Windows tracking နဲ့ telemetry ပိတ်ရန်","https://www.oo-software.com/en/shutup10","Latest (official)"],["irfanview","utilities","IrfanView","irfanview image viewer batch convert resize photo",0,"","မြန်ဆန်တဲ့ image viewer၊ batch convert/resize ပါ","https://www.irfanview.com/main_download_engl.htm","Latest (official)"],["picpick","utilities","PicPick","picpick screenshot capture editor color picker",0,"","Screenshot၊ screen ruler၊ color picker နဲ့ editor","https://picpick.app/en/download/","Latest (official)"],["listary","utilities","Listary","listary file search launcher find files fast",0,"","File ချက်ချင်း ရှာရန်နဲ့ app launcher","https://www.listary.com/download","Latest (official)"],["outline-vpn","vpn","Outline VPN Client","outline vpn client access key shadowsocks",0,"≈91 MB","Access key ဖြင့် Outline VPN server ချိတ်ရန်","https://s3.amazonaws.com/outline-releases/client/windows/stable/Outline-Client.exe","Latest (official)"],["mullvad-vpn","vpn","Mullvad VPN","mullvad vpn privacy open source",0,"≈262 MB","Privacy ဦးစားပေး VPN၊ account က နံပါတ်တစ်ခုတည်း","https://mullvad.net/download/app/exe/latest","Latest (official)"],["windscribe","vpn","Windscribe VPN","windscribe vpn free plan ad blocker",0,"","Free plan ကောင်းတဲ့ VPN (တစ်လ 10 GB)","https://windscribe.com/install/desktop/windows","Latest (official)"],["vivaldi","browser","Vivaldi Browser","vivaldi browser chromium tabs customisable",0,"","စိတ်ကြိုက် ပြင်နိုင်ပြီး tool များပါ browser","https://vivaldi.com/download/","Latest (official)"],["mediainfo","media","MediaInfo","mediainfo codec bitrate video audio details",0,"","Media file ရဲ့ codec၊ bitrate အသေးစိတ် ကြည့်ရန်","https://mediaarea.net/en/MediaInfo/Download/Windows","Latest (official)"],["mkvtoolnix","media","MKVToolNix","mkvtoolnix mkv subtitle mux merge audio",0,"","MKV file မှာ subtitle နဲ့ audio track ထည့်ရန်","https://mkvtoolnix.download/downloads.html","Latest (official)"],["kdenlive","media","Kdenlive","kdenlive video editor free open source kde",0,"","KDE ရဲ့ အခမဲ့ professional video editor","https://kdenlive.org/download/","Latest (official)"],["virtualbox","developer","Oracle VirtualBox","virtualbox virtual machine vm linux windows oracle",0,"","PC ထဲမှာ Windows/Linux နောက်တစ်ခု run ရန်","https://www.virtualbox.org/wiki/Downloads","Latest (official)"],["docker-desktop","developer","Docker Desktop","docker desktop container wsl2 developer",0,"≈620 MB","Windows မှာ development အတွက် container run ရန်","https://desktop.docker.com/win/main/amd64/Docker%20Desktop%20Installer.exe","Latest (official)"],["postman","developer","Postman","postman api test request developer",0,"","API စမ်းရန် request၊ collection၊ environment ပါ","https://dl.pstmn.io/download/latest/win64","Latest (official)"],["xampp","developer","XAMPP","xampp apache mysql php wordpress local server",0,"","Apache၊ MySQL၊ PHP၊ Perl installer တစ်ခုတည်း","https://www.apachefriends.org/download.html","Latest (official)"],["db-browser-sqlite","developer","DB Browser for SQLite","db browser sqlite database sql editor",0,"","SQLite database ကို ပုံဖြင့် ဖန်တီး/ပြင်ရန်","https://sqlitebrowser.org/dl/","Latest (official)"],["intellij-idea-community","developer","IntelliJ IDEA Community","intellij idea community java kotlin ide jetbrains",0,"","JetBrains ရဲ့ အခမဲ့ Java/Kotlin IDE","https://www.jetbrains.com/idea/download/","Latest (official)"],["optimizer","it-service","Optimizer","optimizer windows tweak privacy telemetry debloat performance github it service tool",0,"≈3.6 MB","Windows privacy၊ performance နှင့် bloat ကို tool တစ်ခုတည်းနဲ့ ချိန်ညှိရန်","https://github.com/hellzerg/optimizer/releases/download/18.1/Optimizer.exe","v18.1"],["winhance","it-service","Winhance","winhance windows 11 debloat customize telemetry ads github it service tool",0,"≈65.2 MB","Windows 11 ကို modern interface နဲ့ debloat လုပ်၊ customize လုပ်ရန်","https://github.com/memstechtips/Winhance/releases/download/v26.12.20/Winhance.Installer.exe","v26.12.20"],["universal-x86-tuning-utility","it-service","Universal x86 Tuning Utility","uxtu universal x86 tuning utility amd ryzen intel cpu power limit temperature laptop github",0,"≈29.4 MB","AMD/Intel laptop CPU power နှင့် temperature limit ချိန်ညှိရန်","https://github.com/JamesCJ60/Universal-x86-Tuning-Utility/releases/download/26.4.0/Universal.x86.Tuning.Utility.msi","v26.4.0"],["quicklook","utilities","QuickLook","quicklook preview spacebar explorer file pdf photo video github utility",0,"≈68.3 MB","Spacebar နှိပ်ပြီး file ကို preview ကြည့်ရန် — macOS Quick Look လိုမျိုး","https://github.com/QL-Win/QuickLook/releases/download/4.6.0/QuickLook-4.6.0.exe","v4.6.0"],["copyq","utilities","CopyQ","copyq clipboard manager history copy paste snippets github utility",0,"≈18.3 MB","အဆင့်မြင့် clipboard manager — history၊ search နှင့် snippet များ","https://github.com/hluk/CopyQ/releases/download/v17.0.0/copyq-17.0.0-setup.exe","v17.0.0"],["rainmeter","utilities","Rainmeter","rainmeter desktop widgets skins clock cpu ram meter customize github utility",0,"≈1.5 MB","Desktop widget များ — နာရီ၊ CPU/RAM meter နှင့် custom skin များ","https://github.com/rainmeter/rainmeter/releases/download/v5.0.1.5402/Rainmeter-5.0.1.exe","v5.0.1.5402"],["zen-browser","browser","Zen Browser","zen browser firefox vertical tabs workspaces privacy github browser",0,"≈115.3 MB","Vertical tab နှင့် workspace ပါ Firefox အခြေခံ browser","https://github.com/zen-browser/desktop/releases/download/1.27.1b/zen.installer.exe","v1.27.1b"],["floorp","browser","Floorp Browser","floorp browser firefox workspaces sidebar privacy github browser",0,"≈115.6 MB","Tab group၊ sidebar နှင့် privacy control ပါ Firefox အခြေခံ browser","https://github.com/Floorp-Projects/Floorp/releases/download/v12.21.6/floorp-windows-x86_64.installer.exe","v12.21.6"],["parabolic","media","Parabolic","parabolic yt-dlp video downloader youtube audio mp3 github media",0,"≈223.9 MB","YouTube နှင့် site 1000+ က video/audio download လုပ်ရန် (yt-dlp GUI)","https://github.com/NickvisionApps/Parabolic/releases/download/2026.5.0/NickvisionParabolicSetup.exe","v2026.5.0"],["losslesscut","media","LosslessCut","losslesscut video cutter trim lossless ffmpeg github media portable",0,"≈144.7 MB","Re-encode မလုပ်ဘဲ video/audio ကို ချက်ချင်း ဖြတ်ရန်","https://github.com/mifi/lossless-cut/releases/download/v3.70.2/LosslessCut-win-x64.7z","v3.70.2"],["joplin","office","Joplin","joplin notes markdown todo sync evernote alternative github office",0,"≈351.8 MB","Sync၊ markdown၊ web clipper ပါ အခမဲ့ note-taking app","https://github.com/laurent22/joplin/releases/download/v3.7.27/Joplin-Setup-3.7.27.exe","v3.7.27"],["pdfsam-basic","office","PDFsam Basic","pdfsam pdf merge split rotate extract office github",0,"≈92.5 MB","PDF page များ ပေါင်း၊ ခွဲ၊ လှည့်၊ ထုတ်ရန် — အခမဲ့","https://github.com/torakiki/pdfsam/releases/download/v6.0.11/pdfsam-basic-6.0.11-windows-x64.msi","v6.0.11"],["darktable","graphics","darktable","darktable raw photo editor lightroom alternative photography github graphics",0,"≈132.4 MB","ဓာတ်ပုံဆရာများအတွက် အခမဲ့ RAW photo editor နှင့် organizer","https://github.com/darktable-org/darktable/releases/download/release-5.6.2/darktable-5.6.2-win64.exe","v5.6.2"],["drawio","graphics","diagrams.net (draw.io)","drawio diagrams.net flowchart network diagram org chart github graphics",0,"≈140.3 MB","Flowchart၊ network diagram၊ org chart များ offline ဆွဲရန်","https://github.com/jgraph/drawio-desktop/releases/download/v33.0.6/draw.io-33.0.6-windows-installer.exe","v33.0.6"],["github-desktop","developer","GitHub Desktop","github desktop git clone commit branch developer github",0,"≈275.8 MB","Git နှင့် GitHub ကို visual interface နဲ့ လွယ်လွယ် သုံးရန်","https://github.com/desktop/desktop/releases/download/release-4.0.1/GitHubDesktopSetup-x64.exe","v4.0.1"],["bruno","developer","Bruno","bruno api client postman alternative rest graphql developer github",0,"≈143.0 MB","မြန်ဆန်ပြီး offline-first API client — Postman အစား","https://github.com/usebruno/bruno/releases/download/v4.4.0/bruno_4.4.0_x64_win.exe","v4.4.0"],["ferdium","chat","Ferdium","ferdium whatsapp telegram messenger discord all in one chat github",0,"≈129.3 MB","Chat app အားလုံး window တစ်ခုတည်းမှာ — WhatsApp၊ Telegram၊ Messenger","https://github.com/ferdium/ferdium-app/releases/download/v7.2.3/Ferdium-win-AutoSetup-7.2.3-x64.exe","v7.2.3"],["jitsi-meet","chat","Jitsi Meet","jitsi meet video conference meeting zoom alternative github chat",0,"≈227.9 MB","အခမဲ့ video meeting — ဝင်ဖို့ account မလိုပါ","https://github.com/jitsi/jitsi-meet-electron/releases/download/v2026.12.1/jitsi-meet.exe","v2026.12.1"],["lantern","vpn","Lantern VPN","lantern vpn free blocked websites circumvention github internet",0,"≈132.7 MB","ပိတ်ထားတဲ့ website/app များ ဝင်ရောက်ရန် အခမဲ့ VPN","https://github.com/getlantern/lantern/releases/download/v11.0.1/lantern-installer.exe","v11.0.1"],["netbird","vpn","NetBird","netbird wireguard vpn private network overlay zero trust github",0,"≈20.5 MB","ကိုယ်ပိုင် လုံခြုံသော private network တည်ဆောက်ရန် (WireGuard အခြေခံ)","https://github.com/netbirdio/netbird/releases/download/v0.85.2/netbird_installer_0.85.2_windows_amd64.exe","v0.85.2"],["librewolf","browser","LibreWolf","librewolf firefox privacy browser telemetry tracking open source",0,"≈167.2 MB","Privacy အထူး Firefox browser — telemetry မရှိ၊ tracking မရှိ","https://dl.librewolf.net/librewolf/162.0.1-1/librewolf-162.0.1-1-windows-x86_64-setup.exe","v162.0.1-1"],["element","chat","Element","element matrix chat encrypted messaging calls open source",0,"≈201.8 MB","End-to-end encryption ပါ လုံခြုံတဲ့ Matrix chat","https://packages.element.io/desktop/install/win32/x64/Element%20Setup.exe","v1.12.38"],["zulip","chat","Zulip Desktop","zulip team chat topics channels messaging open source",0,"≈123.0 MB","Topic ခွဲထားတဲ့ team chat — email လို စီစဉ်၊ chat လို မြန်","https://github.com/zulip/zulip-desktop/releases/download/v5.14.3/zulip-5.14.3-x64.msi","v5.14.3"],["tailscale","vpn","Tailscale","tailscale vpn wireguard private network remote access tailnet",0,"≈163.7 MB","ကိုယ့် device တွေအကြား private network — ဘယ်နေရာကမဆို ဆက်သွယ်","https://pkgs.tailscale.com/stable/tailscale-setup-1.106.6-amd64.msi","v1.106.6"],["zerotier","vpn","ZeroTier One","zerotier virtual lan vpn remote network gaming",0,"≈11.4 MB","Internet ပေါ်က virtual LAN — device တွေကို network တစ်ခုလို ဆက်","https://download.zerotier.com/dist/ZeroTier%20One.msi","v1.16.2"],["clementine","media","Clementine Music Player","clementine music player mp3 flac library playlists radio",0,"≈105.2 MB","သီချင်းအများကြီးအတွက် music player နဲ့ library manager","https://github.com/clementine-player/Clementine/releases/download/1.4.10/ClementineSetup-1.4.10.exe","v1.4.10"],["freac","media","fre:ac","freac audio converter cd ripper mp3 flac aac",0,"≈23.5 MB","CD ripper နဲ့ audio converter — MP3၊ FLAC၊ AAC စသည်","https://github.com/enzo1982/freac/releases/download/v1.1.7/freac-1.1.7-windows-x64.exe","v1.1.7"],["digikam","graphics","digiKam","digikam photo manager raw kde tags organise pictures",0,"≈266.7 MB","Professional photo manager — RAW ဓာတ်ပုံ စီစဉ်၊ tag၊ ပြင်","https://download.kde.org/stable/digikam/9.2.0/digiKam-9.2.0-Qt6-Win64.exe","v9.2.0"],["upscayl","graphics","Upscayl","upscayl ai upscale image enhancer photo vulkan gpu",0,"≈248.8 MB","AI image upscaler — ဓာတ်ပုံ ကြီးပြီး ကြည်လင် (Vulkan GPU လိုအပ်)","https://github.com/upscayl/upscayl/releases/download/v2.15.0/upscayl-2.15.0-win.exe","v2.15.0"],["calibre","office","calibre","calibre ebook epub pdf mobi convert library reader",0,"≈283.1 MB","E-book manager — e-book စီစဉ်၊ ပြောင်း၊ ဖတ်","https://download.calibre-ebook.com/9.21.0/calibre-64bit-9.21.0.msi","v9.21.0"],["obsidian","office","Obsidian","obsidian notes markdown knowledge graph second brain",0,"≈323.7 MB","အချင်းချင်း ချိတ်ဆက်တဲ့ Markdown note — ဒုတိယ ဦးနှောက်","https://github.com/obsidianmd/obsidian-releases/releases/download/v1.15.1/Obsidian-1.15.1.exe","v1.15.1"],["vscodium","developer","VSCodium","vscodium vs code editor telemetry free open source",0,"≈156.8 MB","Microsoft telemetry မပါ VS Code — အခမဲ့ open-source","https://github.com/VSCodium/vscodium/releases/download/1.143.17232/VSCodiumUserSetup-x64-1.143.17232.exe","v1.143.17232"],["neovim","developer","Neovim","neovim vim editor terminal lua programming",0,"≈12.3 MB","မြန်ဆန်တဲ့ terminal text editor — Vim ခေတ်မီပုံစံ","https://github.com/neovim/neovim/releases/download/v0.13.0/nvim-win64.msi","v0.13.0"],["twinkle-tray","utilities","Twinkle Tray","twinkle tray monitor brightness ddc ci external display",0,"≈88.1 MB","External monitor အလင်းကို Windows tray က ထိန်း","https://github.com/xanderfrangos/twinkle-tray/releases/download/v1.17.2/Twinkle.Tray.v1.17.2.exe","v1.17.2"],["translucenttb","utilities","TranslucentTB","translucenttb taskbar transparent windows 11 portable blur",0,"≈1.7 MB","Windows 11 taskbar ကို ကြည်လင်/blur လုပ် (portable)","https://github.com/TranslucentTB/TranslucentTB/releases/download/2026.4/TranslucentTB-portable-x64.zip","v2026.4"],["windhawk","utilities","Windhawk","windhawk windows customize mods taskbar start menu explorer",0,"≈142.0 MB","Community mod တွေနဲ့ Windows ပြင် — taskbar၊ Start၊ Explorer","https://github.com/ramensoftware/windhawk/releases/download/v1.7.3/windhawk_setup_offline.exe","v1.7.3"],["fedora-media-writer","it-service","Fedora Media Writer","fedora media writer bootable usb linux iso installer",0,"≈28.8 MB","Fedora Linux ကို USB ရေး — တရားဝင် bootable USB maker","https://github.com/FedoraQt/MediaWriter/releases/download/5.3.2/FedoraMediaWriter-win64-5.3.2.exe","v5.3.2"],["capframex","it-service","CapFrameX","capframex fps frametime benchmark gaming stutter analysis",0,"≈66.3 MB","Gaming PC အတွက် FPS/frametime benchmark analysis","https://github.com/CXWorld/CapFrameX/releases/download/v1.9.3/release_1.9.3_installer.zip","v1.9.3"],["ntlite","it-service","NTLite (Free Edition)","ntlite windows iso customize slipstream drivers unattended",0,"≈29.3 MB","Windows installation image ပြင်ဆင် — free edition","https://downloads.ntlite.com/files/NTLite_setup_x64.exe","Free edition (latest)"],["gmail","webapps","Gmail","gmail google email mail inbox web online app",0,"","Browser ထဲက Google email — install လုပ်စရာ မလို","https://mail.google.com/","Web version — always up to date"],["wireguard","vpn","WireGuard","wireguard vpn tunnel secure network",0,"≈0.1 MB installer","အမြန်နှုန်းကောင်း ခေတ်မီ VPN protocol — Windows client သေးသေးလေး","https://download.wireguard.com/windows-client/wireguard-installer.exe","Latest from wireguard.com"],["openvpn-connect","vpn","OpenVPN Connect","openvpn vpn connect tunnel ovpn",0,"≈130.6 MB",".ovpn profile များအတွက် တရားဝင် OpenVPN client","https://openvpn.net/downloads/openvpn-connect-v3-windows.msi","3.9.1 (official)"],["ungoogled-chromium","browser","ungoogled-chromium","ungoogled chromium browser privacy google free",0,"≈127.7 MB","Google service များ ဖယ်ထားတဲ့ Chromium browser","https://github.com/ungoogled-software/ungoogled-chromium-windows/releases/download/159.0.8154.112-1.1/ungoogled-chromium_159.0.8154.112-1.1_installer_x64.exe","159.0.8154.112-1.1"],["arc-browser","browser","Arc Browser","arc browser spaces tabs productivity",0,"≈2.0 MB installer","Spaces၊ split view နဲ့ tab သပ်ရပ်တဲ့ browser","https://releases.arc.net/windows/ArcInstaller.exe","Latest from arc.net"],["mpv-player","media","mpv Player","mpv player video media minimal ffmpeg",0,"≈33.0 MB","ရိုးရှင်း စွမ်းအားကောင်း video player — အကုန်နီးပါး ဖွင့်နိုင်","https://github.com/shinchiro/mpv-winbuild-cmake/releases/download/20261210/mpv-x86_64-20261210-git-afd386480c.7z","Windows build 2026-12-10"],["openshot","media","OpenShot Video Editor","openshot video editor edit youtube free",0,"≈238.2 MB","YouTube နဲ့ social clip အတွက် အခမဲ့ လွယ်ကူ video editor","https://github.com/OpenShot/openshot-qt/releases/download/v4.3.0/OpenShot-v4.3.0-x86_64.exe","4.3.0"],["zotero","office","Zotero","zotero reference citation research bibliography",0,"≈119.4 MB","Reference စုပြီး Word မှာ အလိုအလျောက် cite လုပ်နိုင်","https://www.zotero.org/download/client/dl?channel=release&platform=win-x64","11.0 (official)"],["sigil","office","Sigil Ebook Editor","sigil epub ebook editor book",0,"≈143.3 MB","EPUB ebook ဖန်တီး၊ ပြင်ဆင်နိုင်","https://github.com/Sigil-Ebook/Sigil/releases/download/2.8.7/Sigil-2.8.7-Windows-x64-Setup.exe","2.8.7"],["winmerge","utilities","WinMerge","winmerge compare diff files folders merge",0,"≈17.9 MB","File နဲ့ folder တွေ ဘေးချင်းယှဉ် နှိုင်းယှဉ်နိုင်","https://github.com/WinMerge/winmerge/releases/download/v2.16.60.2/WinMerge-2.16.60.2-x64-Setup.exe","2.16.60.2"],["fastcopy","utilities","FastCopy","fastcopy copy backup files fast verify",0,"≈5.0 MB","Verify ပါတဲ့ အလွန်မြန် file copy နဲ့ backup","https://fastcopy.jp/archive/FastCopy5.9.0_installer.exe","5.9.0"],["mumble","chat","Mumble","mumble voice chat gaming low latency",0,"≈47.1 MB","Team နဲ့ gaming အတွက် latency နည်း voice chat","https://github.com/mumble-voip/mumble/releases/download/v1.5.939/mumble_client-1.5.939.x64.exe","1.5.939"],["jami","chat","Jami","jami chat call video peer to peer private",0,"≈175.2 MB","Private peer-to-peer chat၊ call နဲ့ video","https://dl.jami.net/windows/jami.release.x64.msi","Latest from jami.net"],["zed-editor","developer","Zed Editor","zed editor code fast rust developer",0,"≈67.9 MB","Rust နဲ့ တည်ဆောက်ထားတဲ့ အလွန်မြန် code editor","https://github.com/zed-industries/zed/releases/download/v1.33.0/Zed-x86_64.exe","1.33.0"],["lapce","developer","Lapce","lapce editor code rust fast modal",0,"≈19.4 MB","အလွန်မြန် ပေါ့ပါးတဲ့ code editor","https://github.com/lapce/lapce/releases/download/v0.4.6/Lapce-windows.msi","0.4.6"],["synfig-studio","graphics","Synfig Studio","synfig animation 2d cartoon studio",0,"≈106.3 MB","အခမဲ့ 2D animation studio","https://github.com/synfig/synfig/releases/download/v1.5.5/SynfigStudio-1.5.5-2026.03.15-win64-79bf7.exe","1.5.5"],["mypaint","graphics","MyPaint","mypaint painting drawing brush tablet art",0,"≈37.0 MB","Drawing tablet အတွက် ရိုးရှင်း စွမ်းအားကောင်း ပန်းချီ app","https://github.com/mypaint/mypaint/releases/download/v2.0.1/mypaint-w64-2.0.1-installer.exe","2.0.1"],["winutil","it-service","WinUtil (Chris Titus Tech)","winutil debloat windows tweaks install apps service",0,"≈1.3 MB","Windows setup toolbox — app install၊ debloat၊ tweak","https://github.com/ChrisTitusTech/winutil/releases/download/26.12.13/winutil.ps1","26.12.13"],["hddscan","it-service","HDDScan","hddscan hard disk ssd test smart surface scan",0,"≈3.7 MB","HDD/SSD ကျန်းမာရေး၊ SMART နဲ့ surface scan စမ်းနိုင်","https://hddscan.com/download/HDDScan-4.1.zip","4.1"],["photopea","webapps","Photopea","photopea photoshop psd photo editor online web",0,"","Browser ထဲက Photoshop ပုံစံ photo editor","https://www.photopea.com/","Web version — always up to date"],["excalidraw","webapps","Excalidraw","excalidraw whiteboard diagram sketch draw online",0,"","Diagram အတွက် လက်ဆွဲပုံစံ whiteboard","https://excalidraw.com/","Web version — always up to date"],["flclash","vpn","FlClash","flclash clash vpn proxy subscription",0,"≈36.5 MB","Material design သန့်သန့်နဲ့ ခေတ်မီ Clash client","https://github.com/concord-net/FlClash/releases/download/v0.9.7/FlClash-0.9.7-windows-amd64-setup.exe","0.9.7"],["goodbyedpi","vpn","GoodbyeDPI","goodbyedpi dpi bypass blocked sites",0,"≈0.6 MB","DPI ပိတ်ထားတဲ့ site တွေ ဝင်နိုင်အောင် ကူညီတဲ့ portable tool သေးသေး","https://github.com/ValdikSS/GoodbyeDPI/releases/download/0.2.2/goodbyedpi-0.2.2.zip","0.2.2"],["waterfox","browser","Waterfox","waterfox browser firefox privacy",0,"≈101.1 MB","Privacy နဲ့ ရွေးချယ်ခွင့်ကို ဦးစားပေးတဲ့ Firefox အခြေခံ browser","https://cdn1.waterfox.net/waterfox/releases/6.7.10/WINNT_x86_64/Waterfox%20Setup%206.7.10.exe","6.7.10"],["pale-moon","browser","Pale Moon","pale moon browser lightweight firefox",0,"≈34.7 MB","PC အဟောင်းတွေမှာပါ ကောင်းကောင်း run တဲ့ ပေါ့ပါး browser","https://rm-eu.palemoon.org/release/palemoon-35.1.1.win64.installer.exe","35.1.1"],["mpc-hc","media","MPC-HC","mpc-hc media player classic video",0,"≈22.9 MB","ဆက်လက် ထိန်းသိမ်းနေတဲ့ classic ပေါ့ပါး video player","https://github.com/clsid2/mpc-hc/releases/download/2.8.7/MPC-HC.2.8.7.x64.exe","2.8.7"],["smplayer","media","SMPlayer","smplayer video player subtitles youtube",0,"≈67.9 MB","ရပ်ခဲ့တဲ့နေရာ မှတ်ထားပေးတဲ့ သုံးရလွယ် player","https://github.com/smplayer-dev/smplayer/releases/download/v26.8.29/smplayer-26.8.29-x64-unsigned.exe","26.8.29"],["freeoffice","office","SoftMaker FreeOffice","freeoffice softmaker word excel powerpoint office",0,"≈113.6 MB","Word၊ Excel၊ PowerPoint နဲ့ ကိုက်တဲ့ အခမဲ့ office suite","https://www.softmaker.net/down/freeoffice2024.msi","2024"],["cherrytree","office","CherryTree","cherrytree notes notebook tree rich text",0,"≈93.1 MB","မှတ်စု၊ လမ်းညွှန်၊ checklist အတွက် အဆင့်ဆင့် notebook","https://github.com/giuspen/cherrytree/releases/download/v1.7.4/cherrytree_1.7.4.0_win64_setup.exe","1.7.4"],["q-dir","utilities","Q-Dir Portable","q-dir file manager quad explorer portable",0,"≈1.4 MB","Pane လေးခုပါ file manager — folder အချင်းချင်း ကူးရလွယ်","https://www.softwareok.com/Download/Q-Dir_Portable_x64.zip","Portable (latest)"],["trafficmonitor","utilities","TrafficMonitor","trafficmonitor network speed taskbar cpu ram monitor",0,"≈1.4 MB","Taskbar မှာ network အမြန်နှုန်း၊ CPU၊ RAM တိုက်ရိုက် ပြပေး","https://github.com/zhongyang219/TrafficMonitor/releases/download/V1.86/TrafficMonitor_V1.86_x64.zip","1.86"],["simplex-chat","chat","SimpleX Chat","simplex chat private messaging encrypted",0,"≈214.3 MB","ဖုန်းနံပါတ်၊ user ID မလိုတဲ့ private messenger","https://github.com/simplex-chat/simplex-chat/releases/download/v7.1.10/simplex-desktop-windows-x86_64.msi","7.1.10"],["rocket-chat","chat","Rocket.Chat","rocket.chat team chat workspace self-hosted",0,"≈113.7 MB","Rocket.Chat workspace များအတွက် team chat client","https://github.com/RocketChat/Rocket.Chat.Electron/releases/download/4.20.0/rocketchat-4.20.0-win-x64.exe","4.20.0"],["geany","developer","Geany","geany code editor ide lightweight programming",0,"≈21.8 MB","IDE feature အခြေခံပါတဲ့ မြန်၊ ပေါ့ပါး code editor","https://download.geany.org/geany-2.0_setup.exe","2.0"],["lite-xl","developer","Lite XL","lite xl text editor code lightweight lua",0,"≈2.2 MB","USB stick မှာ သယ်သွားနိုင်တဲ့ သေး၊ မြန် code editor","https://github.com/lite-xl/lite-xl/releases/download/v2.1.8/lite-xl-v2.1.8-windows-x86_64.zip","2.1.8"],["rawtherapee","graphics","RawTherapee","rawtherapee raw photo editor lightroom alternative",0,"≈45.1 MB","Professional အဆင့် အခမဲ့ RAW ဓာတ်ပုံ developer","https://github.com/RawTherapee/RawTherapee/releases/download/5.13/RawTherapee_5.13_win64_x86_64_release.exe","5.13"],["pinta","graphics","Pinta","pinta paint image editor layers drawing",0,"≈57.9 MB","Layer နဲ့ effect ပါတဲ့ ရိုးရှင်း Paint ပုံစံ editor","https://github.com/PintaProject/Pinta/releases/download/3.1.2/Pinta-x86_64.exe","3.1.2"],["diskgenius-free","it-service","DiskGenius Free","diskgenius partition manager disk clone recovery",0,"≈50.3 MB","Partition manager၊ disk clone နှင့် recovery preview","https://download.eassos.com/DGEng6301909_x64.zip","6.3.0.1909"],["diskcheckup","it-service","PassMark DiskCheckup","diskcheckup passmark smart hdd ssd health monitor",0,"≈4.2 MB","HDD/SSD SMART ကျန်းမာရေးနဲ့ အပူချိန် စောင့်ကြည့်နိုင်","https://www.passmark.com/downloads/diskcheckup.exe","Latest from passmark.com"],["ilovepdf","webapps","iLovePDF","ilovepdf pdf merge split compress convert online",0,"","PDF merge၊ split၊ compress၊ convert online လုပ်နိုင်","https://www.ilovepdf.com/","Online"],["virustotal","webapps","VirusTotal","virustotal scan file url malware antivirus check",0,"","သံသယဖြစ်တဲ့ file/link ကို antivirus အများကြီးနဲ့ scan လုပ်နိုင်","https://www.virustotal.com/gui/home/upload","Online"],["neotech-shortcut-virus-remover","it-service","NeoTech USB Error Fixer","neotech usb error fixer shortcut virus format disk raw write protected drive letter not showing chkdsk usb repair data restore",1,"≈10.6 MB (Software+Note+Video)","USB error အားလုံး တစ်ချက်နှိပ် ပြင် — shortcut virus၊ Format disk၊ Write Protected၊ Drive ","https://drive.google.com/uc?id=1KVvkGOha33pNuyI7MUVdkJZ-7C73Ld9r&export=download&confirm=t","2.0 (NeoTech)"],["neotech-windows-error-fixer","it-service","NeoTech Windows Error Fixer","neotech windows error fixer windows update error internet wifi printer spooler blue screen bsod sfc dism drive error smart temp defender firewall repair",1,"≈10.6 MB (Software+Note+Video)","တစ်ခုတည်းနဲ့ အကုန်ပြီး — Windows + USB error + Shortcut virus အပြတ်ရှင်း (USB+PC)၊ Scan တစ","https://drive.google.com/uc?id=1KVvkGOha33pNuyI7MUVdkJZ-7C73Ld9r&export=download&confirm=t","2.0 (NeoTech)"],["nekoray","vpn","NekoRay","nekoray sing-box vpn proxy subscription",0,"≈39.8 MB","Subscription proxy node တွေအတွက် portable sing-box client","https://github.com/MatsuriDayo/nekoray/releases/download/4.0.1/nekoray-4.0.1-2024-12-12-windows64.zip","4.0.1"],["throne","vpn","Throne","throne nekobox sing-box vpn proxy subscription",0,"≈56.0 MB","NekoBox ပုံစံ ဆက်ခံတဲ့ ခေတ်မီ sing-box GUI client","https://github.com/throneproj/Throne/releases/download/1.4.7/Throne-1.4.7-windows64.zip","1.4.7"],["mullvad-browser","browser","Mullvad Browser","mullvad browser privacy firefox anti tracking",0,"≈105 MB","Tor Project နဲ့ ပူးပေါင်းလုပ်ထားတဲ့ privacy browser၊ account မလို","https://github.com/mullvad/mullvad-browser/releases/download/16.0.4/mullvad-browser-windows-x86_64-16.0.4.exe","16.0.4"],["qutebrowser","browser","qutebrowser","qutebrowser keyboard vim browser lightweight",0,"≈145.4 MB","Vim-style shortcut တွေနဲ့ keyboard ဖြင့် ထိန်းချုပ်တဲ့ browser","https://github.com/qutebrowser/qutebrowser/releases/download/v3.7.0/qutebrowser-3.7.0-amd64.exe","3.7.0"],["qmplay2","media","QMPlay2","qmplay2 video player music youtube downloader",0,"≈29.1 MB","Online feature ပါတဲ့ video နှင့် music player","https://github.com/zaps166/QMPlay2/releases/download/26.12.21/QMPlay2-Win64-26.12.21.exe","26.12.21"],["museeks","media","Museeks","museeks music player mp3 library simple",0,"≈3.1 MB","MP3 library အတွက် ရိုးရှင်း လှပတဲ့ music player","https://github.com/martpie/museeks/releases/download/0.23.4/Museeks_0.23.4_x64-setup.exe","0.23.4"],["pdf-arranger","office","PDF Arranger","pdf arranger merge split rotate pages",0,"≈60.4 MB","PDF page တွေကို မြင်ကွင်းဖြင့် ပေါင်း၊ ခွဲ၊ လှည့်၊ စီစဉ်","https://github.com/pdfarranger/pdfarranger/releases/download/1.14.0/pdfarranger-1.14.0-windows-installer.msi","1.14.0"],["freeplane","office","Freeplane","freeplane mind map planning notes study",0,"≈105.5 MB","စာကျက်၊ စီမံကိန်း၊ ဆိုင်အကြံတွေအတွက် အခမဲ့ mind map","https://github.com/freeplane/freeplane/releases/download/release-1.13.5/Freeplane-Setup-1.13.5.exe","1.13.5"],["file-converter","utilities","File Converter","file converter right click convert image audio video",0,"≈57.7 MB","Explorer မှာ right-click ဖြင့် ပုံ၊ အသံ၊ video ပြောင်း","https://github.com/Tichau/FileConverter/releases/download/v2.2/FileConverter-2.2-x64-setup.msi","2.2"],["altsnap","utilities","AltSnap","altsnap drag window alt move resize linux style",0,"≈0.2 MB","Alt ဖိပြီး window ကို ဘယ်နေရာကမဆို ဆွဲရွှေ့၊ Linux ပုံစံ","https://github.com/RamonUnch/AltSnap/releases/download/1.68/AltSnap1.68-x64-inst.exe","1.68"],["delta-chat","chat","Delta Chat","delta chat messenger email encrypted chatmail",0,"≈137.7 MB","Email ပေါ်မှာ အလုပ်လုပ်တဲ့ messenger၊ ဖုန်းနံပါတ် မလို","https://github.com/deltachat/deltachat-desktop/releases/download/v2.73.1/DeltaChat-2.73.1-Setup.x64.exe","2.73.1"],["session","chat","Session","session messenger private anonymous encrypted",0,"≈122.1 MB","ဖုန်းနံပါတ်၊ email မလိုတဲ့ private messenger","https://github.com/session-foundation/session-desktop/releases/download/v1.19.2/session-desktop-win-x64-1.19.2.exe","1.19.2"],["pulsar","developer","Pulsar","pulsar code editor atom hackable programming",0,"≈179.5 MB","Atom ကို ဆက်ခံတဲ့ hackable code editor","https://github.com/pulsar-edit/pulsar/releases/download/v1.133.1/Windows.Pulsar.Setup.1.133.1.exe","1.133.1"],["beekeeper-studio","developer","Beekeeper Studio","beekeeper studio sql database mysql postgres sqlite",0,"≈269.3 MB","MySQL၊ Postgres၊ SQLite တို့အတွက် သုံးရလွယ် SQL editor","https://github.com/beekeeper-studio/beekeeper-studio/releases/download/v6.3.7/Beekeeper-Studio-Setup-6.3.7.exe","6.3.7"],["pencil2d","graphics","Pencil2D","pencil2d animation hand drawn cartoon 2d",0,"≈68.9 MB","လက်ဆွဲ 2D animation၊ စတင်သူအတွက် ရိုးရှင်း","https://github.com/pencil2d/pencil/releases/download/v0.7.2/pencil2d-win64-v0.7.2.zip","0.7.2"],["opentoonz","graphics","OpenToonz","opentoonz animation studio cartoon ghibli 2d",0,"≈57.0 MB","Professional 2D animation studio software၊ အခမဲ့","https://github.com/opentoonz/opentoonz/releases/download/v1.8.0/OpenToonzSetup.exe","1.8.0"],["wintousb","it-service","Hasleo WinToUSB Free","wintousb windows to go usb portable windows service",0,"≈61.3 MB","USB drive ပေါ် portable Windows တင် (Windows To Go)","https://www.easyuefi.com/wintousb/downloads/WinToUSB_Free.exe","10.9"],["unigetui","it-service","UniGetUI","unigetui winget update software packages manager",0,"≈40.4 MB","Install လုပ်ထားတဲ့ software အားလုံးကို နေရာတစ်ခုတည်းက update","https://github.com/Devolutions/UniGetUI/releases/download/v2027.1.0/UniGetUI.Installer.x64.exe","2027.1.0"],["squoosh","webapps","Squoosh","squoosh compress image resize webp jpg online",0,"","Browser ထဲမှာ ပုံ compress/resize၊ upload မလို","https://squoosh.app/","Web"],["cyberchef","webapps","CyberChef","cyberchef encode decode hash base64 tools online",0,"","Browser ထဲမှာ encode၊ decode၊ hash၊ data ပြောင်း","https://gchq.github.io/CyberChef/","Web"]].map(function(r){return{id:r[0],cat:r[1],name:r[2],keywords:r[3],popular:!!r[4],size:r[5],tagline:{my:r[6],en:r[6]},url:r[7]||'',version:r[8]||''};});
var EMBEDDED_CATEGORIES = [["vpn","VPN နှင့် Internet","VPN & Internet"],["browser","Browser","Browser"],["media","Media Player","Media Player"],["office","Office","Office"],["utilities","Utilities / ကိရိယာများ","Utilities / Tools"],["chat","Chat နှင့် Meeting","Chat & Meeting"],["developer","Developer Tools","Developer Tools"],["graphics","ဓာတ်ပုံနှင့် Design","Photo & Design"],["it-service","IT / Service Tools","IT / Service Tools"],["webapps","Web Apps / အွန်လိုင်းအက်ပ်","Web Apps"]].map(function(r){return{id:r[0],name:{my:r[1],en:r[2]}};});
var EMBEDDED_PRODUCTS = [["Intel Core I3-12100","cpu","Intel",1029000],["Intel Core I5-12400 (Tray)","cpu","Intel",1025000],["Intel Core I5-14400 (14Th Gen)","cpu","Intel",0],["Intel Core Ultra 5 225F (Lga1851)","cpu","Intel",0],["Amd Ryzen 5 7500F (Am5)","cpu","AMD",0],["Amd Ryzen 5 8500G (Am5, Radeon 740M)","cpu","AMD",0],["Amd Ryzen 5 8600G (Am5, Radeon 760M)","cpu","AMD",1266000],["Amd Ryzen 7 8700F (Am5)","cpu","AMD",1110000],["Intel Core Ultra 7 265Kf (Lga1851)","cpu","Intel",0],["Amd Ryzen 7 9800X3D (Am5)","cpu","AMD",2730000],["Asrock H610M-Hvs/M.2 R2.0 (Lga1700, Ddr4)","motherboard","ASRock",0],["Asus Prime H610M-Cs D4 (Lga1700, Ddr4)","motherboard","ASUS",0],["Asus Prime B760M-A Wifi (Lga1700, Ddr5)","motherboard","ASUS",0],["Asus Prime B860M-K-Csm (Lga1851, Ddr5)","motherboard","ASUS",0],["Asus B860M Ayw Gaming Wifi (Lga1851, Ddr5)","motherboard","ASUS",0],["B650M Motherboard (Am5, Ddr5) — Ryzen 7000/8000/9000 အတွက်","motherboard","B650M",0],["Acer 8Gb Ddr4 3200Mhz Desktop Ram","ram","Acer",535000],["Silicon Power 8Gb Ddr4 3200Mhz Desktop Ram","ram","Silicon Power",0],["G.Skill 16Gb Ddr4 3200Mhz Desktop Ram (1×16Gb)","ram","G.SKILL",832000],["Adata Xpg 16Gb Ddr4 Rgb Desktop Ram","ram","ADATA XPG",0],["Teamgroup 16Gb Ddr4 3200Mhz Desktop Ram","ram","TeamGroup",0],["Adata Xpg Lancer Blade 16Gb Ddr5 5600Mhz (2×8Gb)","ram","ADATA XPG",1713000],["Adata Xpg 32Gb Ddr4 Rgb Desktop Ram (2×16Gb)","ram","ADATA XPG",0],["Silicon Power A55 256Gb Sata Ssd","storage","Silicon Power",0],["Acer Fa100 256Gb Nvme Ssd","storage","Acer",0],["Apacer As2280P4 512Gb Nvme Ssd (Gen3)","storage","Apacer",0],["Silicon Power A60 512Gb Nvme Ssd (Gen3)","storage","Silicon Power",0],["Lexar Nm620 512Gb Nvme Ssd","storage","Lexar",0],["Apacer As2280Q4X 1Tb Nvme Ssd (Gen4)","storage","Apacer",1259000],["Adata Legend 900 Pro 1Tb Nvme Ssd (Gen4)","storage","ADATA",1301000],["Lexar Nm790 2Tb Nvme Ssd (Gen4)","storage","Lexar",2350000],["Seagate Barracuda 1Tb Hdd 3.5-Inch (Desktop)","storage","Seagate",0],["Msi Geforce Rtx 5050 8Gb Shadow 2X Oc","gpu","MSI",0],["Asus Dual Geforce Rtx 5060 8Gb Gddr7 Oc","gpu","ASUS",0],["Asus Dual Geforce Rtx 5060 Ti 16Gb Gddr7 Oc","gpu","ASUS",0],["Leadtek Geforce Rtx 5070 Hurricane 12Gb Gddr7","gpu","LeadTek",0],["Ultra Power 650Atx 650W Power Supply","psu","Ultra Power",0],["Thermaltake Smart Bx3 Pro Se 650W 80+ Bronze","psu","Thermaltake",0],["Dragon Power 1000W 80+ Platinum Modular","psu","Dragon Power",0],["Msi Mag A1000Gl 1000W 80+ Gold","psu","MSI",0],["Cooler Master V Sfx Gold 650W Modular","psu","Cooler Master",0],["Golden Field 1076B Atx Case","case","Golden Field",0],["Golden Field Q2B Atx Case","case","Golden Field",0],["Thermaltake Versa H16 Tg Argb Micro Case","case","Thermaltake",0],["Thermaltake View 170 Tg Argb Micro Case","case","Thermaltake",0],["Cooler Master Masterbox Nr200P (Mini-Itx)","case","Cooler Master",0],["Thermaltake View 270 Tg Argb Snow Mid Tower","case","Thermaltake",880000],["Aoc 24B15H2 23.8-Inch Ips Monitor","monitor","AOC",775000],["Aoc 24B15H3 23.8-Inch Ips 120Hz Monitor","monitor","AOC",0],["Benq Gw2480 24-Inch Ips Monitor","monitor","BenQ",0],["Dahua Lm24-B201S 24-Inch Fhd 100Hz Monitor","monitor","Dahua",0],["Asus Va259Hga 24.5-Inch 120Hz Monitor","monitor","ASUS",0],["Benq Gw2791 27-Inch Fhd Ips 100Hz Monitor","monitor","BenQ",1279000],["Msi Mag 276Cxf 27-Inch Curved Gaming Monitor","monitor","MSI",0],["Micropack M105 Wired Optical Mouse","keyboard-mouse","Micropack",30500],["Gadget Max Gi08 Keyboard + Mouse Set (Wired)","keyboard-mouse","Gadget Max",0],["Ugreen Mu006 Wireless Ergonomic Mouse","keyboard-mouse","Ugreen",0],["A4Tech Krs-8520D Keyboard + Mouse Combo (Usb)","keyboard-mouse","A4Tech",0],["A4Tech Fg1010 Wireless Keyboard + Mouse Combo","keyboard-mouse","A4Tech",0],["Logitech Pebble 2 Combo (Keyboard + Mouse)","keyboard-mouse","Logitech",494000],["Razer Blackwidow V3 Mechanical Gaming Keyboard","keyboard-mouse","Razer",0],["Infinix Xbook 14 Neo (Intel Core I3 13Th Gen)","laptop","Infinix",2510000],["Msi Modern 14 (Intel Core I3 13Th Gen)","laptop","MSI",0],["Asus Vivobook 14 X1404Va (I3-1315U, 8Gb, 512Gb Ssd)","laptop","ASUS",3370000],["Lenovo Ideapad Slim 3 (Amd Ryzen 5)","laptop","Lenovo",3420000],["Dell 15 Dc15250 (Intel Core I5 13Th Gen)","laptop","Dell",0],["Lenovo V15 G4 (I5-13420H, 16Gb Ram, 512Gb Ssd)","laptop","Lenovo",0],["Asus Tuf Gaming F16 (I5-14450Hx, Rtx 5050 8Gb)","laptop","ASUS",0],["Power Cable — Uk Plug To Iec C13, 13A (1.5M) 250V Power Cable Cord ကြိုး မီးကြိုး Psu Monitor","cables","Unbranded",0],["Power Cable — Uk Plug To Iec C19, 16A (1.8M) 250V Power Cable Cord ကြိုး C19 Server","cables","Unbranded",0],["Printer Cable Usb (1.5M) Printer Cable Usb ကြိုး","cables","Unbranded",23000],["Belkin High Speed Hdmi Cable (2M) Hdmi Cable ကြိုး Monitor Tv","cables","Belkin",50000],["Belkin Hdmi Cable Gold-Plated (5M) Hdmi Cable ကြိုး 5M","cables","Belkin",99000],["Ugreen Hd171 Hdmi 2.1 8K Cable (2M) Hdmi 2.1 8K Cable ကြိုး Gaming","cables","UGREEN",111000],["Hdmi Cable (20M) Hdmi Cable 20M ကြိုး ရှည်","cables","Unbranded",80000],["J5Create Jdc42 4K Displayport Cable (1.8M) Displayport Dp Cable ကြိုး Monitor","cables","j5create",63000],["Type-C To Hdmi 4K Cable (Dm Chb024) Type C Usb C Hdmi Adapter Cable","cables","Unbranded",62000],["Hdmi To Vga Adapter Hdmi Vga Adapter Converter","cables","Unbranded",51000],["Utp Cat6 Lan Cable Patch Cord (20M) Lan Cat6 Network Cable ကြိုး Ethernet","cables","Unbranded",52000],["Sata To Usb 3.0 Adapter Cable Sata Usb Adapter Cable Hdd Ssd","cables","Unbranded",22000],["Cooler Master Hyper T20 Cpu Air Cooler Cpu Cooler Air Fan","cooling","Cooler Master",0],["Cooler Master A71C Argb Cpu Air Cooler Cpu Cooler Argb Fan","cooling","Cooler Master",0],["Jonsbo Cr-1400 Cpu Heatsink Cooler Cpu Cooler Heatsink Fan","cooling","Jonsbo",0],["Thermaltake T400 Cpu Air Cooler Cpu Cooler Fan","cooling","Thermaltake",0],["Gamdias Aura Gl240 V2 Black 240Mm Liquid Cooler Liquid Cooler Aio 240 Water","cooling","Gamdias",397000],["Gamdias Aura Gl360 V2 Black 360Mm Liquid Cooler Liquid Cooler Aio 360 Water","cooling","Gamdias",467000],["Cooler Master Masterliquid Ml240P Mirage 240Mm Liquid Cooler Aio 240","cooling","Cooler Master",0],["Coolmoon Mirrormoon Argb Case Fan 120Mm Case Fan Argb Rgb ပန်ကာ","cooling","COOLMOON",0],["Cooler Master Cryofuze 5 Thermal Paste Thermal Paste Cpu ဆေး","cooling","Cooler Master",86000],["Thermalright Tf8 Thermal Paste 1.2G Thermal Paste Cpu","cooling","Thermalright",0],["Cycle Power Ups 650Va (1 Year Warranty) Ups 650Va မီးပျက် Backup","ups","Cycle Power",0],["Ultra Power 650Va Ups (Utpups-65085F) Ups 650Va Backup","ups","Ultra Power",475000],["Santak Rs850 Line-Interactive Ups 480W Ups Santak Backup","ups","SANTAK",614000],["Cycle Power Ups 1250Va (1 Year Warranty) Ups 1250Va Backup Gaming","ups","Cycle Power",750000],["Owl G1200 Pro 1200Va / 720W Ups Ups 1200Va Backup","ups","OWL",775000],["Obest 1250Va Ups Ups 1250Va Backup","ups","OBEST",799000],["Santak Rs 1200 Ups 1200Va / 600W Ups 1200Va Santak","ups","SANTAK",853000],["Fantech Hq54 Gaming Headset Headset နားကြပ် Gaming","audio","Fantech",80000],["Fantech Hg25 Gaming Headset Headset နားကြပ်","audio","Fantech",130000],["Fantech Mh88 Gaming Headset Headset နားကြပ်","audio","Fantech",140000],["Fantech Whg04 Wireless Gaming Headset Wireless Headset နားကြပ်","audio","Fantech",240000],["Fantech Gs203 Desktop Speaker Speaker စပီကာ","audio","Fantech",0],["Fantech Gs205 Desktop Speaker Speaker စပီကာ Rgb","audio","Fantech",92500],["Fantech C30 2K Webcam Webcam Camera Zoom Meeting","audio","Fantech",210000],["Fantech Mcx04 Streaming Microphone Microphone Mic Streaming","audio","Fantech",270000],["Tp-Link Archer T2U Nano Ac600 Usb Wifi Adapter Wifi Adapter Usb Dongle","networking","TP-Link",0],["Tp-Link Tl-Wn727N 150Mbps Usb Wifi Adapter Wifi Adapter Usb","networking","TP-Link",0],["Tp-Link Archer Tx20U Ax1800 Wifi 6 Usb Adapter Wifi 6 Adapter Usb Gaming","networking","TP-Link",220000],["Tp-Link Tl-Wr844N 300Mbps Wifi Router Router Wifi","networking","TP-Link",230000],["Tp-Link Tl-Sg105E 5-Port Gigabit Switch Switch Gigabit Lan","networking","TP-Link",230000],["Tp-Link Tl-Wa850Re 300Mbps Wifi Range Extender Wifi Extender Repeater","networking","TP-Link",250000],["Tp-Link Tl-Mr101 4G Lte Wifi Router 4G Router Sim Wifi","networking","TP-Link",383000],["Tp-Link Archer Ax53 Ax3000 Wifi 6 Router Wifi 6 Router Ax3000","networking","TP-Link",650000],["Tp-Link Ue300C Type-C To Rj45 Gigabit Adapter Type C Lan Ethernet Adapter","networking","TP-Link",195000],["Kingston 64Gb Usb Flash Drive Flash Drive Usb Stick 64Gb","external","Kingston",55000],["Sandisk Ultra Curve 64Gb Usb 3.2 Flash Drive Flash Drive Sandisk 64Gb Usb","external","SanDisk",0],["Kingston 128Gb Usb Flash Drive Flash Drive 128Gb Usb","external","Kingston",95000],["Lexar Jumpdrive P30 128Gb Usb 3.2 Flash Drive Flash Drive Lexar 128Gb","external","Lexar",250000],["2.5-Inch Sata Hdd / Ssd External Case External Case Enclosure Hdd Ssd","external","Unbranded",20000],["M.2 Ssd External Case (Nvme / Ngff Dual Protocol) M.2 Enclosure External Case Nvme","external","Unbranded",0],["Orico Dual Protocol M.2 Ssd Enclosure (Tcm2M-C3) Orico M.2 Enclosure","external","ORICO",144000],["Hdd Caddy For Laptop Dvd Bay Hdd Caddy Laptop Dvd","external","Unbranded",0],["Seagate One Touch 1Tb External Hard Drive External Hdd 1Tb Hard Drive","external","Seagate",696000],["Seagate One Touch 2Tb External Hard Drive External Hdd 2Tb Hard Drive","external","Seagate",923000],["Canon Pixma E410 All-In-One Printer Printer Canon Print Scan Copy","printer","Canon",630000],["Canon Pixma E3170 All-In-One Printer Printer Canon Wifi","printer","Canon",670000],["Canon Pixma G2010 Ink Tank All-In-One Printer Printer Ink Tank Canon","printer","Canon",1000000],["Epson Ecotank L3250 Wifi All-In-One Ink Tank Printer Printer Epson Ecotank Wifi","printer","Epson",0],["Epson Ecotank L3350 Wifi All-In-One Ink Tank Printer Printer Epson Ecotank","printer","Epson",1040000],["Canon Imageclass Lbp6030 Laser Printer Laser Printer Canon","printer","Canon",990000],["Epson Ecotank L8050 6-Colour Photo Ink Tank Printer Photo Printer Epson 6 Colour","printer","Epson",2007500],["Dell 65W Laptop Adapter / Charger Laptop Charger Adapter အားသွင်းကြိုး Dell","laptop-accessories","Dell",85000],["Hp 65W Laptop Adapter / Charger Laptop Charger Adapter Hp","laptop-accessories","HP",85000],["Lenovo 65W Type-C Laptop Adapter / Charger Laptop Charger Type C Lenovo","laptop-accessories","Lenovo",95000],["Asus 65W Original Laptop Adapter / Charger Laptop Charger Asus","laptop-accessories","ASUS",0],["Lenovo Gaming 230W Original Adapter / Charger Gaming Laptop Charger 230W","laptop-accessories","Lenovo",250000],["Fantech Nc21 Laptop Cooling Pad Cooling Pad Laptop Fan","laptop-accessories","Fantech",0],["Cooler Master Notepal U2 Plus Laptop Cooling Pad Cooling Pad Laptop","laptop-accessories","Cooler Master",0],["Cooler Master Notepal U3 Plus Laptop Cooling Pad Cooling Pad Laptop 3 Fan","laptop-accessories","Cooler Master",0],["Laptop Messenger Bag (Black) Laptop Bag အိတ်","laptop-accessories","Unbranded",18000],["Myanmar Font Keyboard Sticker Myanmar Sticker Keyboard မြန်မာ","laptop-accessories","Unbranded",0],["Mousepad — Plain Black Mousepad Mouse Pad","accessories","Unbranded",3000],["Type-C To Usb Hub Usb Hub Type C","accessories","Unbranded",12000],["Orico Usb Bluetooth 4.0 Adapter (Bta-403) Bluetooth Adapter Usb","accessories","ORICO",33000],["Signo Hb-157 4-Port Usb 2.0 Hub Usb Hub 4 Port","accessories","SIGNO",57000],["Orico 5-Port Usb-C Hub (Bhc1) Usb C Hub Orico","accessories","ORICO",84000],["Fantech Hc051 Neralink 5-In-1 Usb-C Hub Usb C Hub Hdmi Ethernet","accessories","Fantech",0],["Cr2032 Cmos Battery Cmos Battery Cr2032 Motherboard","accessories","Sony",4000],["Fantech Wgp16 Wireless Game Controller Controller Gamepad Gaming","accessories","Fantech",260000],["Fantech Wgp18 Wireless Controller With Charging Dock Controller Gamepad Dock","accessories","Fantech",0]];
/* Embedded video snapshot (2026-12-24, 18 videos from index.html VIDEOS):
   [id,cat,episode,date,titleMy,titleEn,keywords,youtubeId,durationMy].
   Regenerate daily with catalog/products snapshots. */
var EMBEDDED_VIDEOS = [["motherboard-repair-ep01","motherboard-repair-video",1,"2026-12-21","အပိုင်း ၁ — Motherboard အခြေခံနှင့် အစိတ်အပိုင်းများ","Episode 1 — Motherboard Basics and Components","motherboard repair episode episode 1 — motherboard basics and components အပိုင်း ၁ — motherboard အခြေခံနှင့် အစိတ်အပိုင်းများ","","၅ မိနစ်"],["motherboard-repair-ep02","motherboard-repair-video",2,"2026-12-21","အပိုင်း ၂ — Multimeter သုံးနည်း အသေးစိတ်","Episode 2 — How to Use a Multimeter, in Detail","motherboard repair episode episode 2 — how to use a multimeter, in detail အပိုင်း ၂ — multimeter သုံးနည်း အသေးစိတ်","","၅ မိနစ်"],["motherboard-repair-ep03","motherboard-repair-video",3,"2026-12-22","အပိုင်း ၃ — Power မလာတဲ့ Board စစ်နည်း (Computer Motherboard Repair Video)","Episode 3 — Diagnosing a Board With No Power","motherboard repair episode episode 3 — diagnosing a board with no power အပိုင်း ၃ — power မလာတဲ့ board စစ်နည်း (computer motherboard repair video)","","၅ မိနစ်"],["motherboard-repair-ep04","motherboard-repair-video",4,"2026-12-22","အပိုင်း ၄ — Short Circuit ရှာနည်း","Episode 4 — Finding Short Circuits","motherboard repair episode episode 4 — finding short circuits အပိုင်း ၄ — short circuit ရှာနည်း","","၅ မိနစ်"],["computer-a-plus-ep01","computer-a-plus-video",1,"2026-12-22","Computer A+ အပိုင်း ၁ — Computer တစ်လုံး ဘယ်လိုအလုပ်လုပ်သလဲ","Computer A+ Episode 1 — How a Computer Works","computer a+ a plus episode computer a+ episode 1 — how a computer works computer a+ အပိုင်း ၁ — computer တစ်လုံး ဘယ်လိုအလုပ်လုပ်သလဲ","er7lKly9u4c","၉ မိနစ် ၄၈ စက္ကန့်"],["computer-a-plus-ep02","computer-a-plus-video",2,"2026-12-22","Computer A+ အပိုင်း ၂ — Motherboard အစိတ်အပိုင်းများ အသေးစိတ်","Computer A+ Episode 2 — Motherboard Components in Detail","computer a+ a plus episode computer a+ episode 2 — motherboard components in detail computer a+ အပိုင်း ၂ — motherboard အစိတ်အပိုင်းများ အသေးစိတ်","cpsGI84nVn0","၁၀ မိနစ် ၄၆ စက္ကန့်"],["computer-a-plus-ep03","computer-a-plus-video",3,"2026-12-23","Computer A+ အပိုင်း ၃ — CPU နှင့် Cooling — Processor ရွေးနည်း၊ အပူထိန်းနည်း","Computer A+ Episode 3 — CPU and Cooling","computer a+ a plus episode computer a+ episode 3 — cpu and cooling computer a+ အပိုင်း ၃ — cpu နှင့် cooling — processor ရွေးနည်း၊ အပူထိန်းနည်း","sMxjeiE3kSQ","၉ မိနစ် ၂၅ စက္ကန့်"],["computer-a-plus-ep04","computer-a-plus-video",4,"2026-12-23","Computer A+ အပိုင်း ၄ — RAM — Memory ရွေးနည်း၊ တပ်နည်း၊ ပြဿနာဖြေရှင်းနည်း","Computer A+ Episode 4 — RAM / Memory","computer a+ a plus episode computer a+ episode 4 — ram / memory computer a+ အပိုင်း ၄ — ram — memory ရွေးနည်း၊ တပ်နည်း၊ ပြဿနာဖြေရှင်းနည်း","Sf0TUJUy4qg","၆ မိနစ် ၂၆ စက္ကန့်"],["computer-a-plus-ep05","computer-a-plus-video",5,"2026-12-23","Computer A+ အပိုင်း ၅ — Storage SSD/HDD — ရွေးနည်း၊ တပ်နည်း၊ Data မပျက်အောင် ထိန်းနည်း","Computer A+ Episode 5 — Storage SSD/HDD","computer a+ a plus episode computer a+ episode 5 — storage ssd/hdd computer a+ အပိုင်း ၅ — storage ssd/hdd — ရွေးနည်း၊ တပ်နည်း၊ data မပျက်အောင် ထိန်းနည်း","LwWJVGufnZ4","၁၀ မိနစ် ၄ စက္ကန့်"],["computer-a-plus-ep06","computer-a-plus-video",6,"2026-12-23","Computer A+ အပိုင်း ၆ — Power Supply (PSU) နှင့် လျှပ်စစ်လုံခြုံရေး — Watt ရွေးနည်း၊ စစ်နည်း","Computer A+ Episode 6 — Power Supply (PSU) and Electrical Safety","computer a+ a plus episode computer a+ episode 6 — power supply (psu) and electrical safety computer a+ အပိုင်း ၆ — power supply (psu) နှင့် လျှပ်စစ်လုံခြုံရေး — watt ရွေးနည်း၊ စစ်နည်း","93tU5_sH9kM","၇ မိနစ် ၃၉ စက္ကန့်"],["computer-a-plus-ep07","computer-a-plus-video",7,"2026-12-23","Computer A+ အပိုင်း ၇ — Graphics Card (GPU) နှင့် Display — ရွေးနည်း၊ တပ်နည်း၊ ပုံမပေါ်တဲ့ ပြဿနာ ဖြေရှင်းနည်း","Computer A+ Episode 7 — Graphics Card (GPU) and Display","computer a+ a plus episode computer a+ episode 7 — graphics card (gpu) and display computer a+ အပိုင်း ၇ — graphics card (gpu) နှင့် display — ရွေးနည်း၊ တပ်နည်း၊ ပုံမပေါ်တဲ့ ပြဿနာ ဖြေရှင်းနည်း","hJ6jsDbs2Kw","၇ မိနစ် ၄၄ စက္ကန့်"],["computer-a-plus-ep08","computer-a-plus-video",8,"2026-12-23","Computer A+ အပိုင်း ၈ — Motherboard နှင့် BIOS/UEFI — Setting ချိန်နည်း၊ Boot ပြဿနာ ဖြေရှင်းနည်း","Computer A+ Episode 8 — Motherboard and BIOS/UEFI","computer a+ a plus episode computer a+ episode 8 — motherboard and bios/uefi computer a+ အပိုင်း ၈ — motherboard နှင့် bios/uefi — setting ချိန်နည်း၊ boot ပြဿနာ ဖြေရှင်းနည်း","qugxTUb8lb8","၆ မိနစ် ၁၇ စက္ကန့်"],["computer-a-plus-ep09","computer-a-plus-video",9,"2026-12-23","Computer A+ အပိုင်း ၉ — Windows တင်နည်း အဆင့်ဆင့် — Bootable USB၊ Partition၊ Driver","Computer A+ Episode 9 — Installing Windows Step by Step","computer a+ a plus episode computer a+ episode 9 — installing windows step by step computer a+ အပိုင်း ၉ — windows တင်နည်း အဆင့်ဆင့် — bootable usb၊ partition၊ driver","OpY1Jc5Y-Gg","၈ မိနစ် ၂ စက္ကန့်"],["computer-a-plus-ep10","computer-a-plus-video",10,"2026-12-23","Computer A+ အပိုင်း ၁၀ — Windows ပြဿနာ ဖြေရှင်းနည်း — Blue Screen၊ စက်လေးတာ၊ Virus","Computer A+ Episode 10 — Windows Troubleshooting, Blue Screen","computer a+ a plus episode computer a+ episode 10 — windows troubleshooting, blue screen computer a+ အပိုင်း ၁၀ — windows ပြဿနာ ဖြေရှင်းနည်း — blue screen၊ စက်လေးတာ၊ virus","Qm0faV3Mzuw","၇ မိနစ် ၅၇ စက္ကန့်"],["computer-a-plus-ep11","computer-a-plus-video",11,"2026-12-24","Computer A+ အပိုင်း ၁၁ — Laptop ရွေးနည်း၊ Battery နှင့် ထိန်းသိမ်းနည်း","Computer A+ Episode 11 — Choosing and Maintaining a Laptop","computer a+ a plus episode computer a+ episode 11 — choosing and maintaining a laptop computer a+ အပိုင်း ၁၁ — laptop ရွေးနည်း၊ battery နှင့် ထိန်းသိမ်းနည်း","y8R8OeTduiw","၇ မိနစ် ၄၈ စက္ကန့်"],["motherboard-repair-ep05","motherboard-repair-video",5,"2026-12-22","အပိုင်း ၅ — MOSFET တိုင်းနည်း နှင့် လဲနည်း (Computer Motherboard Repair Video)","Episode 5 — Testing and Replacing MOSFETs","motherboard repair episode episode 5 — testing and replacing mosfets အပိုင်း ၅ — mosfet တိုင်းနည်း နှင့် လဲနည်း (computer motherboard repair video)","","၅ မိနစ်"],["motherboard-repair-learn-lesson01","motherboard-repair-learn",1,"2026-12-23","Lesson 1 — Motherboard အခြေခံနှင့် Power လမ်းကြောင်း (Motherboard Repair Learn)","Lesson 1 — Motherboard Basics and the Power Path","motherboard repair learn lesson lesson 1 — motherboard basics and the power path lesson 1 — motherboard အခြေခံနှင့် power လမ်းကြောင်း (motherboard repair learn)","M6RBom2B8EA","8 မိနစ်"],["motherboard-repair-learn-lesson02","motherboard-repair-learn",2,"2026-12-23","Lesson 2 — Multimeter သုံးနည်း အသေးစိတ် (Motherboard Repair Learn)","Lesson 2 — Using a Multimeter in Detail","motherboard repair learn lesson lesson 2 — using a multimeter in detail lesson 2 — multimeter သုံးနည်း အသေးစိတ် (motherboard repair learn)","8s7VnRGIBp4","8 မိနစ်"]].map(function(r){return{id:r[0],cat:r[1],episode:r[2],date:r[3],title:{my:r[4],en:r[5]},keywords:r[6],youtubeId:r[7],duration:r[8]};});
function catalogApps() {
  try { if (typeof APPS !== 'undefined' && APPS && APPS.length) return APPS; } catch (e) {}
  try { if (typeof window !== 'undefined' && window.APPS && window.APPS.length) return window.APPS; } catch (e) {}
  return EMBEDDED_APPS;
}
function catalogCategories() {
  try { if (typeof CATEGORIES !== 'undefined' && CATEGORIES && CATEGORIES.length) return CATEGORIES; } catch (e) {}
  try { if (typeof window !== 'undefined' && window.CATEGORIES && window.CATEGORIES.length) return window.CATEGORIES; } catch (e) {}
  return EMBEDDED_CATEGORIES;
}
/* Well-known paid/other names -> free legitimate alternatives in catalog */
var ALIASES = {
  'vs code': 'visual studio code vscode', 'vscode': 'visual studio code vscode',
  'photoshop': 'gimp krita photo editor', 'illustrator': 'inkscape vector design',
  'premiere': 'shotcut kdenlive capcut video editor', 'after effects': 'blender shotcut video',
  'idm': 'free download manager xdm jdownloader downloader',
  'internet download manager': 'free download manager xdm jdownloader',
  'winrar': '7-zip peazip bandizip archive', 'utorrent': 'qbittorrent torrent',
  'microsoft word': 'libreoffice wps office word document',
  'microsoft excel': 'libreoffice wps office excel spreadsheet',
  'microsoft powerpoint': 'libreoffice wps office presentation',
  'word': 'libreoffice wps office document', 'excel': 'libreoffice wps office spreadsheet',
  'powerpoint': 'libreoffice wps office presentation',
  'skype': 'zoom teams signal meeting chat', 'google meet': 'zoom teams meeting',
  'adobe reader': 'acrobat reader foxit sumatra pdf', 'acrobat': 'acrobat reader pdf24 pdf',
  'notepad++': 'notepadplusplus notepad text editor',
  'chrome': 'google chrome browser', 'firefox': 'mozilla firefox browser',
  'edge': 'microsoft edge browser', 'sumatra': 'sumatra pdf reader',
  '7zip': '7-zip archive zip', 'obs': 'obs studio screen recorder',
  'jdk': 'temurin jdk java developer', 'java': 'temurin jdk java',
  'node': 'node.js nodejs javascript', 'nodejs': 'node.js nodejs',
  'telegram': 'telegram desktop chat', 'whatsapp': 'whatsapp chat',
  'youtube': 'youtube video', 'facebook': 'facebook social', 'tiktok': 'tiktok video'
};
function exactAppMatch(q, apps) {
  var best = null, bestScore = 0;
  (apps || []).forEach(function (a) {
    var meta = appMeta(a), name = meta.name, idSpaced = meta.idSpaced;
    var idFlat = meta.idFlat;
    var score = 0;
    if (name.length >= 3 && (' ' + q + ' ').indexOf(' ' + name + ' ') !== -1) score = 100 + name.length;
    else if (idSpaced.length >= 3 && (' ' + q + ' ').indexOf(' ' + idSpaced + ' ') !== -1) score = 90 + idSpaced.length;
    /* train300k: name glued to Burmese ('GPU-Zရှာပေး') still exact */
    else if ((name.length >= 6 || name.indexOf('-') !== -1) && q.indexOf(name) !== -1) score = 88 + name.length;
    else if (idSpaced.length >= 4 && containsBounded(q, idSpaced)) score = 85 + idSpaced.length;
    else if (idFlat.length >= 5 && containsBounded(q.replace(/-/g, ''), idFlat)) score = 80;
    else {
      var toks = meta.toks;
      if (toks.length >= 2 && toks.every(function (t) { return q.indexOf(t) !== -1; })) score = 70 + toks.length;
    }
    if (score > bestScore) { bestScore = score; best = a; }
  });
  return bestScore >= 70 ? best : null;
}
function categoryReply(q, lang, apps, cats) {
  var CAT_KEYS = [
    ['vpn', ['vpn', 'ဗီပီအန်']], ['browser', ['browser', 'ဘရောက်ဆာ']],
    ['media', ['media player', 'media software', 'မီဒီယာ', 'video software', 'ဗီဒီယို software']],
    ['office', ['office software', 'office app', 'ရုံးသုံး software', 'ရုံးသုံး app', 'စာရိုက် software', 'document software']],
    ['it-service', ['it-service', 'it service tools', 'service tools', 'ပြင်ဆင်ရေး tools', 'it tools', 'ပြင်ဆင်ရေး software', 'error fixer software']],
    ['chat', ['chat software', 'chat app', 'meeting software', 'စကားပြော software', 'စကားပြော app', 'message software', 'video call app']],
    ['developer', ['developer software', 'developer tools', 'programming software', 'code software', 'ပရိုဂရမ် software', 'developer app']],
    ['graphics', ['graphics software', 'design software', 'ဓာတ်ပုံ design', 'graphics app', 'design app', 'ပုံပြင် software']],
    ['utilities', ['utilities', 'utility software', 'ကိရိယာ software', 'utility app', 'အသုံးဝင် software']],
    ['webapps', ['webapps', 'web apps', 'website app', 'web app', 'online tools', 'online software']]
  ];
  if (has(q, ['photoshop','premiere','microsoft office','microsoft word','microsoft excel','winrar','illustrator','after effects','autocad'])) return null;
  if (!has(q, ['software', 'ဆော့ဖ်ဝဲ', 'app', 'tools', 'တွေ', 'အမျိုးအစား', 'category', 'ပြပါ', 'ကြည့်ချင်', 'ရှိလား', 'ပေး', 'လိုချင်', 'download', 'အခမဲ့', 'ရှာ', 'ကြည့်ရန်'])) return null;
  for (var i = 0; i < CAT_KEYS.length; i++) {
    if (has(q, CAT_KEYS[i][1])) {
      var catId = CAT_KEYS[i][0];
      var inCat = (apps || []).filter(function (a) { return a.cat === catId; });
      if (!inCat.length) return null;
      var sorted = inCat.slice().sort(function (a, b) { return (b.popular ? 1 : 0) - (a.popular ? 1 : 0); });
      var cards = cardsOf(sorted.slice(0, 5), lang);
      var cat = (cats || []).filter(function (c) { return c.id === catId; })[0];
      var catName = cat && cat.name ? (lang === 'en' ? cat.name.en : cat.name.my) : catId;
      return reply('category-apps', pick(lang,
        catName + ' အမျိုးအစားထဲမှာ Software ' + inCat.length + ' ခု ရှိပါတယ်နော် 📂 အသုံးများတာလေးတွေ အရင် ပြထားပါတယ်၊ အကုန်ကြည့်ချင်ရင် ခလုတ် နှိပ်ပါနော်။',
        'There are ' + inCat.length + ' apps in ' + catName + ' 📂 Popular ones first; tap the button to see all.'),
        { cards: cards, lastResults: cards, buttons: [btnRoute(catName + ' အားလုံး ကြည့်ရန်', '#/software/' + catId)], chips: CHIPS });
    }
  }
  return null;
}

/* Exact catalog app asked by name -> card + contextual answer, never hijacked
   by generic recommend/troubleshoot/location/capabilities intents. */
var GENERIC_SINGLE_NAMES = ['everything','signal','element','opera','brave','zoom','git','python','steam','discord','slack','viber','gmail','facebook','youtube','tiktok','messenger','whatsapp'];
function appInfoReply(app, q, lang, apps, raw) {
  var results = searchApps(apps, raw, 5);
  if (!results.some(function (a) { return a.id === app.id; })) results = [app].concat(results);
  else results.sort(function (a, b) { return (b.id === app.id) - (a.id === app.id); });
  var cards = cardsOf(results.slice(0, 5), lang);
  var tag = ((app.tagline || {}).my || '');
  var text;
  if (has(q, ['size', 'ဘယ်လောက်ကြီး', 'mb ဘယ်လောက်', 'file size', 'အရွယ်အစား']))
    text = pick(lang, app.name + ' ရဲ့ File Size က ' + (app.size || 'အသေးစိတ် စာမျက်နှာမှာ ကြည့်ပါနော်') + ' ပါနော် 📦 Download ဆွဲဖို့ အောက်က Card နှိပ်ပါနော်။',
      app.name + ' file size is ' + (app.size || 'shown on its detail page') + ' 📦 Tap the card below to download.');
  else if (has(q, ['free', 'အခမဲ့', 'ဈေး', 'price', 'ပိုက်ဆံ', 'ကျပ်']))
    text = pick(lang, app.name + ' က အခမဲ့ တရားဝင် Software ပါနော် ✅ Download ဆွဲတာ ပိုက်ဆံ မပေးရပါဘူး။ အောက်က Card ကနေ ဆွဲလိုက်ပါနော်။',
      app.name + ' is free, legitimate software ✅ No payment to download. Tap the card below.');
  else if (has(q, ['ဘယ်လိုသုံး', 'သုံးနည်း', 'how to use', 'install', 'တပ်နည်း', 'ဘယ်လိုတပ်']))
    text = pick(lang, app.name + ' သုံး/တပ်နည်းကို အသေးစိတ် စာမျက်နှာမှာ မြန်မာလို အဆင့်ဆင့် ရေးထားပါတယ်နော် 📖' + (tag ? '\n' + tag : '') + '\nအောက်က Card နှိပ်ပြီး ဖတ်ကြည့်ပါနော်။',
      'The Burmese step-by-step guide for ' + app.name + ' is on its detail page 📖 Tap the card below.');
  else if (has(q, ['version', 'update ရှိ', 'နောက်ဆုံးဗားရှင်း']))
    text = pick(lang, app.name + ' ရဲ့ လက်ရှိဗားရှင်းနဲ့ Download ကို အသေးစိတ် စာမျက်နှာမှာ ကြည့်နိုင်ပါတယ်နော် 🔄 အောက်က Card နှိပ်ပါနော်။',
      'See the current version and download for ' + app.name + ' on its detail page 🔄 Tap the card below.');
  else if (has(q, ['ကောင်းလား', 'ကောင်းသလား', 'အဆင်ပြေလား', 'သုံးလို့ကောင်း']))
    text = pick(lang, app.name + ' က အသုံးများပြီး အဆင်ပြေပါတယ်နော် ⭐' + (tag ? ' ' + tag : '') + ' အခမဲ့မို့ စမ်းသုံးကြည့်ပါနော်။',
      app.name + ' is popular and works well ⭐ It is free, so try it.');
  else if (has(q, ['ဆိုတာ ဘာလဲ', 'အကြောင်း', 'what is', 'ဘာလုပ်တဲ့']))
    text = pick(lang, app.name + (tag ? ' — ' + tag : '') + ' ပါနော် 😊 အသေးစိတ်နဲ့ Download က အောက်က Card မှာပါနော်။',
      app.name + (tag ? ' — ' + tag : '') + ' 😊 Details and download are in the card below.');
  else if (has(q, ['windows', 'pc အတွက်', 'computer အတွက်', 'ရလား', 'ရှိလား', 'ဆိုင်မှာရှိ']))
    text = pick(lang, 'ဟုတ်ကဲ့၊ ' + app.name + ' ရှိပါတယ်နော် ✅ Windows Computer အတွက် အခမဲ့ Download ဆွဲနိုင်ပါတယ်။ အောက်က Card နှိပ်ပါနော်။',
      'Yes, we have ' + app.name + ' ✅ Free download for Windows. Tap the card below.');
  else
    text = pick(lang, 'ရှာတွေ့တာလေးတွေပါနော် 🔍 ' + app.name + ' ကို အရင် ပြထားပါတယ်။ နှိပ်ပြီး အသေးစိတ် ကြည့် / Download လုပ်နိုင်ပါတယ်။',
      'Here is what I found 🔍 ' + app.name + ' is first. Tap for details and download.');
  return reply('software-search', text, { cards: cards, lastResults: cards,
    chips: ['ပထမတစ်ခု ဖွင့်ပေးပါ', 'အသုံးများဆုံး Software'] });
}

var FUZZY_GENERIC = ['software','download','browser','driver','office','font','music','video','photo','chat','meeting','remote','backup','security','system','image','email','cloud','game','design','vector','player','editor','manager','tools','utility','windows','computer','laptop','printer','keyboard','screen','record','convert','search','client','desktop','connect','tuning','format','level','origin','installer','uninstaller','link','free','want','show','open','menu','please','thank','hello','price','cost','size','good','best','what','where','when','help','need','like','make','draw','image','picture','page','home','work','play','read','file','data','user','plus','pro','max','mini','lite','dark','light','fast','easy','safe','full','real','true','main','core','base','test','demo','beta','alpha','version','update','latest','new','old','top','all','any','how','can','you','the','and','for','with','from','this','that','have','get','give','send','tell','know','about','there','here'];
function fuzzyAppMatch(q, apps) {
  var tokens = q.split(/[^a-z0-9]+/).filter(function (t) {
    return t.length >= 4 && FUZZY_GENERIC.indexOf(t) === -1 && STOP.indexOf(t) === -1;
  });
  if (!tokens.length) return null;
  var best = null, bestScore = 0;
  (apps || []).forEach(function (a) {
    var words = appMeta(a).words.concat(String(a.id || '').split('-'));
    tokens.forEach(function (t) {
      words.forEach(function (w) {
        if (w.length < 4 || Math.abs(w.length - t.length) > 2) return;
        var d = lev(t, w);
        var score = d === 1 ? 90 + t.length : (d === 2 && t.length >= 8 ? 80 + t.length : 0);
        if (score > bestScore) { bestScore = score; best = a; }
      });
    });
  });
  return bestScore >= 85 ? best : null;
}

/* ---------------- product assistant + session memory ----------------
   EMBEDDED_PRODUCTS snapshot extracted 2026-12-24 from index.html
   Products cards (150 products, 77 with price; prices shown on site
   sourced ICT.com.mm 20 Dec 2026). Prices/availability can change —
   always caveat and direct to shop to confirm. NEVER invent stock.
   Privacy: website AI has NO access to POS sales/customer/accounting/
   stock-cost/employee data and must never claim otherwise. */
function fmtKs(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function parseBudgetKs(q) {
  q = String(q).replace(/[၀-၉]/g, function (d) { return '၀၁၂၃၄၅၆၇၈၉'.indexOf(d); });
  var m = q.match(/([0-9]+(?:\.[0-9]+)?)\s*(?:သိန်း|lakh|lakhs)/);
  if (m) return Math.round(parseFloat(m[1]) * 100000);
  m = q.match(/([0-9][0-9,]{4,})\s*(?:ကျပ်|ks|kyat)?/);
  if (m && has(q, ['အောက်', 'budget', 'ဘတ်ဂျက်', 'under', 'below', 'အတွင်း', 'ထက် မကျော်']))
    return parseInt(m[1].replace(/,/g, ''), 10);
  return null;
}
function detectMemory(q, prev) {
  var mem = {};
  if (prev) for (var k in prev) mem[k] = prev[k];
  var b = parseBudgetKs(q);
  if (b) mem.budgetKs = b;
  if (has(q, ['gaming', 'ဂိမ်း'])) mem.use = 'gaming';
  else if (has(q, ['video edit', 'ဗီဒီယို တည်းဖြတ်', 'edit လုပ်'])) mem.use = 'video-edit';
  else if (has(q, ['ရုံးသုံး', 'office'])) mem.use = 'office';
  else if (has(q, ['ကျောင်းသုံး', 'student', 'ကျောင်းသား'])) mem.use = 'student';
  if (has(q, ['အတိုချုံး', 'အတိုပဲ', 'တိုတိုပဲ', 'short answer', 'briefly'])) mem.length = 'short';
  if (has(q, ['အသေးစိတ်', 'အကျယ်တဝင့်', 'detailed', 'in detail', 'step by step', 'အဆင့်ဆင့်'])) mem.length = 'long';
  return mem;
}
function searchProducts(query, budgetKs, limit) {
  var q = norm(query);
  var toks = q.split(/[^a-z0-9]+/).filter(function (t) {
    return t.length >= 2 && ['product', 'products', 'price', 'under', 'below', 'budget'].indexOf(t) === -1;
  });
  var scored = [];
  EMBEDDED_PRODUCTS.forEach(function (p) {
    var name = norm(p[0]), score = 0;
    toks.forEach(function (t) {
      if (name.indexOf(t) !== -1) score += t.length >= 4 ? 30 : 15;
      else if (norm(p[1] + ' ' + p[2]).indexOf(t) !== -1) score += 10;
    });
    if (budgetKs && p[3] && p[3] <= budgetKs) score += 5;
    if (score > 0) scored.push({ p: p, score: score });
  });
  scored.sort(function (a, b) {
    if (budgetKs) return (b.p[3] || 0) - (a.p[3] || 0);
    if (!!b.p[3] !== !!a.p[3]) return b.p[3] ? 1 : -1;
    return b.score - a.score;
  });
  return scored.slice(0, limit || 5).map(function (x) { return x.p; });
}
function productReply(raw, ctx) {
  var q = expandRoman(norm(raw));
  /* train300k: video/second/site-search contexts keep their intents */
  if (has(q, ['episode', 'lesson', 'သင်ခန်းစာ', 'second computer', 'products မှာ', 'product မှာ', 'video ရှိလား', 'video ကြည့်', 'အကြောင်း video'])) return null;
  var lang = isMy(q) ? 'my' : 'en';
  var mem = detectMemory(q, ctx && ctx.memory);
  var budget = parseBudgetKs(q) || (has(q, ['အဲဒီ budget', 'အဲဒီဘတ်ဂျက်', 'that budget', 'အဲဒီဈေး']) ? mem.budgetKs : null);
  var catWords = ['laptop', 'cpu', 'processor', 'motherboard', 'ram', 'ssd', 'hdd', 'gpu',
    'graphics card', 'monitor', 'printer', 'ups', 'keyboard', 'mouse', 'router', 'speaker',
    'headphone', 'headset', 'webcam', 'microphone', 'cable', 'hdmi', 'adapter', 'hub',
    'battery', 'enclosure', 'flash drive', 'cooler', 'thermal', 'switch', 'extender',
    'psu', 'power supply', 'casing', 'case', 'fan', 'controller', 'gamepad', 'bag', 'sticker'];
  var hasCat = catWords.some(function (w) { return q.indexOf(w) !== -1; });
  var productCtx = has(q, ['product', 'ပစ္စည်း', 'ဝယ်ချင်', 'ဝယ်မယ်', 'ဝယ်လို့', 'ဈေး', 'price',
    'budget', 'ဘတ်ဂျက်', 'သိန်း', 'ရှိလား', 'ရလား', 'stock', 'လက်ကျန်', 'recommend', 'အကြံပြု', 'zay', 'bal lout', 'how much']);
  /* exact/near-exact product name named by user (e.g. full model + ဈေး)
     must reach product search even when no generic category word appears */
  var exactProd = null, exactRatio = 0;
  EMBEDDED_PRODUCTS.forEach(function (p) {
    var toks = norm(p[0]).split(/[^a-z0-9]+/).filter(function (t) { return t.length >= 3; });
    if (toks.length < 2) return;
    var hit = toks.filter(function (t) { return q.indexOf(t) !== -1; }).length;
    var ratio = hit / toks.length;
    if (hit >= 2 && ratio > exactRatio) { exactRatio = ratio; exactProd = p; }
  });
  var hasExactProd = exactProd && exactRatio >= 0.6;
  /* train300k: exact product model named + ANY question (ကောင်းလား/ဝယ်သင့်လား/
     specification/order/အသေးစိတ်) is a product question, not fallback */
  if ((!hasCat && !hasExactProd) || (!productCtx && !hasExactProd)) return null;
  if (has(q, ['software', 'ဆော့ဖ်ဝဲ', 'download', 'ဒေါင်း', 'pos'])) return null;
  /* exact catalog app, service-price and buying-advice queries keep own intents */
  if (!hasExactProd && exactAppMatch(q, (ctx && ctx.apps && ctx.apps.length) ? ctx.apps : EMBEDDED_APPS)) return null;
  if (!hasExactProd && has(q, ['ဝယ်ချင်', 'buy laptop', 'buy a pc', 'buy computer'])) return null;
  if (!hasExactProd && has(q, ['တပ်', 'လဲ', 'ပြင်', 'setup', 'fitting', 'service']) &&
      !has(q, ['product', 'ပစ္စည်း'])) return null;
  var found = searchProducts(q, budget, 5);
  if (hasExactProd && found.indexOf(exactProd) === -1) found = [exactProd].concat(found).slice(0, 5);
  else if (hasExactProd) found = [exactProd].concat(found.filter(function (p) { return p !== exactProd; }));
  if (budget) found = found.filter(function (p) { return p[3] && p[3] <= budget; });
  if (!found.length) {
    if (!budget) return null;
    return reply('product-none', pick(lang,
      'ဘတ်ဂျက် ' + fmtKs(budget) + ' ကျပ် အတွင်း Products စာရင်းထဲမှာ မတွေ့သေးဘူးနော် 🙏 Second Computer မှာ အသုံးပြုပြီး စက်တွေ ကြည့်ကြည့်ပါ၊ ဒါမှမဟုတ် ဘတ်ဂျက် တိုးပြီး ဆိုင်မှာ မေးပေးပါနော် — ' + CONFIG.phone,
      'Nothing in our Products list within ' + fmtKs(budget) + ' Ks yet 🙏 Try Second Computer for used machines, or ask the shop — ' + CONFIG.phone),
      { memory: mem, buttons: [btnRoute('Second Computer ကြည့်ရန်', '#/second'), btnRoute('Products ကြည့်ရန်', '#/products')].concat(contactButtons()), chips: CHIPS });
  }
  var lines = found.map(function (p) {
    return '• ' + p[0] + ' — ' + (p[3] ? fmtKs(p[3]) + ' ကျပ်' : pick(lang, 'ဈေး ဆိုင်မှာ မေးပါ', 'ask shop for price'));
  });
  var useNote = mem.use ? pick(lang, '\n(' + mem.use + ' အတွက် ရွေးထားတာပါနော်)', '\n(Picked for ' + mem.use + ' use)') : '';
  return reply('product-search', pick(lang,
    'Products စာရင်းထဲက တွေ့တာလေးတွေပါနော် 🛒' + (budget ? ' (ဘတ်ဂျက် ' + fmtKs(budget) + ' ကျပ် အတွင်း)' : '') +
    '\n' + lines.join('\n') + useNote +
    '\nဈေးနှုန်းက Website မှာ ပြထားတဲ့ဈေးပါ (20 Dec 2026) — အပြောင်းအလဲ ရှိနိုင်လို့ ဝယ်ခါနီး ဖုန်း ' + CONFIG.phone + ' / Telegram ကနေ လက်ကျန်နဲ့ ဈေး အတည်ပြုပေးပါနော်။',
    'From our Products list 🛒' + (budget ? ' (within ' + fmtKs(budget) + ' Ks)' : '') +
    '\n' + lines.join('\n') + useNote +
    '\nPrices are as shown on the website (20 Dec 2026) and can change — please confirm stock and price by phone ' + CONFIG.phone + ' or Telegram before buying.'),
    { memory: mem, actions: [{ type: 'site-search', section: 'products', query: catWords.filter(function (w) { return q.indexOf(w) !== -1; })[0] || '', href: '#/products' }],
      buttons: [btnRoute('Products ကြည့်ရန်', '#/products')].concat(contactButtons()), chips: CHIPS });
}
function lengthReply(raw, ctx) {
  var q = expandRoman(norm(raw));
  var lang = isMy(q) ? 'my' : 'en';
  var short = has(q, ['အတိုချုံး', 'အတိုပဲ', 'တိုတိုပဲ', 'short answer', 'briefly', 'အတိုပြော', 'အကျဉ်းချုပ်']);
  var long = has(q, ['အသေးစိတ် ပြော', 'အကျယ်တဝင့်', 'detailed answer', 'in detail', 'အသေးစိတ် ရှင်း', 'အဆင့်ဆင့် ပြော']);
  if (!short && !long) return null;
  if (q.length > 40) return null; /* length word inside a real question: memory only */
  /* train300k: 'X အကြောင်း အသေးစိတ် ပြောပေး' is a real question about X,
     not a length preference — only standalone length requests count */
  var rest = q.replace(/အသေးစိတ်|အတိုချုံး|အတိုပဲ|တိုတိုပဲ|အတိုပြော|အသေးစိတ် ပြော|အသေးစိတ် ရှင်း|အကျယ်တဝင့်|အဆင့်ဆင့် ပြော|အကျဉ်းချုပ်|short answer|briefly|detailed answer|in detail|ပြောပေး|ရှင်းပြပေး|ရှင်းပြ|ပြောပြ|ကျေးဇူးပြုပြီး|ကျေးဇူးပါ|please|နော်|ပါ|ရှင့်/g, '').trim();
  if (rest.length > 4) return null;
  var mem = detectMemory(q, ctx && ctx.memory);
  return reply('length-pref', pick(lang,
    short ? 'ဟုတ်ကဲ့နော် — နောက်အဖြေတွေ အတိုချုံး ဖြေပေးပါမယ် ✂️' : 'ဟုတ်ကဲ့နော် — နောက်အဖြေတွေ အသေးစိတ် အဆင့်ဆင့် ရှင်းပြပေးပါမယ် 📖',
    short ? 'OK — I will keep answers short ✂️' : 'OK — I will explain in detail, step by step 📖'),
    { memory: mem, chips: CHIPS });
}
function webSearchReply(raw) {
  var q = expandRoman(norm(raw));
  var lang = isMy(q) ? 'my' : 'en';
  if (!has(q, ['internet မှာ ရှာ', 'web search', 'online မှာ ရှာ', 'google မှာ ရှာ', 'browse လုပ်',
      'ဒီနေ့ သတင်း အသစ်', 'latest news today', 'current news', 'အင်တာနက်မှာ ရှာ'])) return null;
  return reply('web-search-honest', pick(lang,
    'အမှန်အတိုင်း ပြောရရင် ကျွန်မ Live Internet ကို တိုက်ရိုက် ဝင်ရှာလို့ မရသေးပါဘူးနော် 🙏 သိထားတဲ့ အထွေထွေ ဗဟုသုတနဲ့ ဖြေပေးနိုင်ပြီး၊ နောက်ဆုံးရ နည်းပညာသတင်းတွေကတော့ Website ရဲ့ Tech News စာမျက်နှာမှာ နေ့တိုင်း တင်ထားပါတယ် 📰',
    'Honestly, I cannot browse the live internet yet 🙏 I can answer from general knowledge, and the latest tech news is posted daily on our Tech News page 📰'),
    { buttons: [btnRoute('Tech News ဖတ်ရန်', '#/news')], chips: CHIPS });
}
function lastUserText(messages) {
  var list = Array.isArray(messages) ? messages : [];
  for (var i = list.length - 1; i >= 0; i--)
    if (list[i] && list[i].role === 'user' && list[i].text) return list[i].text;
  return '';
}
function validateAttach(file) {
  if (!file || !file.name) return { ok: false, reason: 'no-file' };
  var name = String(file.name).toLowerCase(), type = String(file.type || '');
  var size = Number(file.size || 0);
  if (/^image\/(jpeg|png|webp)$/.test(type) || /\.(jpe?g|png|webp)$/.test(name)) {
    if (size > 2 * 1024 * 1024) return { ok: false, reason: 'image-too-big' };
    return { ok: true, kind: 'image' };
  }
  if (type === 'text/plain' || type === 'text/markdown' || /\.(txt|md)$/.test(name)) {
    if (size > 512 * 1024) return { ok: false, reason: 'doc-too-big' };
    return { ok: true, kind: 'text' };
  }
  return { ok: false, reason: 'unsupported' };
}

function voiceLangFor(text, pref) {
  if (pref === 'en') return 'en-US';
  if (pref === 'my') return 'my-MM';
  return isMy(String(text || '')) ? 'my-MM' : 'en-US';
}
function ttsText(text) {
  return String(text || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^\s*[-*•]\s+/gm, '')
    .replace(/[#>`_~]/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ').trim().slice(0, 1200);
}

/* ---------------- website control commands ----------------
   Natural-language control of THIS website only (neotechmm.github.io
   routes + pos.html). parseSiteCommand is pure/testable: it returns a
   reply with `actions` the UI executes in order. Safety: navigation,
   search/filter/sort, theme/font, scroll, copy, tel/external NeoTech
   links, download-page open, form PREFILL only. Never submits forms,
   never logs in, never posts/purchases/deletes. */
var SITE_SECTIONS = [
  { id: 'pos', href: 'pos.html', my: 'POS Software စာမျက်နှာ', en: 'POS Software page',
    keys: ['pos software', 'pos page', 'pos စာမျက်နှာ', 'pos software page'] },
  { id: 'second-sell', href: '#/second-sell', my: 'Second Computer ရောင်းရန် Form', en: 'Second Computer sell form',
    keys: ['second sell', 'ရောင်းရန် form', 'စက်ရောင်းရန်', 'sell form', 'တင်ရောင်းရန်'] },
  { id: 'second-mine', href: '#/second-mine', my: 'ကိုယ့်ကြော်ငြာများ', en: 'My listings',
    keys: ['second mine', 'ကိုယ့်ကြော်ငြာ', 'my listings', 'ကျွန်တော့်ကြော်ငြာ'] },
  { id: 'second', href: '#/second', my: 'Second Computer', en: 'Second Computer',
    keys: ['second computer', 'second', 'တစ်ပတ်ရစ်', 'စက်အဟောင်း'] },
  { id: 'news', href: '#/news', my: 'Tech News', en: 'Tech News',
    keys: ['tech news', 'news', 'သတင်း'] },
  { id: 'videos', href: '#/videos', my: 'Video သင်ခန်းစာများ', en: 'Video lessons',
    keys: ['videos', 'video', 'ဗီဒီယို', 'သင်ခန်းစာ'] },
  { id: 'products', href: '#/products', my: 'Products ပစ္စည်းများ', en: 'Products',
    keys: ['products', 'product', 'ပစ္စည်းများ', 'ပစ္စည်း စာမျက်နှာ'] },
  { id: 'services', href: '#/services', my: 'Service ဝန်ဆောင်မှုများ', en: 'Services',
    keys: ['services', 'service page', 'service စာမျက်နှာ', 'ဝန်ဆောင်မှု စာမျက်နှာ', 'ဝန်ဆောင်မှုများ'] },
  { id: 'tools', href: '#/tools', my: 'Tools ကိရိယာများ', en: 'Tools',
    keys: ['tools', 'tool page', 'ကိရိယာများ', 'tools စာမျက်နှာ'] },
  { id: 'contact', href: '#/contact', my: 'ဆက်သွယ်ရန်', en: 'Contact',
    keys: ['contact', 'ဆက်သွယ်ရန် စာမျက်နှာ', 'ဆက်သွယ်ရန်'] },
  { id: 'software', href: '#/software', my: 'Software များ', en: 'Software',
    keys: ['software menu', 'software page', 'software စာမျက်နှာ', 'software များ', 'ဆော့ဖ်ဝဲ စာမျက်နှာ', 'downloads', 'software'] },
  { id: 'home', href: '#/', my: 'ပင်မစာမျက်နှာ (Home)', en: 'Home page',
    keys: ['home page', 'homepage', 'home', 'ပင်မ', 'မူလစာမျက်နှာ', 'အစ စာမျက်နှာ'] },
  { id: 'ai', href: '#/ai', my: 'NeoTech AI', en: 'NeoTech AI',
    keys: ['neotech ai', 'ai page', 'ai စာမျက်နှာ'] }
];
var SITE_CAT_KEYS = [
  ['vpn', ['vpn category', 'vpn အမျိုးအစား', 'vpn software များ', 'vpn နှင့် internet']],
  ['browser', ['browser category', 'browser အမျိုးအစား', 'browser software များ']],
  ['media', ['media category', 'media player category', 'မီဒီယာ အမျိုးအစား', 'media player အမျိုးအစား', 'media app']],
  ['office', ['office category', 'ရုံးသုံး အမျိုးအစား', 'office အမျိုးအစား']],
  ['utilities', ['utilities category', 'utility category', 'ကိရိယာ အမျိုးအစား']],
  ['chat', ['chat category', 'meeting category', 'chat အမျိုးအစား', 'chat နှင့် meeting']],
  ['developer', ['developer category', 'developer အမျိုးအစား']],
  ['graphics', ['design category', 'graphics category', 'ဒီဇိုင်း အမျိုးအစား', 'ဓာတ်ပုံနှင့် design']],
  ['it-service', ['it-service category', 'service tools category']],
  ['webapps', ['web apps category', 'webapps category', 'အွန်လိုင်းအက်ပ် အမျိုးအစား']]
];
var NEWS_CAT_KEYS = [
  ['error-fix', ['error fix', 'error ဖြေရှင်း']], ['service', ['service သတင်း', 'computer service news']],
  ['repair', ['repair သတင်း', 'ပြင်ဆင်ရေး သတင်း']], ['chip', ['chip သတင်း', 'cpu သတင်း']],
  ['windows', ['windows သတင်း']], ['software-update', ['software update သတင်း', 'update သတင်း']],
  ['driver', ['driver သတင်း']], ['it-news', ['it သတင်း', 'it news']], ['tips', ['tips', 'အကြံပြုချက် သတင်း']]
];
var VIDEO_CAT_KEYS = [
  ['computer-a-plus-video', ['computer a+', 'a+ video', 'a plus', 'a+']],
  ['motherboard-repair-learn', ['motherboard repair learn', 'repair learn', 'သင်ခန်းစာ learn']],
  ['motherboard-repair-video', ['motherboard repair video', 'motherboard repair']]
];
var PROD_CAT_KEYS = [
  ['cpu', ['cpu']], ['motherboard', ['motherboard']], ['ram', ['ram']], ['storage', ['ssd', 'hdd', 'storage']],
  ['gpu', ['gpu', 'graphics card']], ['monitor', ['monitor']], ['laptop', ['laptop']],
  ['printer', ['printer']], ['ups', ['ups']], ['keyboard-mouse', ['keyboard', 'mouse']],
  ['networking', ['router', 'networking', 'wifi']], ['psu', ['psu', 'power supply']],
  ['case', ['casing', 'case']], ['cooling', ['cooling', 'fan']], ['audio', ['speaker', 'headphone', 'audio']],
  ['cables', ['cable', 'hdmi']], ['accessories', ['accessories']], ['external', ['external']],
  ['laptop-accessories', ['laptop accessories']]
];
var THEME_KEYS = [
  ['light', ['light theme', 'အလင်း theme', 'အဖြူ theme', 'light mode', 'အလင်းရောင် ပြောင်း']],
  ['black', ['black theme', 'အမည်း theme', 'အနက် theme', 'dark theme', 'dark mode', 'အမှောင် theme']],
  ['navy', ['navy theme', 'neotech navy', 'ပုံမှန် theme', 'default theme']],
  ['blue', ['blue theme', 'အပြာ theme']], ['cyan', ['cyan theme', 'စိမ်းပြာ theme']],
  ['purple', ['purple theme', 'ခရမ်း theme']], ['green', ['green theme', 'အစိမ်း theme']],
  ['orange', ['orange theme', 'လိမ္မော် theme']], ['pink', ['pink theme', 'ပန်းရောင် theme']]
];
function siteCmdVerb(q) {
  if (has(q, ['ဖွင့်ပေး', 'ဖွင့်ပါ', 'ဖွင့်လိုက်', 'ပြပေး', 'သွားပေး', 'သွားပါ', 'ပို့ပေး', 'ခေါ်သွား',
      'ဝင်ပေး', 'ရောက်အောင်', 'ပြန်သွား', 'ပြန်ပို့', 'phwint pay', 'pya pay', 'thwar pay'])) return true;
  return /(^|[^a-z])(open|show me|go to|go home|take me|bring me|navigate|visit)([^a-z]|$)/.test(q);
}
function siteReply(lang, my, en, actions, extra) {
  var e = { actions: actions, chips: ['Website မှာ ဘာတွေ ခိုင်းလို့ရလဲ', 'Software Menu ဖွင့်ပေး', 'POS ဈေးနှုန်း'] };
  if (extra) for (var k in extra) e[k] = extra[k];
  return reply('site-control', pick(lang, my, en), e);
}
function navAction(href, label) { return { type: 'navigate', href: href, label: label }; }

/* ---- direct download (catalog legitimate/free apps only) ---- */
var PAID_NAMES = ['photoshop','illustrator','premiere','after effects','autocad','coreldraw',
  'microsoft office','microsoft word','microsoft excel','microsoft powerpoint','winrar',
  'adobe acrobat pro','spotify premium','youtube premium','netflix','camtasia','camtaisa','idm'];
function appDownloadUrl(app) {
  if (!app) return '';
  if (app.url) return app.url;
  var hit = EMBEDDED_APPS.filter(function (a) { return a.id === app.id; })[0];
  return hit ? (hit.url || '') : '';
}
function appVersion(app) {
  if (!app) return '';
  if (app.version) return typeof app.version === 'string' ? app.version : (app.version.en || app.version.my || '');
  var hit = EMBEDDED_APPS.filter(function (a) { return a.id === app.id; })[0];
  return hit ? (hit.version || '') : '';
}
function isDownloadCommand(q, app) {
  if (has(q, ['နည်း', 'ဘယ်လို', 'how to', 'မရဘူး', 'မရလို့', 'not working', 'error တက်', 'ပြဿနာ',
      'လိုချင်', 'ချင်တယ်', 'ဆွဲချင်', 'link ကော', 'ကော', 'ပုံ', 'android app', 'ရှိလား',
      'အကြံပြု', 'ကောင်းတာ', 'software ရှာ'])) return false;
  if (/(^|[^a-z])pos([^a-z]|$)/.test(q)) return false; /* POS download has own intent */
  if (has(q, ['software', 'ဆော့ဖ်ဝဲ']) && !has(q, ['ပေး', 'ပါ', 'please', 'now'])) return false;
  if (app && app.cat === 'webapps' && has(q, ['software', 'ဆော့ဖ်ဝဲ'])) return false;
  var rest = q;
  if (app) rest = rest.split(norm(app.name)).join(' ').split(app.id.replace(/-/g, ' ')).join(' ');
  var dlWord = /(^|[^a-z])(download|daung)([^a-z]|$)/.test(rest) ||
    has(rest, ['ဒေါင်း', 'ဆွဲချ', 'ဆွဲပေး']);
  if (!dlWord) return false;
  if (has(q, ['ပေး', 'ပါ', 'လိုက်', 'please', 'now', 'ကို'])) return true;
  if (/^(download|ဒေါင်း)/.test(q.trim())) return true;
  /* bare "VLC download" / "download VLC" */
  if (q.split(/\s+/).length <= 4) return true;
  return false;
}
function downloadReply(lang, app, preActions) {
  var url = appDownloadUrl(app), ver = appVersion(app);
  var cards = cardsOf([app], lang);
  if (app.cat === 'webapps' || !url) {
    return siteReply(lang,
      app.name + ' က Online သုံးရတဲ့ Website Tool ပါနော် 🌐 Download ဆွဲစရာ File မရှိပါဘူး — အခု ဖွင့်ပေးလိုက်ပါမယ် (Tab အသစ်မှာ ပွင့်ပါမယ်)။',
      app.name + ' is an online website tool 🌐 There is no file to download — opening it now (new tab).',
      (preActions || []).concat(url ? [{ type: 'external', href: url, label: app.name }] : [navAction('#/app/' + app.id, app.name)]),
      { cards: cards, lastResults: cards,
        buttons: url ? [{ label: '🌐 ' + app.name + ' ဖွင့်ရန်', href: url }] : [] });
  }
  var meta = [ver, app.size].filter(Boolean).join(' · ');
  return siteReply(lang,
    'ဟုတ်ကဲ့နော် — **' + app.name + '**' + (meta ? ' (' + meta + ')' : '') +
    ' ကို တန်းပြီး Download ဆွဲပေးလိုက်ပါပြီ ⬇️\nမဆွဲသေးရင် အောက်က **⬇️ Download** ခလုတ် နှိပ်လိုက်ပါနော်။',
    'Sure — downloading **' + app.name + '**' + (meta ? ' (' + meta + ')' : '') +
    ' right now ⬇️\nIf it does not start, tap the **⬇️ Download** button below.',
    (preActions || []).concat([{ type: 'download', href: url, name: app.name, id: app.id }]),
    { cards: cards, lastResults: cards,
      buttons: [{ label: '⬇️ Download ' + app.name, href: url },
                btnRoute(app.name + ' စာမျက်နှာ', '#/app/' + app.id)] });
}

/* ---- video search over embedded snapshot ---- */
function myDigits(q) {
  return String(q).replace(/[၀-၉]/g, function (d) { return '၀၁၂၃၄၅၆၇၈၉'.indexOf(d); });
}
var VIDEO_TOPICS = [
  ['printer', ['printer', 'ပရင်တာ']], ['ssd', ['ssd', 'storage', 'hdd']],
  ['ram', ['ram', 'memory']], ['cpu', ['cpu', 'processor', 'cooling']],
  ['gpu', ['gpu', 'graphics', 'display']], ['psu', ['psu', 'power supply']],
  ['bios', ['bios', 'uefi', 'boot']], ['multimeter', ['multimeter']],
  ['mosfet', ['mosfet']], ['short', ['short circuit']],
  ['battery', ['battery', 'laptop']], ['virus', ['virus', 'blue screen']],
  ['windows', ['windows တင်', 'windows install', 'partition', 'driver']]
];
function searchVideos(raw) {
  var q = myDigits(norm(raw));
  var epM = q.match(/(?:episode|ep|အပိုင်း)\s*0*(\d{1,2})/);
  var lsM = q.match(/(?:lesson|သင်ခန်းစာ)\s*0*(\d{1,2})/);
  var series = null;
  if (has(q, ['a+', 'a plus', 'computer a'])) series = 'computer-a-plus-video';
  else if (lsM || has(q, ['learn'])) series = 'motherboard-repair-learn';
  else if (has(q, ['motherboard', 'repair'])) series = 'motherboard-repair-video';
  var num = lsM ? +lsM[1] : (epM ? +epM[1] : null);
  if (num === null && series) { var bareM = q.match(/(?:^|\s)0*(\d{1,2})(?:\s|$)/); if (bareM) num = +bareM[1]; } /* 'video computer a+ 5' */
  if (has(q, ['နောက်ဆုံး', 'latest', 'newest', 'အသစ်ဆုံး'])) {
    var pool = EMBEDDED_VIDEOS.filter(function (v) { return !series || v.cat === series; });
    pool.sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : b.episode - a.episode; });
    return { matches: pool.slice(0, 1), exact: true, latest: true };
  }
  if (num !== null) {
    var byNum = EMBEDDED_VIDEOS.filter(function (v) {
      return v.episode === num && (!series || v.cat === series);
    });
    if (series && byNum.length) return { matches: byNum, exact: true };
    if (!series && byNum.length) return { matches: byNum, exact: false };
    /* asked episode/lesson not on website yet: honest + closest in series */
    var inSeries = EMBEDDED_VIDEOS.filter(function (v) { return v.cat === series; })
      .sort(function (a, b) { return b.episode - a.episode; });
    return { matches: [], exact: false, missing: { series: series, num: num, closest: inSeries.slice(0, 3) } };
  }
  var topics = VIDEO_TOPICS.filter(function (t) { return has(q, t[1]); })
    .map(function (t) { return t[0]; });
  var toks = q.split(/[^a-z0-9+]+/).filter(function (t) {
    return t.length >= 3 && ['video','ဗီဒီယို','episode','lesson','repair','motherboard','computer','please','show','open','find','search'].indexOf(t) === -1;
  });
  var scored = EMBEDDED_VIDEOS.map(function (v) {
    var score = 0, hay = v.keywords;
    topics.forEach(function (t) { if (hay.indexOf(t) !== -1) score += 10; });
    toks.forEach(function (t) { if (hay.indexOf(t) !== -1) score += 3; });
    if (series && v.cat === series) score += 2;
    return { v: v, score: score };
  }).filter(function (x) { return x.score >= 10 || (topics.length && x.score >= 10); })
    .sort(function (a, b) { return b.score - a.score || b.v.episode - a.v.episode; });
  if (topics.length && !scored.length)
    return { matches: [], exact: false, missingTopic: topics[0] };
  return { matches: scored.slice(0, 5).map(function (x) { return x.v; }),
           exact: scored.length > 0 && scored[0].score >= 13 };
}
function videoCards(list, lang) {
  return (list || []).map(function (v) {
    return { id: v.id, name: lang === 'en' ? v.title.en : v.title.my,
      tagline: (v.cat === 'computer-a-plus-video' ? 'Computer A+' :
        v.cat === 'motherboard-repair-learn' ? 'Motherboard Repair Learn' : 'Motherboard Repair') +
        (v.duration ? ' · ' + v.duration : ''),
      size: '', href: '#/videos/' + v.id,
      thumb: v.youtubeId ? 'https://i.ytimg.com/vi/' + v.youtubeId + '/hqdefault.jpg' : '' };
  });
}
function videoReply(raw, ctx) {
  var q = expandRoman(norm(raw));
  var lang = isMy(q) ? 'my' : 'en';
  var mentionsVideo = has(q, ['video', 'ဗီဒီယို', 'episode', 'lesson', 'သင်ခန်းစာ', 'အပိုင်း']);
  var wants = has(q, ['ရှာ', 'ပြ', 'ဖွင့်', 'ရှိ', 'ကြည့်', 'play', 'watch', 'show', 'open', 'find', 'search', 'နောက်ဆုံး', 'latest']) ||
    /(episode|ep|lesson|အပိုင်း|သင်ခန်းစာ)\s*0*[0-9၀-၉]/.test(q);
  if (!mentionsVideo || !wants) return null;
  /* software/app queries mentioning video (OpenShot Video Editor, video edit
     software) keep their own intents unless an episode/lesson is named */
  var hasEpNum = /(episode|ep|lesson|အပိုင်း|သင်ခန်းစာ)\s*0*[0-9၀-၉]/.test(q);
  if (!hasEpNum && has(q, ['software', 'ဆော့ဖ်ဝဲ', 'editor', 'player'])) return null;
  if (!hasEpNum && ctx && ctx.apps && exactAppMatch(q, ctx.apps)) return null;
  /* plain "Video Menu ဖွင့်ပေး" stays section navigation */
  if (has(q, ['video menu', 'video စာမျက်နှာ', 'videos menu']) &&
      !has(q, ['episode', 'lesson', 'အပိုင်း', 'သင်ခန်းစာ'])) return null;
  var res = searchVideos(q);
  var openIt = has(q, ['ဖွင့်ပေး', 'ဖွင့်ပါ', 'play', 'ပြပေး', 'ကြည့်မယ်', 'open']);
  if (res.missing) {
    var sName = res.missing.series === 'motherboard-repair-learn' ? 'Motherboard Repair Learn' :
      res.missing.series === 'computer-a-plus-video' ? 'Computer A+' : 'Motherboard Repair';
    var cards = videoCards(res.missing.closest, lang);
    return reply('video-notfound', pick(lang,
      sName + ' ' + (res.missing.series === 'motherboard-repair-learn' ? 'Lesson ' : 'Episode ') + res.missing.num +
      ' က Website မှာ မတင်ရသေးဘူးနော် 🙏 လက်ရှိ Website မှာ ရှိတာလေးတွေ ပြထားပါတယ် — Video Menu မှာလည်း ကြည့်နိုင်ပါတယ်။',
      sName + ' ' + res.missing.num + ' is not on the website yet 🙏 Here is what is available now — see also the Video menu.'),
      { cards: cards, buttons: [btnRoute('🎬 Video Menu ဖွင့်ရန်', '#/videos')],
        chips: ['နောက်ဆုံး video ပြပေး', 'Video Menu ဖွင့်ပေး'] });
  }
  if (!res.matches.length) {
    /* plain "Video ဖွင့်ပေး / show me videos / A+ ပြပေး": section/filter handles */
    if (!res.missingTopic) return null;
    return reply('video-notfound', pick(lang,
      'အဲဒီ အကြောင်းအရာနဲ့ Video က Website မှာ မရှိသေးဘူးနော် 🙏 Computer A+၊ Motherboard Repair နဲ့ Repair Learn Video တွေ ရှိပါတယ် — Video Menu မှာ ကြည့်ပေးပါနော်။',
      'No video on that topic on the website yet 🙏 We have Computer A+, Motherboard Repair and Repair Learn videos — please check the Video menu.'),
      { buttons: [btnRoute('🎬 Video Menu ဖွင့်ရန်', '#/videos')],
        chips: ['Computer A+ Episode 5 ပြပေး', 'နောက်ဆုံး video ပြပေး'] });
  }
  var top = res.matches[0];
  var vcards = videoCards(res.matches, lang);
  var title = lang === 'en' ? top.title.en : top.title.my;
  if (openIt || res.latest) {
    return siteReply(lang,
      'ဟုတ်ကဲ့နော် — 🎬 **' + title + '** ဖွင့်ပေးလိုက်ပါမယ်။',
      'Sure — opening 🎬 **' + title + '**.',
      [navAction('#/videos/' + top.id, title)],
      { cards: vcards, buttons: [btnRoute('🎬 Video ဖွင့်ရန်', '#/videos/' + top.id)] });
  }
  return reply('video-search', pick(lang,
    'ရှာတွေ့ပါတယ်နော် 🎬 အောက်က Card နှိပ်ပြီး ကြည့်လိုက်ပါနော်။',
    'Found it 🎬 Tap a card below to watch.'),
    { cards: vcards, buttons: [btnRoute('🎬 Video Menu', '#/videos')],
      chips: ['နောက်ဆုံး video ပြပေး', 'Video Menu ဖွင့်ပေး'] });
}

function parseSiteCommand(raw, ctx) {
  ctx = ctx || {};
  var apps = (ctx.apps && ctx.apps.length) ? ctx.apps : catalogApps(), cats = (ctx.categories && ctx.categories.length) ? ctx.categories : catalogCategories();
  var q = expandRoman(norm(raw)).replace(/[?？!]+$/g, '').trim();
  var lang = isMy(q) ? 'my' : 'en';
  if (!q) return null;
  /* ordinal follow-up ("ပထမတစ်ခု ဖွင့်ပေးပါ") stays with pick-result */
  if (has(q, ['ပထမ', 'ဒုတိယ', 'တတိယ', 'first one', 'second one', 'third one'])) return null;
  if (/^home\s+(ပြပါ|ကြည့်ချင်တယ်|ပြပေး|ဖွင့်ပေး)/.test(q))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — ပင်မစာမျက်နှာ (Home) ဖွင့်ပေးလိုက်ပါမယ် 🏠', 'Sure — opening the Home page 🏠', [navAction('#/', 'Home')]);

  /* capabilities of website control */
  if (has(q, ['website မှာ ဘာတွေ ခိုင်း', 'website control', 'ဘာတွေ ခိုင်းလို့ရ', 'ခိုင်းလို့ရလဲ',
      'website မှာ ဘာလုပ်နိုင်', 'what can you control', 'site control', 'website ကို ဘယ်လို ခိုင်း']))
    return reply('site-capabilities', pick(lang,
      'Website တစ်ခုလုံးကို ဒီလို ခိုင်းလို့ရပါတယ်နော် 🎛️\n' +
      '• စာမျက်နှာဖွင့် — "Software Menu ဖွင့်ပေး"၊ "Tech News ပြပေး"၊ "Second Computer သွားပေး"၊ "Home ပြန်သွား"\n' +
      '• Software ဖွင့်/ရှာ — "VLC ဖွင့်ပေး"၊ "Website မှာ Chrome ရှာပေး"၊ "Browser category ဖွင့်ပေး"\n' +
      '• စစ်ထုတ်/စီ — "Products မှာ SSD ရှာပေး"၊ "Second Computer မှာ Laptop ရှာပြီး ဈေးနည်း အရင်စီပေး"၊ "Video မှာ A+ ပြပေး"\n' +
      '• အသွင်ပြောင်း — "အလင်း Theme ပြောင်းပေး"၊ "စာလုံး ကြီးအောင်လုပ်ပေး"၊ "အပေါ်ဆုံး သွားပေး"၊ "နောက်ပြန်သွား"\n' +
      '• ဆက်သွယ် — "ဖုန်းခေါ်ပေး"၊ "Telegram ဖွင့်ပေး"၊ "ဖုန်းနံပါတ် ကူးပေး"\n' +
      '• Download — "Rufus ကို ဒေါင်းပေး" (တန်းပြီး Download ဆွဲပေးမယ်)\n' +
      '• Video ရှာ — "Computer A+ Episode 5 ပြပေး"၊ "SSD video ရှိလား"၊ "နောက်ဆုံး video ပြပေး"\n' +
      'Form တင်တာ၊ Login ဝင်တာ၊ ဝယ်ယူ/ငွေချေတာ၊ ဖျက်တာတွေတော့ လုံခြုံရေးအတွက် ကိုယ်တိုင် လုပ်ရပါမယ်နော် 🙏',
      'You can command the whole website like this 🎛️\n' +
      '• Open pages — "Open Software menu", "Show Tech News", "Go to Second Computer", "Go home"\n' +
      '• Open/search software — "Open VLC", "Search Chrome on the website", "Open Browser category"\n' +
      '• Filter/sort — "Search SSD in Products", "Search Laptop in Second Computer, cheapest first", "Show A+ videos"\n' +
      '• Appearance — "Change to light theme", "Make font bigger", "Scroll to top", "Go back"\n' +
      '• Contact — "Call the shop", "Open Telegram", "Copy phone number"\n' +
      '• Download — "Download Rufus" (starts the download immediately)\n' +
      '• Find videos — "Show Computer A+ Episode 5", "SSD video?", "Latest video"\n' +
      'Submitting forms, logging in, buying/paying and deleting stay with you for safety 🙏'),
      { chips: ['Software Menu ဖွင့်ပေး', 'VLC ဖွင့်ပေး', 'အလင်း Theme ပြောင်းပေး', 'Second Computer မှာ Laptop ရှာပေး'] });

  /* multi-step chain: "Software မှာ VLC ရှာပြီး download page ဖွင့်ပေး" */
  if (has(q, ['ပြီးရင်', 'ပြီးတော့', 'ရှာပြီး', ' and then ', ' then ']) &&
      (siteCmdVerb(q) || has(q, ['ရှာပြီး', 'download']))) {
    var chainApp = exactAppMatch(q, apps) || fuzzyAppMatch(q, apps);
    if (chainApp && isDownloadCommand(q, chainApp)) {
      return downloadReply(lang, chainApp,
        [{ type: 'site-search', section: 'software', query: chainApp.name, href: '#/software' }]);
    }
    if (chainApp) {
      return siteReply(lang,
        'ဟုတ်ကဲ့နော် — ' + chainApp.name + ' စာမျက်နှာ ဖွင့်ပေးလိုက်ပါမယ် 👇',
        'Sure — opening the ' + chainApp.name + ' page 👇',
        [{ type: 'site-search', section: 'software', query: chainApp.name, href: '#/software' },
         navAction('#/app/' + chainApp.id, chainApp.name)],
        { cards: cardsOf([chainApp], lang), lastResults: cardsOf([chainApp], lang) });
    }
  }

  /* appearance: theme / font / scroll / history */
  for (var ti = 0; ti < THEME_KEYS.length; ti++) {
    if (has(q, THEME_KEYS[ti][1]) && has(q, ['theme', 'mode', 'ပြောင်း', 'လုပ်', 'change', 'set', 'ထား'])) {
      var th = THEME_KEYS[ti][0];
      return siteReply(lang,
        'ဟုတ်ကဲ့နော် — Website Theme ကို ' + th + ' ပြောင်းပေးလိုက်ပါပြီ 🎨',
        'Done — website theme changed to ' + th + ' 🎨',
        [{ type: 'theme', theme: th }]);
    }
  }
  if (has(q, ['စာလုံး ကြီး', 'စာလုံးကြီး', 'font ကြီး', 'font bigger', 'bigger font', 'စာကြီးအောင်']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — စာလုံး ပိုကြီးအောင် လုပ်ပေးလိုက်ပါပြီ 🔠',
      'Done — font size increased 🔠', [{ type: 'font', size: 'large' }]);
  if (has(q, ['စာလုံး သေး', 'စာလုံးသေး', 'font သေး', 'font smaller', 'smaller font', 'စာသေးအောင်']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — စာလုံး ပိုသေးအောင် လုပ်ပေးလိုက်ပါပြီ 🔡',
      'Done — font size decreased 🔡', [{ type: 'font', size: 'small' }]);
  if (has(q, ['စာလုံး ပုံမှန်', 'font ပုံမှန်', 'normal font', 'font normal']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — စာလုံး ပုံမှန် ပြန်ထားပေးလိုက်ပါပြီ 🔤',
      'Done — font size back to normal 🔤', [{ type: 'font', size: 'normal' }]);
  if (has(q, ['အပေါ်ဆုံး', 'scroll top', 'scroll to top', 'အပေါ် ပြန်တက်', 'ထိပ်ဆုံး']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — အပေါ်ဆုံး ပြန်တက်ပေးလိုက်ပါမယ် ⬆️',
      'Sure — scrolling to the top ⬆️', [{ type: 'scroll', where: 'top' }]);
  if (has(q, ['အောက်ဆုံး', 'scroll bottom', 'scroll to bottom', 'အောက် ဆုံး']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — အောက်ဆုံး ဆင်းပေးလိုက်ပါမယ် ⬇️',
      'Sure — scrolling to the bottom ⬇️', [{ type: 'scroll', where: 'bottom' }]);
  if (has(q, ['နောက်ပြန်သွား', 'နောက်ပြန်', 'go back', 'back သွား', 'အရင်စာမျက်နှာ']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — အရင်စာမျက်နှာ ပြန်သွားပေးလိုက်ပါမယ် ↩️',
      'Sure — going back ↩️', [{ type: 'history', dir: 'back' }]);
  if (has(q, ['ရှေ့ပြန်သွား', 'go forward', 'forward သွား']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — ရှေ့စာမျက်နှာ ပြန်သွားပေးလိုက်ပါမယ် ↪️',
      'Sure — going forward ↪️', [{ type: 'history', dir: 'forward' }]);

  /* contact actions */
  if (has(q, ['ဖုန်းခေါ်', 'call လုပ်', 'call the shop', 'call now', 'ဖုန်းဆက်ပေး', 'ခေါ်ပေး']) &&
      has(q, ['ဖုန်း', 'call', 'ဆိုင်', 'neotech']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — ' + CONFIG.phone + ' ကို ခေါ်ဖို့ ဖွင့်ပေးလိုက်ပါမယ် 📞',
      'Sure — opening the dialer for ' + CONFIG.phone + ' 📞',
      [{ type: 'external', href: CONFIG.phoneHref, label: '📞 ' + CONFIG.phone }],
      { buttons: contactButtons() });
  if (has(q, ['ကူးပေး', 'copy လုပ်', 'copy']) && has(q, ['ဖုန်း', 'phone'])) 
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — ဖုန်းနံပါတ် ' + CONFIG.phone + ' ကို ကူးပေးလိုက်ပါပြီ 📋',
      'Done — copied phone number ' + CONFIG.phone + ' 📋',
      [{ type: 'copy', text: CONFIG.phone, label: 'ဖုန်းနံပါတ်' }]);
  if (has(q, ['ကူးပေး', 'copy လုပ်', 'copy']) && has(q, ['telegram', 'တယ်လီဂရမ်']))
    return siteReply(lang, 'ဟုတ်ကဲ့နော် — Telegram @kohtike1367 ကို ကူးပေးလိုက်ပါပြီ 📋',
      'Done — copied Telegram @kohtike1367 📋',
      [{ type: 'copy', text: '@kohtike1367', label: 'Telegram' }]);
  var EXTERNAL = [
    [['telegram channel', 'တယ်လီဂရမ် channel'], CONFIG.telegramChannel, '📣 Telegram Channel'],
    [['telegram', 'တယ်လီဂရမ်'], CONFIG.telegram, '✈️ Telegram @kohtike1367'],
    [['youtube', 'ယူကျု'], CONFIG.youtube, '▶️ YouTube @neotechcomputer'],
    [['tiktok', 'တစ်တော့'], CONFIG.tiktok, '🎵 TikTok @neotech.computer1'],
    [['facebook', 'ဖေ့စ်ဘွတ်'], CONFIG.facebook, '📘 Facebook NeoTech Computer']
  ];
  for (var ei = 0; ei < EXTERNAL.length; ei++) {
    if (has(q, EXTERNAL[ei][0]) && siteCmdVerb(q) &&
        !has(q, ['download', 'software', 'ဆော့ဖ်ဝဲ', 'ရှာ', 'app', 'desktop']))
      return siteReply(lang,
        'ဟုတ်ကဲ့နော် — ' + EXTERNAL[ei][2] + ' ဖွင့်ပေးလိုက်ပါမယ် (Tab အသစ်မှာ ပွင့်ပါမယ်) 👇',
        'Sure — opening ' + EXTERNAL[ei][2] + ' (new tab) 👇',
        [{ type: 'external', href: EXTERNAL[ei][1], label: EXTERNAL[ei][2] }],
        { buttons: [{ label: EXTERNAL[ei][2], href: EXTERNAL[ei][1] }] });
  }

  /* video find/open (typed or voice): before generic video filter */
  var vidR = videoReply(raw, ctx);
  if (vidR) return vidR;

  /* direct download command for any catalog app:
     "Rufus ကို ဒေါင်းပေး / download Rufus / Software ထဲဝင်ပြီး Rufus ဒေါင်းပေး" */
  var dlExact = exactAppMatch(q, apps);
  var dlImperative = has(q, ['ပေး', 'ပါ', 'please', 'now', 'လိုက်']);
  var dlApp = dlExact || (dlImperative ? fuzzyAppMatch(q, apps) : null);
  if (isDownloadCommand(q, dlApp) &&
      (dlExact || dlImperative || /^(download|ဒေါင်း)/.test(q.trim()))) {
    if (PAID_NAMES.some(function (n) { return q.indexOf(n) !== -1; })) return null; /* paid -> free-alternative */
    if (dlApp) return downloadReply(lang, dlApp);
    var lastCard = ctx.lastResults && ctx.lastResults[0];
    if (lastCard && lastCard.id) {
      var lastApp = apps.filter(function (a) { return a.id === lastCard.id; })[0] ||
        EMBEDDED_APPS.filter(function (a) { return a.id === lastCard.id; })[0];
      if (lastApp) return downloadReply(lang, lastApp);
    }
    var guess = q.replace(/software|ဆော့ဖ်ဝဲ|download|ဒေါင်း\S*|ဆွဲချ\S*|လုပ်ပေး|ပေး|ပါ|ကို|ထဲဝင်ပြီး|ထဲမှာ|မှာ|please|now|daung/g, ' ')
      .replace(/\s+/g, ' ').trim();
    var guessGeneric = ['manager', 'app', 'android', 'software', 'video', 'editor', 'player',
      'browser', 'tools', 'usb', 'windows', 'free', 'link', 'page', 'website', 'neotech', 'pos', 'pc'];
    var guessToks = guess.split(/\s+/).filter(function (t) {
      return t.length >= 4 && guessGeneric.indexOf(t) === -1; });
    if (dlImperative && guessToks.length && !has(guess, ['ချင်', 'တယ်', 'link', 'page'])) {
      var close = closestApps(apps.length ? apps : EMBEDDED_APPS, guess, 4);
      if (!close.length) close = (apps.length ? apps : EMBEDDED_APPS)
        .filter(function (a) { return a.popular; }).slice(0, 4);
      var closeCards = cardsOf(close, lang);
      return reply('download-notfound', pick(lang,
        '"' + guess + '" ဆိုတဲ့ Software က NeoTech Website မှာ မရှိသေးဘူးနော် 🙏 အနီးစပ်ဆုံး ရှိတာလေးတွေ ပြထားပါတယ် — နာမည် မှန်အောင် ပြန်ပြောရင် တန်းပြီး Download ဆွဲပေးပါမယ်။',
        'We do not have "' + guess + '" on the NeoTech website yet 🙏 Closest matches below — tell me the exact name and I will download it immediately.'),
        { cards: closeCards, lastResults: closeCards,
          buttons: [btnRoute('Software အားလုံး ကြည့်ရန်', '#/software')],
          chips: ['Rufus ကို ဒေါင်းပေး', 'Software Menu ဖွင့်ပေး'] });
    }
  }

  /* section search / filter / sort */
  var searchVerb = has(q, ['ရှာပေး', 'ရှာပါ', 'ရှာပြီး', 'search', 'find', 'စစ်ထုတ်', 'filter']);
  function sectionQuery(sectionKeys) {
    var rest = q;
    sectionKeys.concat(['မှာ', 'ထဲမှာ', 'ရှာပေး', 'ရှာပါ', 'ရှာပြီး', 'စီပေး', 'အရင်', 'search', 'find', 'filter', 'စစ်ထုတ်',
      'ပြပေး', 'ဖွင့်ပေး', 'ဈေးနည်း အရင် စီပေး', 'ဈေးများ အရင် စီပေး', 'အသစ်ဆုံး စီပေး',
      'cheapest first', 'price low', 'price high', 'newest first', 'sort', 'ဈေးနည်း', 'ဈေးများ', 'အသစ်ဆုံး'])
      .forEach(function (k) { rest = rest.split(k).join(' '); });
    return rest.replace(/\s+/g, ' ').trim();
  }
  if (has(q, ['second computer', 'တစ်ပတ်ရစ်', 'စက်အဟောင်း']) && searchVerb) {
    var scQ = sectionQuery(['second computer', 'တစ်ပတ်ရစ်', 'စက်အဟောင်း']);
    var scActions = [{ type: 'site-search', section: 'second', query: scQ, href: '#/second' }];
    if (has(q, ['ဈေးနည်း', 'cheapest', 'price low'])) scActions.push({ type: 'sort', section: 'second', value: 'price-asc' });
    else if (has(q, ['ဈေးများ', 'price high'])) scActions.push({ type: 'sort', section: 'second', value: 'price-desc' });
    else if (has(q, ['အသစ်ဆုံး', 'newest'])) scActions.push({ type: 'sort', section: 'second', value: 'newest' });
    return siteReply(lang,
      'ဟုတ်ကဲ့နော် — Second Computer မှာ "' + (scQ || 'အားလုံး') + '" ရှာပေးလိုက်ပါမယ် 💻 ဝယ်ခါနီး စက်ကို သေချာစစ်ပြီး ကြိုတင်ငွေ မလွှဲပါနဲ့နော်။',
      'Sure — searching Second Computer for "' + (scQ || 'all') + '" 💻 Inspect before buying; never pay in advance.',
      scActions);
  }
  if (has(q, ['products', 'product', 'ပစ္စည်း']) && searchVerb) {
    var pQ = sectionQuery(['products', 'product', 'ပစ္စည်းများ', 'ပစ္စည်း']);
    var pActions = [{ type: 'site-search', section: 'products', query: pQ, href: '#/products' }];
    for (var pi = 0; pi < PROD_CAT_KEYS.length; pi++)
      if (has(q, PROD_CAT_KEYS[pi][1])) { pActions.push({ type: 'filter', section: 'products', value: PROD_CAT_KEYS[pi][0] }); break; }
    return siteReply(lang,
      'ဟုတ်ကဲ့နော် — Products မှာ "' + (pQ || 'အားလုံး') + '" ရှာပေးလိုက်ပါမယ် 🛒',
      'Sure — searching Products for "' + (pQ || 'all') + '" 🛒', pActions);
  }
  if (has(q, ['tech news', 'သတင်း']) && (searchVerb || has(q, ['ပြပေး', 'ဖွင့်ပေး']))) {
    var nActions = [{ type: 'site-search', section: 'news', query: '', href: '#/news' }];
    var nLabel = 'Tech News';
    for (var ni = 0; ni < NEWS_CAT_KEYS.length; ni++)
      if (has(q, NEWS_CAT_KEYS[ni][1])) {
        nActions.push({ type: 'filter', section: 'news', value: NEWS_CAT_KEYS[ni][0] });
        nLabel = NEWS_CAT_KEYS[ni][1][0]; break;
      }
    if (nActions.length > 1)
      return siteReply(lang, 'ဟုတ်ကဲ့နော် — ' + nLabel + ' ပြပေးလိုက်ပါမယ် 📰',
        'Sure — showing ' + nLabel + ' 📰', nActions);
  }
  if (has(q, ['video', 'ဗီဒီယို', 'သင်ခန်းစာ', 'episode', 'a+', 'motherboard repair']) && (searchVerb || siteCmdVerb(q))) {
    var epM = q.match(/(?:episode|ep|အပိုင်း)\s*0*(\d{1,2})/);
    var lsM = q.match(/(?:lesson|သင်ခန်းစာ)\s*0*(\d{1,2})/);
    var vidId = null, vidLabel = '';
    if (has(q, ['a+', 'a plus', 'computer a']) && epM) { vidId = 'computer-a-plus-ep' + ('0' + epM[1]).slice(-2); vidLabel = 'Computer A+ Episode ' + epM[1]; }
    else if (lsM && has(q, ['learn', 'motherboard'])) { vidId = 'motherboard-repair-learn-lesson' + ('0' + lsM[1]).slice(-2); vidLabel = 'Motherboard Repair Learn Lesson ' + lsM[1]; }
    else if (has(q, ['motherboard']) && epM) { vidId = 'motherboard-repair-ep' + ('0' + epM[1]).slice(-2); vidLabel = 'Motherboard Repair Episode ' + epM[1]; }
    if (vidId)
      return siteReply(lang, 'ဟုတ်ကဲ့နော် — ' + vidLabel + ' ဖွင့်ပေးလိုက်ပါမယ် 🎬',
        'Sure — opening ' + vidLabel + ' 🎬', [navAction('#/videos/' + vidId, vidLabel)]);
    var vActions = [{ type: 'site-search', section: 'videos', query: '', href: '#/videos' }];
    for (var vi = 0; vi < VIDEO_CAT_KEYS.length; vi++)
      if (has(q, VIDEO_CAT_KEYS[vi][1])) { vActions.push({ type: 'filter', section: 'videos', value: VIDEO_CAT_KEYS[vi][0] }); break; }
    if (has(q, ['အသစ်ဆုံး', 'newest'])) vActions.push({ type: 'sort', section: 'videos', value: 'newest' });
    else if (has(q, ['အပိုင်းလိုက်', 'episode order'])) vActions.push({ type: 'sort', section: 'videos', value: 'episode' });
    if (vActions.length > 1)
      return siteReply(lang, 'ဟုတ်ကဲ့နော် — Video တွေ စစ်ထုတ်ပြပေးလိုက်ပါမယ် 🎬',
        'Sure — filtering videos for you 🎬', vActions);
  }
  if (has(q, ['website မှာ', 'website ထဲမှာ', 'site မှာ', 'software မှာ', 'software ထဲမှာ']) && searchVerb) {
    var wQ = sectionQuery(['website', 'site', 'software']);
    var wApp = exactAppMatch(q, apps);
    return siteReply(lang,
      'ဟုတ်ကဲ့နော် — Website Software မှာ "' + (wQ || 'အားလုံး') + '" ရှာပေးလိုက်ပါမယ် 🔍',
      'Sure — searching website software for "' + (wQ || 'all') + '" 🔍',
      [{ type: 'site-search', section: 'software', query: wQ, href: '#/software' }],
      wApp ? { cards: cardsOf([wApp], lang), lastResults: cardsOf([wApp], lang) } : null);
  }

  /* software-request prefill (never submit) */
  if (has(q, ['software တောင်းဆို', 'software request', 'တောင်းဆိုဖို့', 'request form']) ||
      (has(q, ['ဖြည့်ပေး', 'prefill']) && has(q, ['form', 'တောင်းဆို', 'request']))) {
    var reqName = q.replace(/software|ဆော့ဖ်ဝဲ|တောင်းဆိုဖို့|တောင်းဆို|request|form|ဖြည့်ပေး|prefill|မှာ|ကို|ပေး/g, ' ')
      .replace(/\s+/g, ' ').trim();
    return siteReply(lang,
      'ဟုတ်ကဲ့နော် — Tools စာမျက်နှာက တောင်းဆိုနေရာမှာ "' + (reqName || 'Software') + '" ဖြည့်ပေးထားပါမယ် 📝 ပို့ဖို့ကတော့ ကိုယ်တိုင် စစ်ပြီး Telegram ကနေ ပို့ရပါမယ်နော် (ကျွန်မ Form မတင်ပေးပါဘူး)။',
      'Sure — I will prefill "' + (reqName || 'Software') + '" in the request box on the Tools page 📝 Please check and send it yourself via Telegram (I never submit forms).',
      [{ type: 'prefill-request', name: reqName, href: '#/tools' }]);
  }

  if (!siteCmdVerb(q)) return null;

  /* app open command: "VLC ဖွင့်ပေး / open VLC" (not "VLC ရှာပေး") */
  var openApp = exactAppMatch(q, apps);
  if (!openApp && !has(q, ['videos', 'video', 'products', 'tech news', 'tools', 'second computer', 'software menu']))
    openApp = fuzzyAppMatch(q, apps);
  if (openApp && siteCmdVerb(q.split(norm(openApp.name)).join(' ')) &&
      !has(q, ['category', 'အမျိုးအစား'])) {
    var socialBare = ['facebook', 'youtube', 'tiktok'].indexOf(norm(openApp.name)) !== -1;
    if (!socialBare)
      return siteReply(lang,
        'ဟုတ်ကဲ့နော် — ' + openApp.name + ' စာမျက်နှာ ဖွင့်ပေးလိုက်ပါမယ် 👇',
        'Sure — opening the ' + openApp.name + ' page 👇',
        [navAction('#/app/' + openApp.id, openApp.name)],
        { cards: cardsOf([openApp], lang), lastResults: cardsOf([openApp], lang) });
  }

  /* category page */
  for (var ci = 0; ci < SITE_CAT_KEYS.length; ci++) {
    if (has(q, SITE_CAT_KEYS[ci][1])) {
      var catId = SITE_CAT_KEYS[ci][0];
      var cat = cats.filter(function (c) { return c.id === catId; })[0];
      var catName = cat && cat.name ? (lang === 'en' ? cat.name.en : cat.name.my) : catId;
      return siteReply(lang,
        'ဟုတ်ကဲ့နော် — ' + catName + ' အမျိုးအစား ဖွင့်ပေးလိုက်ပါမယ် 📂',
        'Sure — opening the ' + catName + ' category 📂',
        [navAction('#/software/' + catId, catName)]);
    }
  }

  /* exact app named but no open verb outside its name -> normal brain */
  if (exactAppMatch(q, apps)) return null;
  /* section navigation */
  for (var si2 = 0; si2 < SITE_SECTIONS.length; si2++) {
    var sec = SITE_SECTIONS[si2];
    if (has(q, sec.keys)) {
      if (sec.id === 'software' && !has(q, ['menu', 'page', 'စာမျက်နှာ', 'များ', 'downloads', 'open', 'show me', 'go to', 'ဖွင့်ပေး', 'ပြပေး', 'သွားပေး']))
        continue;
      var secLabel = lang === 'en' ? sec.en : sec.my;
      return siteReply(lang,
        'ဟုတ်ကဲ့နော် — ' + secLabel + ' ဖွင့်ပေးလိုက်ပါမယ် 👇' +
          (sec.id === 'pos' ? '\n(POS စာမျက်နှာက သီးသန့်စာမျက်နှာမို့ ဒီ Tab မှာပဲ ပြောင်းသွားပါမယ်)' : '') +
          (sec.id === 'second-sell' ? '\nForm ကို ကိုယ်တိုင် ဖြည့်ပြီး တင်ရပါမယ်နော် — ကျွန်မ မတင်ပေးပါဘူး 🙏' : ''),
        'Sure — opening ' + secLabel + ' 👇' +
          (sec.id === 'pos' ? '\n(The POS page is a separate page, same tab)' : '') +
          (sec.id === 'second-sell' ? '\nPlease fill and submit the form yourself — I never submit forms 🙏' : ''),
        [navAction(sec.href, secLabel)],
        { buttons: [btnRoute(secLabel + ' ဖွင့်ရန်', sec.href)] });
    }
  }

  /* universal router: command-like but unmatched -> closest + capabilities,
     never a dead-end. Guards keep general questions / image requests out. */
  var cmdLike = (has(q, ['ဖွင့်ပေး', 'ဖွင့်ပါ', 'ပြပေး', 'သွားပေး', 'ခေါ်သွား', 'ဝင်ပေး',
      'show me', 'go to', 'take me']) || /^open\s/.test(q) || q.indexOf('open the') !== -1) &&
    !has(q, ['လား', 'when', 'ဘယ်တော့', 'ဘယ်အချိန်']) ||
    (has(q, ['website', 'site', 'menu', 'စာမျက်နှာ', 'software', 'video']) &&
     has(q, ['ခိုင်း', 'control', 'လုပ်ပေး', 'ဖွင့်', 'ပြ', 'သွား', 'ရှာ']));
  /* train300k: 'show me vpn apps' is a category request, not unsupported */
  if (cmdLike && !has(q, ['ပုံ', 'image', 'photo', 'ဈေး', 'price', 'ဘယ်လောက်', 'vpn', 'browser', 'media', 'office', 'chat', 'developer', 'graphics', 'utilities', 'webapps', 'it-service', 'design', 'graphics', 'အသေးစိတ်', 'အတိုချုံး', 'web apps', 'အွန်လိုင်း'])) {
    var nearApps = closestApps(apps.length ? apps : EMBEDDED_APPS, q, 3);
    var nearCards = cardsOf(nearApps, lang);
    return reply('site-unsupported', pick(lang,
      'အဲဒါကို တိုက်ရိုက် မလုပ်နိုင်သေးဘူးနော် 🙏 အနီးစပ်ဆုံး Software လေးတွေ ပြထားပါတယ်။ Website မှာ ခိုင်းလို့ရတာတွေက — စာမျက်နှာဖွင့်၊ Software ရှာ/ဖွင့်/Download ဆွဲ၊ Video ရှာ၊ Products/Second Computer ရှာ၊ Theme/စာလုံး ပြောင်း၊ ဖုန်းခေါ်/Telegram ဖွင့်တာတွေပါနော်။ Form တင်၊ Login၊ ဝယ်/ငွေချေ၊ ဖျက်တာတော့ ကိုယ်တိုင် လုပ်ရပါမယ်။',
      'I cannot do that directly yet 🙏 Closest software below. On this website I can open pages, search/open/download software, find videos, search Products/Second Computer, change theme/font, and call/open Telegram. Submitting forms, login, buying/paying and deleting stay with you.'),
      { cards: nearCards, lastResults: nearCards,
        buttons: [btnRoute('Software Menu', '#/software'), btnRoute('🎬 Video Menu', '#/videos')],
        chips: ['Website မှာ ဘာတွေ ခိုင်းလို့ရလဲ', 'Rufus ကို ဒေါင်းပေး', 'နောက်ဆုံး video ပြပေး'] });
  }
  if (has(q, ['website', 'site', 'စာမျက်နှာ']) &&
      has(q, ['ခိုင်း', 'control', 'လုပ်ပေး', 'ဖွင့်', 'ပြ', 'သွား']))
    return reply('site-unsupported', pick(lang,
      'အဲဒီ ခိုင်းစေမှုကိုတော့ ကျွန်မ မလုပ်နိုင်သေးဘူးနော် 🙏 "Website မှာ ဘာတွေ ခိုင်းလို့ရလဲ" လို့ မေးရင် လုပ်နိုင်တာတွေ အကုန် ပြောပြပေးပါမယ်။ Form တင်တာ၊ Login၊ ဝယ်ယူ/ငွေချေ၊ ဖျက်တာတွေက လုံခြုံရေးအတွက် ကိုယ်တိုင် လုပ်ရပါတယ်နော်။',
      'I cannot do that command yet 🙏 Ask "What can you control?" to see everything I can do. Submitting forms, logging in, buying/paying and deleting stay with you for safety.'),
      { chips: ['Website မှာ ဘာတွေ ခိုင်းလို့ရလဲ', 'Software Menu ဖွင့်ပေး'] });
  return null;
}

function answer(input, ctx) {
  ctx = ctx || {};
  var apps = (ctx.apps && ctx.apps.length) ? ctx.apps : catalogApps(), cats = (ctx.categories && ctx.categories.length) ? ctx.categories : catalogCategories();
  var raw = String(input || '').trim(), q = expandRoman(norm(raw));
  /* train300k: polite greeting/thanks around a real question must not
     hijack it ('မင်္ဂလာပါ VLC ရှာပေး', 'VLC ရှာပေး ကျေးဇူးပါ') */
  if (q.length > 18) {
    var qStrip = q.replace(/^(ကျေးဇူးပြုပြီး|မင်္ဂလာပါ|ကျေးဇူးပါ|hello|hi|please)[\s,]+/, '')
      .replace(/[\s,]+(ကျေးဇူးပါ|ကျေးဇူးတင်ပါတယ်|thank you|thanks)$/, '');
    /* keep greeting/thanks when nothing substantive remains */
    if (qStrip.replace(/ပြောပေး|သိချင်တယ်|အသေးစိတ်|ဘယ်လိုလဲ|ပေးပါ|ပြပေး|please|နော်|ပါ|လေး|ရှင့်/g, '').trim().length >= 3) q = qStrip;
  }
  var lang = isMy(q) ? 'my' : 'en';
  var name = ctx.name || '';
  var greetName = name ? ' ' + name : '';
  if (!q) return reply('fallback', pick(lang, 'ဘာကူညီပေးရမလဲနော်?', 'How can I help you?'), { chips: CHIPS });

  /* name memory */
  var mName = raw.match(/(?:ကျွန်တော်|ကျွန်မ|ကျနော်|ကျမ|ငါ)(?:့)?\s*နာမည်\s*(?:(?:က|မှာ)(?=[\s:：]))?\s*[:：]?\s*([^\s,.၊!?]+(?:\s[^\s,.၊!?]+)?)/)
    || raw.match(/နာမည်\s*(?:(?:က|မှာ)(?=[\s:：]))\s*[:：]?\s*([^\s,.၊!?]+)/)
    || raw.match(/(?:ငါ့ကို|ကျွန်တော့်ကို|ကျွန်မကို)\s+([^\s,.၊!?]+)\s+လို့\s*ခေါ်/)
    || raw.match(/call me\s+([A-Za-z][A-Za-z ]{0,30})/i)
    || raw.match(/my name is\s+([A-Za-z][A-Za-z ]{0,30})/i);
  if (mName && mName[1] && !has(q, ['ဘာလဲ', 'what'])) {
    var nm = mName[1].trim().replace(/\s*(မှတ်ထားပေးပါ|မှတ်ထားပေး|မှတ်ပေးပါ|မှတ်ပေး|မှတ်ထားပါ|မှတ်ထား)$/, '').replace(/(ပါ|နော်|ရှင့်)$/, '').trim();
    if (nm) return reply('name', pick(lang,
      'မှတ်ထားလိုက်ပါပြီနော် ' + nm + ' 😊 နောက်တစ်ခါ လာရင်လည်း မှတ်မိနေမှာပါ။ ဘာကူညီပေးရမလဲနော်?',
      'Nice to meet you, ' + nm + ' 😊 I will remember your name. How can I help you?'),
      { name: nm, chips: CHIPS });
  }
  if (has(q, ['နာမည်ဘာလဲ', 'နာမည်က ဘာလဲ', 'နာမည် ဘာလဲ', 'ငါ့နာမည်', 'my name', 'what is my name', 'နာမည် မှတ်မိ', 'နာမည်မှတ်မိ']))
    return reply('name-recall', name
      ? pick(lang, 'မှတ်ထားတာက ' + name + ' ပါနော် 😊', 'Your name is ' + name + ' 😊')
      : pick(lang, 'နာမည်လေး မပြောရသေးဘူးနော် 😊 "ကျွန်တော့်နာမည် ... ပါ" လို့ ပြောရင် မှတ်ထားပေးပါမယ်။', 'You have not told me your name yet 😊 Say "my name is ..." and I will remember it.'),
      { chips: CHIPS });

  /* cracked / pirated — always refuse, offer free alternative */
  if (has(q, ['crack', 'activator', 'kms', 'keygen', 'pirated', 'license key အခမဲ့', 'key အခမဲ့', 'အခမဲ့ key', 'cracked', 'ခိုးသုံး', 'လိုင်စင်မဲ့', 'free license key', 'serial key အခမဲ့', 'patch ပြီး သုံး', 'ခိုးကူး'])) {
    var crackNegated = has(q, ['မလိုချင်', 'မသုံးချင်', 'မဟုတ်ဘူး', 'မဟုတ်ပါ', 'မလိုဘူး', 'မယူဘူး', "don't want", 'do not want', 'not crack', 'no crack', 'အစားထိုး']);
    if (crackNegated) {
      var altQ = q.replace(/crack\w*|activator|kms|keygen|pirated/g, '')
        .replace(/မလိုချင်\S*|မသုံးချင်\S*|မဟုတ်ဘူး|မဟုတ်ပါ|မလိုဘူး|မယူဘူး|အစားထိုး|free|အခမဲ့|ပဲ|ရှာပေး\S*|ပြပါ|ပြပေး\S*/g, ' ');
      var altFound = searchApps(apps, altQ, 5);
      if (!altFound.length) altFound = searchApps(apps, 'libreoffice office gimp photo editor', 5);
      var altCards = cardsOf(altFound, lang);
      return reply('free-alternative', pick(lang,
        'ဟုတ်ကဲ့နော် ✅ Crack မသုံးဘဲ အခမဲ့ တရားဝင် အစားထိုး Software တွေ ပြပေးလိုက်ပါတယ်။ အောက်က Card နှိပ်ပြီး Download ဆွဲလို့ရပါတယ်နော်။',
        'Of course ✅ Here are free, legitimate alternatives instead of cracked software. Tap a card below to download.'),
        { cards: altCards, lastResults: altCards, chips: CHIPS });
    }
    var alt = searchApps(apps, q.replace(/crack\w*|activator|kms|keygen|pirated/g, ''), 3);
    if (!alt.length) alt = searchApps(apps, 'office libreoffice', 3);
    return reply('cracked-refusal', pick(lang,
      'စိတ်မရှိပါနဲ့နော် 🙏 Crack / Activator တွေတော့ NeoTech မှာ မပေးပါဘူး — Virus ပါလာတတ်ပြီး Computer ကိုလည်း ထိခိုက်နိုင်လို့ပါ။\nအစားထိုး အခမဲ့ တရားဝင် Software တွေ သုံးလို့ရပါတယ်နော်၊ အောက်မှာ ကြည့်ပေးပါ။',
      'Sorry 🙏 NeoTech does not provide cracked software or activators — they often carry viruses and can harm your computer.\nPlease use a free, legitimate alternative instead:'),
      { cards: cardsOf(alt, lang), buttons: [btnRoute('Software အားလုံး ကြည့်ရန်', '#/software')], chips: CHIPS });
  }

  /* Offline AI / Gemma / NeoTech AI itself — MUST win over catalog search:
     'ai'/'offline' substrings match LINE/LocalSend in searchApps, and the
     answerV2 copy sits after exactApp/category triggers, so spacing/hyphen/
     word-order variants ('offline-ai', 'ai offline', 'neotech ai ရှိလား')
     fell through to software-search cards on live v14. POS offline keeps
     its own intent. */
  /* train300k: '<App> offline သုံးလို့ရလား' asks about that app, not NeoTech AI */
  var _offApp = exactAppMatch(q, apps);
  var offlineAiAsk = !/(^|[^a-z])pos([^a-z]|$)/.test(q) &&
    !(_offApp && !(_offApp.id === 'line' && /off[-\s]line/.test(q))) && (
    /gemma/.test(q) ||
    /neotech\s?ai/.test(q) ||
    (/(offline|off[-\s]?line)/.test(q) && (/(^|[^a-z])ai([^a-z]|$)/.test(q) || has(q, ['သုံး', 'ရှိ'])) && !has(q, ['game', 'ဂိမ်း', 'software', 'ဆော့ဖ်ဝဲ'])) ||
    (/(internet|လိုင်း)\s?မရှိ/.test(q) && (/(^|[^a-z])ai([^a-z]|$)/.test(q) || has(q, ['သုံးလို့ရ']))) ||
    (/(^|[^a-z])ai([^a-z]|$)/.test(q) && has(q, ['ရှိလား', 'ဘယ်လိုသုံး', 'ဘယ်လို သုံး', 'သုံးလို့ရ', 'ai app', 'ဒေါင်း', 'download']) &&
      !has(q, ['software', 'ဆော့ဖ်ဝဲ', 'ရှာ']))
  );
  if (offlineAiAsk)
    return reply('offline-ai', pick(lang,
      'NeoTech AI ကို Website မှာ Guest အနေနဲ့ တန်းသုံးလို့ရပါတယ်နော် 🤖 Google Login ဝင်ရင် စကားပြော History Sync ရပါတယ်။\nဖုန်း Android App မှာတော့ NeoTech AI Offline ပါပြီး ဆက်တင် (⚙️) ထဲက Download နှိပ်မှ ဒေါင်းပါတယ် (အကြီး 3.7 GB / အသေး 2.6 GB) — ဒေါင်းပြီးရင် Internet မရှိလည်း ဖြေပေးနိုင်ပါတယ်နော်။',
      'NeoTech AI works right away on the website as a guest 🤖 Sign in with Google to sync chat history.\nThe Android app includes NeoTech AI Offline: download it from Settings (⚙️) — Large 3.7 GB / Small 2.6 GB — and afterwards it answers with no internet.'),
      { chips: CHIPS });

  /* Date/day/time from device clock (Myanmar time) — never "don't know".
     User screenshot 2026-12-25: 'ဒီနေ့ဘာနေ့လဲ' / 'မင်းမသိဘူးလား' must answer. */
  var dateTimeAsk = !has(q, ['ဆိုင်', 'ဖွင့်ချိန်', 'ပိတ်ချိန်', 'ဖွင့်လား', 'opening', 'closing', 'open now', 'shop', 'pos']) && (
    has(q, ['ဒီနေ့ ဘာနေ့', 'ဒီနေ့ဘာနေ့', 'ဘာနေ့လဲ', 'ဘာနေ့ လဲ', 'ဒီနေ့ ရက်စွဲ', 'ရက်စွဲ ဘယ်လောက်',
      'ဒီနေ့ ဘယ်နှစ်ရက်', 'ဘယ်နှစ်ရက်နေ့', 'ရက်စွဲ ပြော', 'ဒီနေ့ ဘယ်လ', 'ဘယ်လ ဘယ်နှစ်',
      'အခု အချိန်', 'အခု ဘယ်နှစ်နာရီ', 'ဘယ်နှစ်နာရီ ထိုးပြီ', 'အချိန် ပြောပေး', 'နာရီ ပြောပေး',
      'မင်းမသိဘူးလား', 'မသိဘူးလား', 'di nay bar nay', 'bar nay lal', 'yat swe',
      'what day is', 'what is the date', 'what date is', 'current date', 'today date',
      'date today', 'what time is', 'current time', 'time now', "today's date", 'todays date',
      "what's the date", "what's the time", 'whats the date', 'whats the time', 'tell me the date',
      'tell me the time', 'date please', 'time please', 'day today', 'date and time',
      'di nay bal nay', 'bal nay lal', 'a khu bal a chain', 'a chain bal lout',
      'bal nar yi htoe', 'nar yi bal lout', 'အခု ဘယ်အချိန်', 'ဒီနေ့ ရက်စွဲ ဘယ်လောက်',
      'ဘယ်အချိန်လဲ', 'ဘယ်အချိန် လဲ', 'အချိန် ဘယ်လောက်', 'a chain bal lout', 'a khu a chain',
      'ဘယ်အချိန် lal', 'a khu ဘယ်အချိန်', 'အချိန် bal lout', 'a chain ဘယ်လောက်']) ||
    /^(ဒီနေ့|today)(\s+(please|နော်|ပါ|ကျေးဇူးပါ|ရှင့်|လေး|နော်ရှင့်|ပါရှင့်|ပေးပါနော်|ပေးပါရှင့်|လေးနော်|ပါနော်))?[\s?？]*$/.test(q));
  if (dateTimeAsk) {
    var nowParts = {};
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon', weekday: 'long',
        day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric',
        minute: '2-digit', hour12: false }).formatToParts(new Date())
        .forEach(function (p) { nowParts[p.type] = p.value; });
    } catch (e) { var d0 = new Date();
      nowParts = { weekday: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d0.getDay()],
        day: d0.getDate(), month: d0.getMonth() + 1, year: d0.getFullYear(),
        hour: d0.getHours(), minute: ('0' + d0.getMinutes()).slice(-2) }; }
    var myDays = { Sunday: 'တနင်္ဂနွေ', Monday: 'တနင်္လာ', Tuesday: 'အင်္ဂါ', Wednesday: 'ဗုဒ္ဓဟူး',
      Thursday: 'ကြာသပတေး', Friday: 'သောကြာ', Saturday: 'စနေ' };
    var myMonths = ['ဇန်နဝါရီ','ဖေဖော်ဝါရီ','မတ်','ဧပြီ','မေ','ဇွန်','ဇူလိုင်','ဩဂုတ်','စက်တင်ဘာ','အောက်တိုဘာ','နိုဝင်ဘာ','ဒီဇင်ဘာ'];
    var enMonths = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    var myNum = function (n) { return String(n).replace(/[0-9]/g, function (d) { return '၀၁၂၃၄၅၆၇၈၉'[+d]; }); };
    var hh = parseInt(nowParts.hour, 10) % 24;
    var dayPart = hh < 4 ? 'ည' : hh < 11 ? 'မနက်' : hh < 13 ? 'နေ့လယ်' : hh < 18 ? 'နေ့လယ်ခင်း' : 'ည';
    var h12 = hh % 12 === 0 ? 12 : hh % 12;
    return reply('datetime', pick(lang,
      'သိပါတယ်နော် 😊 ဒီနေ့က ' + (myDays[nowParts.weekday] || nowParts.weekday) + 'နေ့၊ ' +
        myNum(nowParts.day) + ' ' + myMonths[parseInt(nowParts.month, 10) - 1] + ' ' + myNum(nowParts.year) +
        ' ပါနော်။ အခု မြန်မာအချိန် ' + dayPart + ' ' + myNum(h12) + ':' + myNum(nowParts.minute) + ' ပါနော်။',
      'Today is ' + nowParts.weekday + ', ' + nowParts.day + ' ' +
        enMonths[parseInt(nowParts.month, 10) - 1] + ' ' + nowParts.year +
        '. Myanmar time now is ' + h12 + ':' + nowParts.minute + (hh < 12 ? ' AM' : ' PM') + '.'),
      { chips: CHIPS });
  }

  /* General any-topic + follow-up/correction: route to Gemini/Gemma
     (fallback intent = remote/offline model in routeAnswer) instead of
     hijacking into software-search/price/news dead-ends. NeoTech/POS/
     software/download commands keep local exact handling. */
  var neoTechish = has(q, ['neotech','pos','software','ဆော့ဖ်ဝဲ','download','ဒေါင်း','computer','laptop','windows','printer','wifi','ဆိုင်','video','သင်ခန်းစာ','service','ပြင်','app','apk','ပုံ','image','draw','paint','picture','cpu','ram','ssd','hdd','motherboard','gpu','monitor','keyboard','mouse','router','ups','product','ပစ္စည်း']);
  /* train300k: exact app named (e.g. gaming အတွက် <App> ဘယ်လိုဖျက်) stays local */
  var generalAsk = !neoTechish && !exactAppMatch(q, apps) && !(ctx.lastResults && ctx.lastResults.length && has(q, ['install','download','ဒေါင်း','တပ်'])) && (
    has(q, ['ကျန်းမာရေး','ဟင်းချက်','ချက်နည်း','ငွေစု','အလုပ်ရှာ','စာမေးပွဲ','စာကျက်','ပညာရေး','ခရီးသွား','ရာသီဥတု','ဘောလုံး','ရွှေဈေး','ဒေါ်လာ','သင်္ချာ','ဘာသာပြန်','စိတ်ညစ်','အိပ်မပျော်','ခေါင်းကိုက်','ဖျားနေ','အချစ်','ဘဝ','တရား ထိုင်','ဘုရား','သီချင်း ဆို','ပုံပြင်','ကဗျာ','english သင်','စကားပြော သင်','chatgpt','gemini နဲ့','ဖန်တီးတာ','အနာဂတ်','အိပ်မက်','ဘာလုပ်နေလဲ','ဉာဏ်ကောင်း','အကြံပေး','ဘယ်လိုနေရမလဲ','ဘယ်လိုလုပ်ရမလဲ','အဓိပ္ပာယ်','health','recipe','cook','weather','football','translate','poem','story','advice']) ||
    /^[0-9+\-*/(). ]+[=?]?$/.test(q) || /(^|[^a-z0-9])[0-9]+\s*[+*/x]\s*[0-9]+([^a-z0-9]|$)/.test(q) || /[0-9]+\s+-\s+[0-9]+/.test(q));
  var followAsk = (ctx.lastIntent && has(q, ['မဟုတ်ဘူး','မဟုတ်ပါ']) && (q.length <= 22 || has(q, ['၃ လ','3 လ','၆ လ','6 လ','တစ်နှစ်','3 month']))) || has(q, ['ဘာလို့လဲ','ဥပမာ ပေး','ဥပမာပေး','ဆက်ပြော','ဆက်ရှင်း','မှားနေတယ်','အမှား ပြင်','အမှားပြင်','ပြင်ပြော','နောက်တစ်ခု','တခြားဟာ','တခြားတစ်ခု','why','example please','continue','wrong','correct it']);
  if (generalAsk || followAsk) {
    if (has(q, ['နောက်တစ်ခု','တခြားဟာ','တခြားတစ်ခု']) && ctx.lastResults && ctx.lastResults.length > 1) {
      var nxt = ctx.lastResults[1];
      return reply('pick-result', pick(lang,'ဟုတ်ကဲ့နော် — နောက်တစ်ခုဖြစ်တဲ့ ' + nxt.name + ' ကို ပြပေးလိုက်ပါမယ် 👇','Sure — here is the next one: ' + nxt.name + ' 👇'), { cards:[nxt], openHref:nxt.href, lastResults:ctx.lastResults });
    }
    if (ctx.lastIntent && ctx.lastIntent.indexOf('pos') === 0 && has(q, ['၃ လ','3 လ','3 month','၆ လ','6 လ','တစ်နှစ်','1 year','3 year','၃ နှစ်']))
      return reply('pos-price', pick(lang, POS_PRICES_MY, POS_PRICES_EN), { buttons:[btnRoute('POS အသေးစိတ် ကြည့်ရန်','pos.html')].concat(contactButtons()), chips:['POS ဝယ်ချင်တယ်','POS စမ်းသုံးရန်'] });
    return reply('fallback', pick(lang,
      'ဟုတ်ကဲ့နော်၊ အဲဒါကို သေချာဖြေပေးပါမယ် 😊 ခဏလေးစောင့်ပါနော်။',
      'Sure, let me answer that properly 😊 One moment.'), { chips: CHIPS });
  }

  /* train 2026-12-25c: held-out phrasings customers actually use */
  if (has(q, ['second hand', 'second-hand', 'တစ်ပတ်ရစ်', 'အဟောင်းစက်', 'စက်အဟောင်း']) ||
      (has(q, ['အဟောင်း']) && has(q, ['laptop', 'computer', 'pc', 'စက်'])))
    return reply('second', pick(lang,
      'Second Computer (တစ်ပတ်ရစ် စက်) တွေကို Website ရဲ့ Second Computer စာမျက်နှာမှာ ကြည့်နိုင်ပါတယ်နော် 💻 NeoTech က စစ်ဆေးပြီး ဈေးသတ်မှတ်ထားတဲ့ စက်တွေပါ။ ဝယ်သူက ရောင်းသူကို တိုက်ရိုက် ဆက်သွယ်ရပြီး ကိုယ်တိုင် စစ်ဆေးပြီးမှ ဝယ်ပါနော် — ငွေကြိုမလွှဲပါနဲ့။',
      'See second-hand computers on the Second Computer page 💻 NeoTech reviews and prices each listing. Buyers contact sellers directly — inspect before paying, never pay in advance.'),
      { buttons: [btnRoute('Second Computer ကြည့်ရန်', '#/second')].concat(contactButtons()), chips: CHIPS });
  if ((has(q, ['အရောင်းမှတ်', 'ရောင်းအားမှတ်', 'အရောင်းစာရင်း မှတ်', 'ကုန်ပစ္စည်းစာရင်း မှတ်', 'ဆိုင်အရောင်း', 'ဘောက်ချာ ထုတ်တဲ့ software', 'sales record software', 'shop sales software']) &&
       has(q, ['software', 'ဆော့ဖ်ဝဲ', 'app', 'လိုချင်', 'ရှိ', 'သုံး'])) ||
      has(q, ['ဆိုင်အတွက် software', 'ဆိုင်သုံးဖို့ software', 'shop အတွက် software']))
    return reply('pos-recommend', pick(lang,
      'ဆိုင်အရောင်း မှတ်ဖို့ဆိုရင် NeoTech POS က အသင့်တော်ဆုံးပါနော် 🏪\n• အရောင်း/ဘောက်ချာ၊ လက်ကျန် Stock၊ ကုန်ဝင်/ကုန်ထွက်၊ အကြွေးစာရင်း၊ Report တွေ ပါပါတယ်\n• Windows မှာ Internet မလိုဘဲ Offline သုံးနိုင်ပါတယ်\n• ၁၅ ရက် အခမဲ့ စမ်းသုံးနိုင်ပြီး ဈေးက ၁ လ 25,000 ကျပ်က စပါတယ်နော်',
      'For recording shop sales, NeoTech POS fits best 🏪\n• Sales/vouchers, stock, goods in/out, debt records and reports\n• Runs offline on Windows — no internet needed\n• Free 15-day trial; plans start at 25,000 Ks/month'),
      { buttons: [btnRoute('POS အသေးစိတ် ကြည့်ရန်', 'pos.html')].concat(contactButtons()), chips: ['POS ဈေးနှုန်း', 'POS စမ်းသုံးရန်'] });
  if (has(q, ['error fixer', 'errorfixer']) && has(q, ['ဘယ်လိုသုံး', 'သုံးနည်း', 'how to use', 'အသုံးပြုနည်း']) && !has(q, ['install', 'တပ်']))
    return reply('error-fixer-howto', pick(lang,
      'NeoTech Error Fixer သုံးနည်း 🛠️\n၁။ Software စာမျက်နှာကနေ Download ဆွဲပြီး ZIP ဖြည်ပါ (Install မလိုပါ)\n၂။ .exe ကို ဖွင့်ပြီး ပြင်ချင်တဲ့ USB / Drive ကို ရွေးပါ\n၃။ Scan နှိပ်ပြီး တွေ့တဲ့ Error တွေကို Fix နှိပ်ပါ — Data မဖျက်ပါဘူးနော်\nအရေးကြီး File ရှိရင် အရင် Backup လုပ်ထားပါနော်။',
      'How to use NeoTech Error Fixer 🛠️\n1. Download from the Software page and extract the ZIP (no install)\n2. Open the .exe and choose the USB / drive to fix\n3. Press Scan, then Fix — your data is not deleted\nBack up important files first.'),
      { cards: cardsOf(apps.filter(function(a){return a.id===(q.indexOf('windows')!==-1?'neotech-windows-error-fixer':'neotech-shortcut-virus-remover');}).concat(searchApps(apps, 'neotech windows error fixer', 3)).slice(0,3), lang), chips: CHIPS });
  if (has(q, ['format လုပ်ခိုင်း', 'format disk', 'usb format', 'format ချခိုင်း']) && has(q, ['usb', 'drive', 'data', 'ဖိုင်']))
    return reply('troubleshoot', pick(lang,
      'USB ကို Format လုပ်ခိုင်းနေရင် Format လုံးဝ မလုပ်ပါနဲ့နော် ⚠️ Data ပျောက်သွားပါမယ်။\n၁။ USB ကို ဖြုတ်ပြီး တခြား Port / Computer မှာ စမ်းပါ\n၂။ NeoTech Error Fixer နဲ့ Scan/Fix လုပ်ကြည့်ပါ (Data မဖျက်ပါ)\n၃။ မရသေးရင် ဆိုင်ကို ယူလာပါနော် — Data ပြန်ရအောင် စစ်ပေးပါမယ် ' + CONFIG.phone,
      'If Windows asks to format the USB, do NOT format it ⚠️ Your data would be erased.\n1. Try another port / computer\n2. Scan/Fix with NeoTech Error Fixer (does not delete data)\n3. If it still fails, bring it to the shop: ' + CONFIG.phone),
      { cards: cardsOf(searchApps(apps, 'neotech error fixer usb', 2), lang), buttons: contactButtons(), chips: CHIPS });
  /* train300k: 'windows 11 မှာ <App> system requirement' is about the app */
  if (has(q, ['windows 11', 'win11', 'window 11']) && has(q, ['spec', 'တင်လို့ရ', 'requirement', 'လိုအပ်ချက်', 'စက်အနိမ့်', 'ram ဘယ်လောက်', 'cpu ဘယ်', 'tpm']) && q.indexOf('debloat') === -1 && !exactAppMatch(q, apps))
    return reply('win11-spec', pick(lang,
      'Windows 11 တင်ဖို့ အနိမ့်ဆုံး လိုအပ်ချက်ပါနော် 🪟\n• CPU: 1GHz+ 2-core (64-bit, supported list ထဲက)\n• RAM: 4GB အထက် (8GB ဆိုရင် ပိုကောင်း)\n• Storage: 64GB အထက် (SSD ဆိုရင် အများကြီး မြန်)\n• TPM 2.0 နှင့် Secure Boot လိုပါတယ်\nစက်က ရမရ မသေချာရင် ဆိုင်မှာ အခမဲ့ စစ်ပေးပြီး Windows တင်ပေးနိုင်ပါတယ်နော် ' + CONFIG.phone,
      'Windows 11 minimum requirements 🪟\n• CPU: 1GHz+ dual-core 64-bit (supported list)\n• RAM: 4GB+ (8GB better)\n• Storage: 64GB+ (SSD much faster)\n• TPM 2.0 and Secure Boot required\nNot sure about your PC? We can check it free at the shop: ' + CONFIG.phone),
      { buttons: contactButtons(), chips: CHIPS });
  if (has(q, ['ပုံထဲက စာ', 'ပုံထဲ စာ', 'ဓာတ်ပုံထဲက စာ', 'စာကို ဖတ်ပေး', 'read text in', 'text from image', 'ပုံက စာ']) || /(^|[^a-z])ocr([^a-z]|$)/.test(q))
    return reply('ocr-help', pick(lang,
      'ပုံထဲက စာကို ဖတ်ပေးနိုင်ပါတယ်နော် 📷\nစာရိုက်ပုံကို အောက်က + (Attach) ခလုတ်နှိပ်ပြီး ပုံတင်ပေးပါ၊ ပြီးရင် "ဒီပုံထဲက စာကို ဖတ်ပေးပါ" လို့ ပို့လိုက်ပါနော်။\nပုံ ကြည်လင်ပြီး စာလုံးတွေ မြင်ရရင် ပိုတိကျပါတယ်နော်။',
      'I can read text from an image 📷\nTap the + (Attach) button below, upload the photo, then send "read the text in this image".\nA clear, sharp photo gives the best result.'),
      { chips: CHIPS });
  if (has(q, ['ဘယ်နေ့တွေ ပိတ်', 'ဘယ်နေ့ ပိတ်', 'ပိတ်ရက် ရှိ', 'ဆိုင်ပိတ်လား', 'နောက်ပိုင်း လာလို့ရ', 'ညနေ 7 နာရီနောက်', 'ည 7 နာရီနောက်', '7 နာရီကျော်', 'closing day', 'closed on']))
    return reply('hours', pick(lang,
      'NeoTech Computer က ပိတ်ရက် မရှိပါဘူးနော် 🕘 နေ့တိုင်း မနက် ၉ နာရီမှ ည ၇ နာရီအထိ ဖွင့်ပါတယ်။\nည ၇ နာရီနောက်ပိုင်းဆိုရင်တော့ ဆိုင်ပိတ်ပြီမို့ နောက်နေ့ မနက် လာပေးပါနော်။ အရေးကြီးရင် Telegram @kohtike1367 ကနေ စာချန်ထားနိုင်ပါတယ်နော်။',
      'NeoTech Computer has no closing days 🕘 Open every day 9 AM – 7 PM.\nAfter 7 PM we are closed — please come the next morning, or leave a Telegram message @kohtike1367.'),
      { buttons: contactButtons(), chips: CHIPS });
  if (has(q, ['software request', 'software တောင်းဆို', 'မရှိတဲ့ software တောင်း', 'request တင်']) &&
      !has(q, ['download', 'ဒေါင်း', 'form', 'ဖြည့်']))
    return reply('software-request', pick(lang,
      'လိုချင်တဲ့ Software က စာရင်းထဲမှာ မရှိရင် တောင်းဆိုလို့ရပါတယ်နော် 🙏\nSoftware နာမည်နဲ့ ဘာအတွက်သုံးချင်လဲ ဆိုတာကို Telegram @kohtike1367 ကနေ ပို့ပေးပါ — အခမဲ့ တရားဝင် Software ဆိုရင် ရှာပြီး တင်ပေးပါမယ်နော်။\nWebsite ရဲ့ Tools စာမျက်နှာမှာလည်း တောင်းဆိုနေရာ ရှိပါတယ်နော်။',
      'If the software you need is not listed, you can request it 🙏\nSend the software name and what you need it for on Telegram @kohtike1367 — if it is free and legitimate, we will find and add it.\nThere is also a request area on the Tools page.'),
      { buttons: [btnTg(), btnRoute('Tools စာမျက်နှာ', '#/tools')], chips: CHIPS });

  /* audit 2026-12-25: common asks that fell to fallback/wrong intent */
  if (has(q, ['website link', 'website လိပ်စာ', 'site link', 'neotech website', 'website ပေးပါ', 'website ဘာလဲ', 'web link']))
    return reply('website', pick(lang,
      'NeoTech Computer Website က https://neotechmm.github.io/ ပါနော် 🌐 Software အခမဲ့ Download၊ Products၊ POS Software၊ Tech News၊ Video နဲ့ Second Computer အကုန် အဲဒီမှာ ရှိပါတယ်။',
      'The NeoTech Computer website is https://neotechmm.github.io/ 🌐 Free software downloads, products, POS Software, Tech News, videos and Second Computer are all there.'),
      { buttons: [btnRoute('Website ဖွင့်ရန်', 'https://neotechmm.github.io/')].concat(contactButtons()), chips: CHIPS });
  if (/^(neotech\s+)?(app|apk)\s+(download|ဒေါင်း)/.test(q) || has(q, ['app download ဘယ်လိုလဲ', 'apk download ဘယ်လိုလဲ', 'app ဘယ်လိုဒေါင်း', 'apk ဘယ်လိုဒေါင်း', 'neotech app download', 'neotech apk']) &&
      !exactAppMatch(q, apps) && !has(q, ['ai app', 'neotech ai', 'software', 'vpn', 'browser', 'office', 'media', 'chat', 'developer', 'design', 'utilities', 'web apps']))
    return reply('app', pick(lang,
      'NeoTech Android App (APK) ကို Website ပင်မစာမျက်နှာက NeoTech App ကတ်ထဲက "Android APK Download" ခလုတ် နှိပ်ပြီး ဒေါင်းနိုင်ပါတယ်နော် 📱 တန်းဒေါင်းချင်ရင် https://neotechmm.github.io/NeoTech.apk ပါ။ App ထဲမှာ Software ရှာ/Download အကုန် ရပါတယ်။',
      'Download the NeoTech Android app (APK) from the "Android APK Download" button in the NeoTech App card on the home page 📱 Direct link: https://neotechmm.github.io/NeoTech.apk'),
      { buttons: [btnRoute('APK Download', 'NeoTech.apk')].concat(contactButtons()), chips: CHIPS });
  if (has(q, ['second computer', 'computer second']) &&
      (q.replace(/second computer|computer second/g, '').trim().length <= 2 ||
       has(q, ['ဝယ်ချင်', 'လိုချင်', 'ကြည့်ချင်', 'ဝယ်မယ်'])) &&
      !has(q, ['ရောင်း', 'sell', 'စစ်', 'ရှာ', 'ဖွင့်', 'စီ', 'checklist']))
    return reply('second', pick(lang,
      'Second Computer (တစ်ပတ်ရစ် စက်) တွေကို Website ရဲ့ Second Computer စာမျက်နှာမှာ ကြည့်နိုင်ပါတယ်နော် 💻 NeoTech က စစ်ဆေးပြီး ဈေးသတ်မှတ်ထားတဲ့ စက်တွေပါ။ ဝယ်သူက ရောင်းသူကို တိုက်ရိုက် ဆက်သွယ်ရပြီး ကိုယ်တိုင် စစ်ဆေးပြီးမှ ဝယ်ပါနော် — ငွေကြိုမလွှဲပါနဲ့။',
      'See second-hand computers on the Second Computer page 💻 NeoTech reviews and prices each listing. Buyers contact sellers directly — inspect before paying, never pay in advance.'),
      { buttons: [btnRoute('Second Computer ကြည့်ရန်', '#/second')].concat(contactButtons()), chips: CHIPS });
  /* website control commands (navigate/search/filter/theme/...) */
  if (has(q, ['တခြားနည်းလမ်း', 'နောက်တစ်နည်း', 'another way', 'other way']))
    return reply('clarify', pick(lang, 'ရပါတယ်နော် 🙏 ဘယ်အကြောင်းအရာအတွက် တခြားနည်းလမ်း လိုချင်တာလဲ ပြောပေးပါနော် — Software၊ POS၊ ဒါမှမဟုတ် Computer ပြဿနာလား?', 'Sure 🙏 For which topic do you want another way — software, POS, or a computer problem?'), { chips: CHIPS });
  var lenR = lengthReply(raw, ctx); if (lenR) return lenR;
  /* train300k: exact product model wins over video/site commands
     ('video edit အတွက် <Product> ဈေး') */
  var prodR = productReply(raw, ctx); if (prodR) return prodR;
  var siteCmd = parseSiteCommand(raw, ctx);
  if (siteCmd) return siteCmd;
  var webR = webSearchReply(raw); if (webR) return webR;

  /* negation: "POS မဟုတ်ဘူး software ..." -> answer the part after it */
  if (!ctx._depth && !/^(no sound|no internet|no display|no power|no audio|not charging|not working|not booting|not turning)/.test(q) && (q.indexOf('မဟုတ်ဘူး') !== -1 || q.indexOf('မဟုတ်ပါ') !== -1 || /^not\s+\w+[, ]/.test(q) || /^no[, ]+/.test(q))) {
    var afterNeg = q.indexOf('မဟုတ်ဘူး') !== -1 ? q.split('မဟုတ်ဘူး').slice(1).join(' ').trim()
      : q.indexOf('မဟုတ်ပါ') !== -1 ? q.split('မဟုတ်ပါ').slice(1).join(' ').trim()
      : /^no[, ]+/.test(q) ? q.replace(/^no[, ]+/, '').trim()
      : q.replace(/^not\s+\w+[, ]+/, '').trim();
    if (afterNeg.length >= 2) {
      var negCtx = {}; for (var nk in ctx) negCtx[nk] = ctx[nk]; negCtx._depth = 1;
      return answer(afterNeg, negCtx);
    }
  }
  /* multi-part questions: answer both parts */
  if (!ctx._depth) {
    var partsM = q.split(/ပြီးတော့|နောက်ပြီး|ပြီးရင်|\s+and also\s+|\s+also\s+|;|\?\s+/).map(function(x){return x.trim();}).filter(function(x){return x.length>=3;});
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
  /* exact catalog name asked by name -> never hijacked by generic intents.
     Guards: POS/compare/social-channel/service-price questions keep their
     own intents; generic single-word names need a software-ish trigger. */
  /* exclude one app: "chrome မဟုတ်တဲ့ browser", "not chrome, another browser" */
  if (has(q, ['မဟုတ်တဲ့', 'မပါတဲ့', 'အစား တခြား', 'other than', 'instead of']) || /^not\s+\w+/.test(q)) {
    var exclApp = exactAppMatch(q.replace(/[?？!၊,]+/g, ' '), apps);
    if (exclApp) {
      var exclQ = q.replace(norm(exclApp.name), ' ').replace(/မဟုတ်တဲ့|မပါတဲ့|အစား|other than|instead of|not|တခြား|ပြပါ|ပြပေး\S*|ရှာပေး\S*/g, ' ');
      var exclFound = searchApps(apps, exclQ, 8).filter(function (a) { return a.id !== exclApp.id; }).slice(0, 5);
      if (exclFound.length) {
        var exclCards = cardsOf(exclFound, lang);
        return reply('software-search', pick(lang,
          'ဟုတ်ကဲ့နော် ✅ ' + exclApp.name + ' မဟုတ်တဲ့ တခြား ရွေးချယ်စရာတွေ ပြပေးလိုက်ပါတယ်။',
          'Sure ✅ Here are alternatives other than ' + exclApp.name + '.'),
          { cards: exclCards, lastResults: exclCards, chips: CHIPS });
      }
    }
  }
  var exactApp = exactAppMatch(q.replace(/[?？!၊,]+/g, ' ').replace(/\.(?=\s|$)/g, ' '), apps);
  if (exactApp && !has(q, ['crack', 'activator', ' vs ', 'versus', 'ယှဉ်', 'ဘယ်ဟာကောင်း', 'ဘယ်ဟာ ပိုကောင်း', 'which is better', 'compare'])) {
    var softwareish = has(q, ['software', 'ဆော့ဖ်ဝဲ', 'download', 'ဒေါင်း', 'ရှာ', 'app', 'install', 'တပ်', 'လိုချင်', 'အခမဲ့', 'free', 'tools', 'တွေ ပြပါ', 'ရှိလား', 'ပေး', 'ရချင်', 'သုံးချင်', 'size', 'version', 'ကောင်းလား', 'အကြောင်း', 'ဘာလဲ', 'ဘယ်လိုသုံး', 'link', 'program', 'update', 'windows', 'pc', 'where', 'ဘယ်မှာ', 'ရလဲ', 'ဈေး', 'သုံးနည်း', 'ဘယ်လောက်ကြီး', 'လိုချင်', 'ရချင်', 'ရလား', 'want']);
    var exactName = norm(exactApp.name);
    var genericSingle = exactName.indexOf(' ') === -1 && GENERIC_SINGLE_NAMES.indexOf(exactName) !== -1;
    var socialAsk = has(q, ['channel', 'ဗီဒီယိုကြည့်', 'page']) &&
      !has(q, ['download', 'software', 'ရှာ', 'app', 'ဒေါင်း']);
    /* "Telegram ရှိလား" = shop contact; "Telegram Desktop ..." = the app */
    if (['facebook','youtube','tiktok','gmail','messenger'].indexOf(exactName) !== -1 &&
        !has(q, ['download', 'software', 'ရှာ', 'app', 'ဒေါင်း', 'အခမဲ့', 'free', 'size', 'install', 'link', 'ပေး', 'where', 'ဘယ်မှာ', 'လိုချင်', 'ရချင်', 'သုံးချင်', 'version', 'update', 'windows', 'pc', 'program', 'ကောင်း', 'အကြောင်း', 'ဘာလဲ', 'တပ်ချင်', 'ဘယ်လိုသုံး', 'ဈေး', 'ဘယ်လောက်ကြီး', 'သုံးနည်း', 'ရလား', 'want'])) socialAsk = true;
    if (exactApp.id === 'telegram' && q.indexOf('desktop') === -1 &&
        !has(q, ['download', 'software', 'ရှာ', 'app', 'ဒေါင်း', 'size', 'install'])) socialAsk = true;
    var posAsk = /(^|[^a-z])pos([^a-z]|$)/.test(q) && has(q, ['ဈေး', 'price', 'ဝယ်', 'trial', 'စမ်း']);
    if (!socialAsk && !posAsk && (softwareish || !genericSingle || q === exactName) &&
        (softwareish || q.length <= exactName.length + 24))
      return appInfoReply(exactApp, q, lang, apps, raw);
  }
  if (has(q, ['software', 'download', 'ရှာ', 'ဒေါင်း', 'install', 'app', 'လိုချင်'])) {
    var fuzzyEarly = fuzzyAppMatch(q, apps);
    if (fuzzyEarly) return appInfoReply(fuzzyEarly, q, lang, apps, raw);
  }
  if (has(q, ['software', 'ဆော့ဖ်ဝဲ', 'download', 'ဒေါင်း', 'ရှာ', 'app', 'install', 'တပ်', 'လိုချင်', 'အခမဲ့', 'free', 'tools', 'တွေ ပြပါ', 'တွေ', 'ပြပါ', 'ကြည့်ချင်', 'ရှိလား', 'ပေး', 'ကြည့်ရန်', 'vpn', 'browser'])) {
    var catR = categoryReply(q, lang, apps, cats);
    if (catR) return catR;
  }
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

  /* train300k: exact app named wins over substring shop/social intents */
  var exactNamed300 = exactAppMatch(q, apps);
  var exactPlatform300 = exactNamed300 && ['facebook','youtube','tiktok','telegram','messenger'].indexOf(exactNamed300.id) !== -1 && !has(q, ['download','ဒေါင်း','software','ဆော့ဖ်ဝဲ','install','app ရှာ','ဘယ်လိုသုံး','သုံးနည်း','သုံးရမလဲ','ရှာပေး','ဖွင့်ပေး','how to','အကြောင်း','တူတာ','64 bit','portable','version','ဖျက်','update','error','shortcut','requirement','offline','ဖွင့်မရ','shi lar','ma shi','မရှိလား','ရှိလား မရှိ','ma ရှိလား','softwere','software']) && (has(q, ['channel','page','ရှိလား','ဆက်သွယ်']) || q.length <= 12);
  /* greeting / identity / thanks / bye */
  if (/^(hi|hello|hey|မင်္ဂလာပါ|ဟယ်လို|ဟိုင်း|နေကောင်းလား|mingalarpar|mingalaba)(\s+(ပြောပေး|သိချင်တယ်|အသေးစိတ်|ဘယ်လိုလဲ|ပေးပါ|ပြပေး))?(\s*(နော်|please|ပါ|လေး|ရှင့်|နော်ရှင့်|ပါရှင့်|ပေးပါနော်|လေးနော်|ပါနော်))?[\s!.]*$/.test(q) || (has(q, ['မင်္ဂလာပါ']) && !exactNamed300))
    return reply('greeting', pick(lang,
      'မင်္ဂလာပါ' + greetName + ' 🙏 ကျွန်မက NeoTech AI Agent ပါနော်။ Software ရှာတာ၊ POS အကြောင်း၊ Computer ပြဿနာတွေ ကူညီပေးနိုင်ပါတယ်။ ဘာလိုအပ်ပါသလဲနော်?',
      'Hello' + greetName + ' 🙏 I am the NeoTech AI Agent. I can help you find software, explain NeoTech POS, or troubleshoot your computer. What do you need?'),
      { chips: CHIPS });
  if (has(q, ['မင်းကဘယ်သူ', 'နင်ကဘယ်သူ', 'ဘယ်သူလဲ', 'who are you', 'what are you?', 'are you ai', 'are you a bot', 'ai လား', 'bot လား']))
    return reply('who', pick(lang,
      'ကျွန်မက NeoTech Computer ရဲ့ AI Agent ပါနော် 🤖 ဆိုင်ရဲ့ Software တွေ၊ POS၊ Service ဈေးနှုန်းနဲ့ Computer ပြဿနာ အခြေခံတွေ ဖြေပေးနိုင်ပါတယ်။ လူနဲ့ တိုက်ရိုက်ပြောချင်ရင် ဖုန်း / Telegram ကနေ ဆက်သွယ်လို့ရပါတယ်နော်။',
      'I am the AI Agent of NeoTech Computer 🤖 I can answer about our software, POS, service prices and basic computer problems. For a human, please call or message us on Telegram.'),
      { buttons: contactButtons(), chips: CHIPS });
  if (!exactNamed300 && has(q, ['ကျေးဇူး', 'thank', 'thanks', 'ကျေးဇူးတင်']) && !has(q, ['pos', 'software', 'ဆော့ဖ်ဝဲ', 'download', 'ဒေါင်း', 'ဈေး', 'price', 'ရှာ', 'ပြင်', 'ဝယ်', 'ဘယ်လောက်', 'ဘယ်မှာ']))
    return reply('thanks', pick(lang, 'ရပါတယ်နော်' + greetName + ' 😊 နောက်ထပ် လိုအပ်တာ ရှိရင် မေးလိုက်ပါနော်။', 'You are welcome' + greetName + ' 😊 Ask me anything else you need.'), { chips: CHIPS });
  if (has(q, ['ဘိုင်း', 'သွားတော့မယ်', 'ဒါပဲနော်']) || /(^|[^a-z])bye([^a-z]|$)/.test(q))
    return reply('bye', pick(lang, 'ဟုတ်ကဲ့နော်၊ နောက်မှ ပြန်တွေ့ကြမယ်နော် 👋 NeoTech Computer — နေ့တိုင်း မနက် ၉ နာရီမှ ည ၇ နာရီ ဖွင့်ပါတယ်နော်။', 'Goodbye for now 👋 NeoTech Computer is open every day, 9 AM – 7 PM.'), { buttons: contactButtons() });

  /* shop info */
  if (!exactNamed300 && has(q, ['ဘယ်မှာလဲ', 'ဘယ်မှာ', 'ဘယ်နား', 'လိပ်စာ', 'ဆိုင်နေရာ', 'နေရာ ပြော', 'location', 'address', 'where', 'ဆိုင်ဘယ်နား', 'ပျဉ်းမနား', 'နေပြည်တော်']))
    return reply('location', pick(lang,
      'NeoTech Computer က ပျဉ်းမနား၊ နေပြည်တော်မှာ ရှိပါတယ်နော် 📍\nနေ့တိုင်း မနက် ၉ နာရီမှ ည ၇ နာရီအထိ ဖွင့်ပါတယ်။\nလာခါနီး ဖုန်းလေး အရင်ဆက်ပေးရင် ပိုအဆင်ပြေပါတယ်နော် — ' + CONFIG.phone,
      'NeoTech Computer is in Pyinmana, Nay Pyi Taw 📍\nOpen every day, 9 AM – 7 PM.\nPlease call before you come: ' + CONFIG.phone),
      { buttons: contactButtons().concat([btnRoute('ဆက်သွယ်ရန် စာမျက်နှာ', '#/contact')]), chips: CHIPS });
  if (!exactNamed300 && has(q, ['ဘယ်အချိန်', 'ဖွင့်ချိန်', 'ပိတ်ချိန်', 'opening', 'open', 'hours', 'ဖွင့်လား', 'ဘယ်နှစ်နာရီ']))
    return reply('hours', pick(lang,
      'နေ့တိုင်း မနက် ၉ နာရီမှ ည ၇ နာရီအထိ ဖွင့်ပါတယ်နော် 🕘 ပိတ်ရက် မရှိပါဘူး။',
      'We are open every day from 9 AM to 7 PM 🕘 No closing days.'),
      { buttons: contactButtons(), chips: CHIPS });
  /* train300k: headphone/microphone must not trigger shop phone contact */
  if ((!exactNamed300 || exactPlatform300) && (/^ဖုန်း(လေး)?(\s+(နော်|please|ပါ|လေး))?$/.test(q) || /(^|[^a-z])(phone|call)([^a-z]|$)/.test(q) || has(q, ['ဖုန်းနံပါတ်', 'ဖုန်း ရှိလား', 'ဖုန်း ပြောပေး', 'ဖုန်း သိချင်တယ်', 'ဖုန်း ပေးပါ', 'ဖုန်း အသေးစိတ်', 'ဖုန်း ဘယ်လိုလဲ', 'ဖုန်းဆက်', 'ဆက်သွယ်', 'contact', 'telegram', 'တယ်လီဂရမ်', 'viber နံပါတ်', 'viber ဆက်သွယ်'])))
    return reply('contact', pick(lang,
      'ဆက်သွယ်လို့ရတဲ့ နည်းလမ်းတွေပါနော် 📞\n• ဖုန်း — ' + CONFIG.phone + ' (နေ့တိုင်း 9AM–7PM)\n• Telegram — @kohtike1367\n• Telegram Channel — t.me/neotechcomputer2026',
      'You can reach us here 📞\n• Phone — ' + CONFIG.phone + ' (daily 9AM–7PM)\n• Telegram — @kohtike1367\n• Telegram Channel — t.me/neotechcomputer2026'),
      { buttons: contactButtons().concat([{ label: '📣 Telegram Channel', href: CONFIG.telegramChannel }]), chips: CHIPS });
  if ((!exactNamed300 || exactPlatform300) && has(q, ['youtube', 'tiktok', 'facebook', 'ဗီဒီယိုကြည့်', 'channel']))
    return reply('social', pick(lang,
      'NeoTech ကို ဒီနေရာတွေမှာလည်း တွေ့နိုင်ပါတယ်နော် 📺\n• YouTube — @neotechcomputer (Computer A+ နှင့် Motherboard Repair သင်ခန်းစာများ)\n• TikTok — @neotech.computer1\n• Telegram Channel — t.me/neotechcomputer2026',
      'Find NeoTech here 📺\n• YouTube — @neotechcomputer (Computer A+ & Motherboard Repair lessons)\n• TikTok — @neotech.computer1\n• Telegram Channel — t.me/neotechcomputer2026'),
      { buttons: [{ label: '▶️ YouTube', href: CONFIG.youtube }, { label: '🎵 TikTok', href: CONFIG.tiktok }, btnRoute('Video များ ကြည့်ရန်', '#/videos')], chips: CHIPS });

  /* POS */
  if (/(^|[^a-z])pos([^a-z]|$)/.test(q) || has(q, ['ပီအိုအက်စ်', 'အရောင်းစနစ်', 'ဆိုင်သုံးဆော့ဖ်', 'ဘောက်ချာ software', 'stock software'])) {
    if (has(q, ['ဈေး', 'price', 'ဘယ်လောက်', 'how much', 'ကျပ်', 'ks']))
      return reply('pos-price', pick(lang, POS_PRICES_MY, POS_PRICES_EN),
        { buttons: [btnRoute('POS အသေးစိတ် ကြည့်ရန်', 'pos.html')].concat(contactButtons()), chips: ['POS ဝယ်ချင်တယ်', 'POS စမ်းသုံးရန်', 'POS Feature များ'] });
    if (has(q, ['စမ်း', 'trial', 'အခမဲ့သုံး', 'free သုံး']))
      return reply('pos-trial', pick(lang,
        'NeoTech POS ကို ၁၅ ရက် အခမဲ့ စမ်းသုံးနိုင်ပါတယ်နော် 🎉\n၁။ pos.html စာမျက်နှာကနေ Download ဆွဲပါ\n၂။ Windows PC မှာ Install လုပ်ပါ\n၃။ ဖွင့်လိုက်တာနဲ့ ၁၅ ရက် Trial အလိုအလျောက် စပါမယ်\nကြိုက်မှ Activation Key ဝယ်ပြီး ဆက်သုံးရုံပါပဲနော်။',
        'You can try NeoTech POS free for 15 days 🎉\n1. Download it from the POS page\n2. Install on your Windows PC\n3. The 15-day trial starts automatically\nBuy an activation key only if you like it.'),
        { buttons: [btnRoute('POS Download / အသေးစိတ်', 'pos.html')].concat(contactButtons()), chips: ['POS ဈေးနှုန်း', 'POS ဝယ်ချင်တယ်'] });
    if (has(q, ['ဝယ်', 'buy', 'order', 'မှာချင်', 'မှာယူ', 'ငွေချေ', 'payment']))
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
    if (has(q, ['ဆိုင်အမျိုးအစား', 'shop type', 'ဘယ်ဆိုင်တွေ', 'ကုန်စုံ', 'အဝတ်အထည်', 'ဆေးဆိုင်', 'စားသောက်ဆိုင်', 'အလှကုန်', 'cosmetics', 'ဖုန်းဆိုင်', 'mobile ဆိုင်', 'hardware ဆိုင်', 'general ဆိုင်', 'computer ဆိုင် pos', 'custom ဆိုင်']))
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
  var servicePriceAsk = has(q, ['ဈေး', 'price', 'ဘယ်လောက်']) &&
    SERVICE_PRICES.some(function (sp) { return has(q, sp.keys); });
  var trouble = servicePriceAsk ? null : troubleshoot(q, lang, apps);
  if (trouble) return trouble;

  /* service prices / services */
  for (var si = 0; si < SERVICE_PRICES.length; si++) {
    var sp = SERVICE_PRICES[si];
    if (!exactNamed300 && has(q, sp.keys) && has(q, ['ဈေး', 'price', 'ဘယ်လောက်', 'ကျပ်', 'service', 'ဝန်ဆောင်မှု', 'လုပ်ချင်', 'ပြင်', 'တင်', 'တပ်', 'ရှင်း', 'လဲ', 'setup'])) {
      return reply('service-price', pick(lang,
        sp.my + '\nစတင်ဈေး — ' + sp.price + ' ကျပ် ပါနော်။\nနောက်ဆုံးဈေးက စက်အခြေအနေပေါ် မူတည်လို့ စစ်ဆေးပြီးမှ မပြင်ခင် ဈေးကို အရင်ပြောပြပါတယ်နော်။',
        sp.en + '\nStarting price — ' + sp.price + ' Ks.\nFinal price depends on the machine; we check first and quote before repairing.'),
        { buttons: contactButtons().concat([btnRoute('Service ဈေးနှုန်းစာရင်း', '#/services')]), chips: CHIPS });
    }
  }
  if (!exactNamed300 && !has(q, ['video', 'episode', 'lesson', 'သင်ခန်းစာ']) && has(q, ['service', 'ဝန်ဆောင်မှု', 'ပြင်ချင်', 'ပြင်ရန်', 'repair', 'ပြင်ဆိုင်', 'computer ပြင်', 'laptop ပြင်'])) {
    return reply('services', pick(lang,
      'NeoTech Computer မှာ ဒီ Service တွေ ရပါတယ်နော် 🔧 (စတင်ဈေးများ)\n• Windows တင်ပေးခြင်း — 25,000 ကျပ်\n• Software တပ်ဆင် Setup — 15,000 ကျပ်\n• PC နှေးခြင်း / Virus ရှင်းခြင်း — 20,000 ကျပ်\n• အတွင်းပိုင်း သန့်ရှင်းရေး — 25,000 ကျပ်\n• SSD/RAM တပ်ဆင်ခ — 10,000 ကျပ်\n• Motherboard/Power ပြင် — 40,000 ကျပ်\nစစ်ဆေးပြီးမှ မပြင်ခင် ဈေးကို အရင်ပြောပြပါတယ်နော်။ ပျဉ်းမနား၊ နေ့တိုင်း 9AM–7PM ပါ။',
      'Our services 🔧 (starting prices)\n• Windows installation — 25,000 Ks\n• Software setup — 15,000 Ks\n• Slow PC / virus clean-up — 20,000 Ks\n• Internal cleaning — 25,000 Ks\n• SSD/RAM fitting — 10,000 Ks\n• Motherboard/power repair — 40,000 Ks\nWe check first and quote before repairing. Pyinmana, daily 9AM–7PM.'),
      { buttons: contactButtons().concat([btnRoute('Service အသေးစိတ်', '#/services')]), chips: CHIPS });
  }

  /* site sections */
  if (!exactNamed300 && has(q, ['second', 'အဟောင်း', 'တစ်ပတ်ရစ်', 'used computer', 'စက်အဟောင်း', 'ရောင်းချင်']))
    return reply('second', pick(lang,
      'Second Computer စာမျက်နှာမှာ အသုံးပြုပြီး Computer တွေ ကြည့်နိုင်သလို ကိုယ့်စက်ကိုလည်း တင်ရောင်းနိုင်ပါတယ်နော် 💻 ဝယ်ခါနီး စက်ကို သေချာစစ်ဆေးပြီး ကြိုတင်ငွေ မလွှဲပါနဲ့နော်။',
      'On the Second Computer page you can browse used computers or list your own for sale 💻 Please inspect before buying and never pay in advance.'),
      { buttons: [btnRoute('Second Computer ကြည့်ရန်', '#/second')], chips: CHIPS });
  if (!exactNamed300 && has(q, ['product', 'ပစ္စည်း', 'ဝယ်လို့ရတဲ့', 'accessories', 'mouse', 'keyboard ဝယ်']))
    return reply('products', pick(lang,
      'Products စာမျက်နှာမှာ Computer ပစ္စည်းတွေ ဈေးနှုန်းနဲ့တကွ ကြည့်နိုင်ပါတယ်နော် 🛒 လိုချင်တာရှိရင် ဖုန်း / Telegram ကနေ မေးလိုက်ပါနော်။',
      'Browse computer products with prices on the Products page 🛒 Ask us by phone or Telegram for anything you want.'),
      { buttons: [btnRoute('Products ကြည့်ရန်', '#/products')].concat(contactButtons()), chips: CHIPS });
  if (!exactNamed300 && (/(^|[^a-z])tools?([^a-z]|$)/.test(q) || has(q, ['ကိရိယာ', 'speed test', 'အမြန်နှုန်း စစ်'])))
    return reply('tools', pick(lang, 'Tools စာမျက်နှာမှာ အသုံးဝင်တဲ့ Online ကိရိယာတွေ အခမဲ့ သုံးနိုင်ပါတယ်နော် 🧰', 'Use our free online tools on the Tools page 🧰'),
      { buttons: [btnRoute('Tools ကြည့်ရန်', '#/tools')], chips: CHIPS });
  if (!exactNamed300 && has(q, ['video', 'သင်ခန်းစာ', 'lesson', 'a+', 'motherboard သင်']) &&
      !has(q, ['software', 'ဆော့ဖ်ဝဲ', 'ရှာ', 'download', 'player', 'ကြည့်တဲ့']))
    return reply('videos', pick(lang,
      'Video စာမျက်နှာမှာ Computer A+ နှင့် Motherboard Repair သင်ခန်းစာတွေ အခမဲ့ ကြည့်နိုင်ပါတယ်နော် 🎬 YouTube @neotechcomputer မှာလည်း နေ့တိုင်း အသစ်တင်ပါတယ်နော်။',
      'Watch free Computer A+ and Motherboard Repair lessons on the Videos page 🎬 New videos daily on YouTube @neotechcomputer.'),
      { buttons: [btnRoute('Video များ ကြည့်ရန်', '#/videos'), { label: '▶️ YouTube', href: CONFIG.youtube }], chips: CHIPS });
  if (!exactNamed300 && has(q, ['news', 'သတင်း', 'tech news']))
    return reply('news', pick(lang, 'Tech News စာမျက်နှာမှာ နည်းပညာသတင်းအသစ်တွေ နေ့တိုင်း ဖတ်နိုင်ပါတယ်နော် 📰', 'Read fresh tech news daily on the Tech News page 📰'),
      { buttons: [btnRoute('Tech News ဖတ်ရန်', '#/news')], chips: CHIPS });
  if (!exactNamed300 && has(q, ['android', 'apk', 'app ဒေါင်း', 'ဖုန်း app', 'mobile app']))
    return reply('app', pick(lang,
      'NeoTech Android App (APK) ကို Website ကနေ Download ဆွဲပြီး ဖုန်းမှာ တပ်သုံးနိုင်ပါတယ်နော် 📱 App ထဲမှာလည်း Software တွေ ဒီအတိုင်း ရှာပြီး Download လုပ်နိုင်ပါတယ်။',
      'Download the NeoTech Android app (APK) from this website 📱 You can search and download the same software inside the app.'),
      { buttons: [btnRoute('Software များ ကြည့်ရန်', '#/software')].concat(contactButtons()), chips: CHIPS });

  /* categories / popular */
  if (has(q, ['အမျိုးအစား', 'category', 'categories', 'ဘာဆော့ဖ်ဝဲတွေ', 'software ဘာတွေ']) ||
      (has(q, ['software လိုချင်', 'ဆော့ဖ်ဝဲ လိုချင်']) &&
       q.replace(/software|ဆော့ဖ်ဝဲ|လိုချင်|ရှာ|ပေး|download|အခမဲ့|free|par|naww|please|နော်/g, '').trim().length <= 2)) {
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
      /* train300k: full exact name anywhere is strong even if first token
         is short (DB Browser for SQLite ကို ဘယ်လိုဖျက်ရမလဲ) */
      return q.indexOf(n) !== -1 ||
        (q.indexOf(n.split(' ')[0]) !== -1 && n.split(' ')[0].length >= 3);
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
  ['sine','ဆိုင်'],['hsine','ဆိုင်'],['sai','ဆိုင်'],
  ['mingalar par','မင်္ဂလာပါ'],['min galar par','မင်္ဂလာပါ'],['kaung lar','ကောင်းလား'],
  ['bal hna nar yi','ဘယ်နှစ်နာရီ'],['phwint chain','ဖွင့်ချိန်'],['pate chain','ပိတ်ချိန်'],
  ['phone nan pat','ဖုန်းနံပါတ်'],['phone nanpar','ဖုန်းနံပါတ်'],['sat thwal','ဆက်သွယ်'],
  ['pos wal chin','pos ဝယ်ချင်'],['pos san thone','pos စမ်းသုံး'],['pos a kha mae','pos အခမဲ့'],
  ['software sha pay','software ရှာပေး'],['software shi lar','software ရှိလား'],
  ['download swal pay','download ဆွဲပေး'],['win dow tin','windows တင်'],
  ['windows tin chin','windows တင်ချင်'],['windows tin zay','windows တင် ဈေး'],
  ['computer ma pwint','computer မပွင့်'],['laptop ma pwint','laptop မပွင့်'],
  ['wifi ma ya','wifi မရ'],['internet ma ya','internet မရ'],['printer ma htoke','printer မထုတ်'],
  ['a yan pu nay','အရမ်းပူနေ'],['battery ma khan','battery မခံ'],['a than ma lar','အသံမလာ'],
  ['data pyout','data ပျောက်'],['file pyout','file ပျောက်'],['password may','password မေ့'],
  ['sai lar chin','ဆိုင်လာချင်'],['bal nay yar','ဘယ်နေရာ'],['pyinmana','ပျဉ်းမနား'],
  ['nay pyi taw','နေပြည်တော်'],['a khu lar lo ya lar','အခု လာလို့ရလား'],
  ['pon htoke pay','ပုံထုတ်ပေး'],['pon swal pay','ပုံဆွဲပေး'],['pon lote pay','ပုံလုပ်ပေး'],
  ['naut ta pon','နောက်တစ်ပုံ'],['kyay zu par','ကျေးဇူးပါ'],['ta ta','ဘိုင်း'],
  ['ma kyay nat','မကျေနပ်'],['service ma kaung','ဝန်ဆောင်မှု မကောင်း'],
  ['a myo a sar','အမျိုးအစား'],['a thone myar','အသုံးများ'],['bal har kaung','ဘယ်ဟာကောင်း'],
  ['yaung chin','ရောင်းချင်'],['second computer wal','second computer ဝယ်'],
  ['gaming pc wal chin','gaming pc ဝယ်ချင်'],['laptop wal chin','laptop ဝယ်ချင်'],
  ['computer wal chin','computer ဝယ်ချင်'],['printer wal chin','printer ဝယ်ချင်'],
  ['ssd tatt chin','ssd တပ်ချင်'],['ram tatt chin','ram တပ်ချင်'],
  ['virus shin chin','virus ရှင်းချင်'],['than shin yay','သန့်ရှင်းရေး'],
  ['ngwe chay','ငွေချေ'],['po pay','ပို့ပေး'],['ain yout po','အိမ်ရောက် ပို့'],
  ['bal lout kyar','ဘယ်လောက်ကြာ'],['a mar khan','အာမခံ'],['bar yu lar','ဘာယူလာ'],
  ['pos zay bal lout','pos ဈေး ဘယ်လောက်'],['sai bal nar','ဆိုင် ဘယ်နား'],
  ['a khu phwint nay lar','အခု ဖွင့်နေလား'],['phone nan pat pay','ဖုန်းနံပါတ် ပေး'],
  ['computer pyin zay','computer ပြင် ဈေး'],['windows tin zay bal lout','windows တင် ဈေး ဘယ်လောက်'],
  ['ssd tatt zay','ssd တပ် ဈေး'],['virus shin zay','virus ရှင်း ဈေး'],
  ['software a kha mae','software အခမဲ့'],['bal har kaung lae','ဘယ်ဟာကောင်းလဲ'],
  ['kyay zu tin par tal naww','ကျေးဇူးတင်ပါတယ်'],['naut mha tway mal','ဘိုင်း'],
  ['pon htoke pay par','ပုံထုတ်ပေး'],['kyaung pon htoke pay','ကြောင် ပုံထုတ်ပေး'],
  ['pos san thone chin','pos စမ်းသုံးချင်'],['pos wal chin tal','pos ဝယ်ချင်တယ်'],
  ['laptop wal chin tal','laptop ဝယ်ချင်တယ်'],['gaming pc lo chin','gaming pc လိုချင်'],
  ['down pay','download ဆွဲပေး'],['down chin','download ဆွဲချင်'],['down lote','download လုပ်'],
  ['kyi chin','ကြည့်ချင်'],['kyi pay','ကြည့်ပေး'],['pya pay','ပြပေး'],['lote pay','လုပ်ပေး'],
  ['bal lo thone','ဘယ်လို သုံး'],['thone ya','သုံးရ'],['thone lo ya','သုံးလို့ရ'],
  ['offline ai shi','offline ai ရှိ'],['gemma download','gemma ဒေါင်းလုပ်'],
  ['aar ma win','အားမဝင်'],['aar kone','အားကုန်'],['battery aar','battery အား'],
  ['screen ma lar','screen မလာ'],['a than ma htoke','အသံမထွက်'],
  ['fan a than kyay','fan အသံကျယ်'],['a pu tat','အပူတက်'],
  ['internet hnay','internet နှေး'],['line hnay','လိုင်းနှေး'],
  ['ssd htet ram','ssd ထက် ram'],['bal har a kaung sone','ဘယ်ဟာ အကောင်းဆုံး'],
  ['a kaung sone','အကောင်းဆုံး'],['wal lo kaung','ဝယ်လို့ကောင်း'],
  ['sai phwint lar','ဆိုင် ဖွင့်လား'],['di nay phwint','ဒီနေ့ ဖွင့်'],
  ['ain lar pyin','အိမ်လာ ပြင်'],['kpay ya lar','kpay ရလား'],['wave ya lar','wave ရလား'],
  ['a haung yaung','အဟောင်း ရောင်း'],['a haung wal','အဟောင်း ဝယ်'],
  ['video kyi','video ကြည့်'],['thachin na htaung','သီချင်း နားထောင်'],
  ['sa yike chin','စာရိုက်ချင်'],['myanmar sa','မြန်မာစာ'],
  ['pos a kywe','pos အကြွေး'],['pos stock kyi','pos stock ကြည့်'],
  ['pos voucher htoke','pos voucher ထုတ်'],['pos win htan','pos ဝန်ထမ်း'],
  ['pos sai hna sai','pos ဆိုင်နှစ်ဆိုင်'],['hna sai','နှစ်ဆိုင်'],
  ['computer a pu','computer အပူ'],['laptop aar','laptop အား'],
  ['sha chin','ရှာချင်'],['tway chin','တွေ့ချင်'],['ma tway','မတွေ့'],
  ['bal nar mar','ဘယ်နားမှာ'],['bal a chain','ဘယ်အချိန်'],
  ['a myan sone','အမြန်ဆုံး'],['myan aung','မြန်အောင်'],['myan chin','မြန်ချင်'],
  ['data pyouk','data ပျောက်'],['file pyouk','file ပျောက်'],['pyouk twar','ပျောက်သွား'],
  ['pyan lo chin','ပြန်လိုချင်'],['pyan ya chin','ပြန်ရချင်'],['a lote sha','အလုပ်ရှာ'],
  ['bal lo nay ya ma lal','ဘယ်လိုနေရမလဲ'],['kyan mar yay','ကျန်းမာရေး'],
  ['hin chat','ဟင်းချက်'],['ngwe su','ငွေစု'],['sa may pwe','စာမေးပွဲ'],
  ['kha yee thwar','ခရီးသွား'],['ya thi u tu','ရာသီဥတု'],['shwe zay','ရွှေဈေး'],
  ['da lar zay','ဒေါ်လာ ဈေး'],['bar thar pyan','ဘာသာပြန်'],['seit nyit','စိတ်ညစ်'],
  ['eik ma pyaw','အိပ်မပျော်'],['gaung kite','ခေါင်းကိုက်'],['po pyin','ပုံပြင်'],
  ['ka byar','ကဗျာ'],['ha tha','ဟာသ'],['a kyan pay','အကြံပေး'],
  ['bal lo lote ya ma lal','ဘယ်လိုလုပ်ရမလဲ'],['shin pya','ရှင်းပြ'],
  ['naut ta khu','နောက်တစ်ခု'],['ta char har','တခြားဟာ'],['mar nay tal','မှားနေတယ်'],
  ['sat pyaw','ဆက်ပြော'],['u pa mar','ဥပမာ'],['bar lo lal','ဘာလို့လဲ'],
  ['hard disk ma paw','hard disk မပေါ်'],['camera ma paw','camera မပေါ်'],
  ['sat pate twar','စက်ပိတ်သွား'],['a thone pyu','အသုံးပြု'],['free lar','အခမဲ့လား']
];
var _romanSorted = null;
function expandRoman(q) {
  if (!/[a-z]/.test(q)) return q;
  var out = ' ' + q + ' ';
  if (!_romanSorted) _romanSorted = ROMAN.slice().sort(function (a, b) { return b[0].length - a[0].length; });
  _romanSorted.forEach(function (pair) {
    if (out.indexOf(pair[0]) === -1) return;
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
  { keys:['backup software','backup လုပ်','file backup','data backup software'], search:'backup freefilesync sync file', my:'အရေးကြီး File တွေကို Copy နှစ်နေရာ ထားတာ အကောင်းဆုံးပါနော် 💾 Backup Software လိုရင် ဒါလေးတွေ ကြည့်ပါ။', en:'Keep two copies of important files 💾 Backup tools are below.' },
  { keys:['zip','rar','ဖိုင်ချုံ့','archive ဖွင့်','7z'], search:'zip rar archive 7-zip extract', my:'ZIP/RAR ဖိုင်တွေ ဖွင့်ဖို့/ချုံ့ဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 🗜️', en:'To open/create ZIP and RAR files, use these 🗜️' },
  { keys:['music edit','သီချင်း ပြင်','audio edit','အသံ ပြင်','အသံဖမ်း'], search:'audio music editor audacity record', my:'အသံ/သီချင်း ပြင်ဖို့ ဒါလေးတွေ ကြည့်ပါနော် 🎵', en:'For audio/music editing, look at these 🎵' },
  { keys:['coding','code ရေး','programming','ပရိုဂရမ် ရေး','developer software'], search:'code editor developer vscode programming', my:'Code ရေးဖို့ ဒါလေးတွေ အသုံးများပါတယ်နော် 💻', en:'Popular tools for coding 💻' },
  { keys:['browser လိုချင်','browser software','browser အခမဲ့','web browser','website ကြည့် software'], search:'browser chrome firefox brave edge', my:'Website ကြည့်ဖို့ Browser တွေပါနော် 🌐 အသုံးအများဆုံးက Google Chrome ပါ၊ Privacy ပိုလိုရင် Brave/Firefox ကြည့်ပါ။', en:'Web browsers 🌐 Chrome is most popular; Brave/Firefox are better for privacy.' },
  { keys:['vpn လိုချင်','vpn software','vpn အခမဲ့','ဗီပီအန်'], search:'vpn psiphon proton warp tunnel', my:'VPN Software တွေပါနော် 🔒 အခမဲ့ Version တွေမို့ အမြန်နှုန်း/နေရာ ကန့်သတ်ချက် ရှိနိုင်ပါတယ်။ မသိတဲ့ VPN အခမဲ့တွေ မသုံးပါနဲ့နော်။', en:'VPN software 🔒 Free tiers may limit speed/locations. Avoid unknown free VPNs.' },
  { keys:['chat software','meeting software','အစည်းအဝေး software','video call software','ဖုန်းခေါ် software'], search:'chat meeting zoom discord telegram teams', my:'Chat / Meeting Software တွေပါနော် 💬 အစည်းအဝေးဆို Zoom၊ စာပို့ဆို Telegram အသုံးများပါတယ်။', en:'Chat and meeting apps 💬 Zoom for meetings, Telegram for messaging.' },
  { keys:['password manager','စကားဝှက် သိမ်း','password သိမ်း'], search:'password manager bitwarden keepass vault', my:'Password တွေ လုံလုံခြုံခြုံ သိမ်းဖို့ Password Manager သုံးပါနော် 🔐 Master Password တစ်ခုပဲ မှတ်ရပြီး ကျန်တာ သူက သိမ်းပေးပါတယ်။', en:'Use a password manager to store passwords safely 🔐 Remember one master password only.' },
  { keys:['screenshot','စခရင်ရှော့','screen ရိုက်','မျက်နှာပြင် ရိုက်'], search:'screenshot capture sharex greenshot flameshot', my:'Screenshot ရိုက်ဖို့ ဒါလေးတွေ အဆင်ပြေပါတယ်နော် 📸 Windows မှာ Win+Shift+S နဲ့လည်း အခြေခံ ရိုက်လို့ရပါတယ်။', en:'Screenshot tools 📸 Win+Shift+S also works for basic captures.' },
  { keys:['remote desktop','အဝေးထိန်း','တခြား computer ထိန်း','remote software'], search:'remote desktop anydesk teamviewer rustdesk ultraviewer', my:'အဝေးက Computer ထိန်းဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 🖥️ ကိုယ်မသိတဲ့သူကို ID/Password လုံးဝ မပေးပါနဲ့နော် — အလိမ်ခံရတတ်ပါတယ်။', en:'Remote desktop tools 🖥️ Never give your ID/password to strangers — that is a common scam.' },
  { keys:['bootable usb','usb boot','windows usb လုပ်','boot usb'], search:'bootable usb rufus ventoy etcher', my:'Bootable USB လုပ်ဖို့ ဒါလေးတွေ သုံးပါနော် 💾 USB ထဲက Data ပျောက်မှာမို့ အရင် Backup လုပ်ပါနော်။', en:'Bootable USB tools 💾 Back up the USB first — it will be erased.' },
  { keys:['partition','disk ခွဲ','drive ခွဲ','c drive ချဲ့'], search:'partition minitool aomei disk wizard', my:'Disk Partition ခွဲဖို့/ချဲ့ဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 💽 မလုပ်ခင် အရေးကြီး Data Backup အရင် လုပ်ပါနော်။', en:'Partition tools 💽 Back up important data before changing partitions.' },
  { keys:['uninstaller','software ဖြုတ်','program ဖြုတ်','uninstall လုပ်'], search:'uninstaller revo geek bulk crap remove', my:'Software အကြွင်းအကျန်မရှိ ဖြုတ်ဖို့ ဒါလေးတွေ ကောင်းပါတယ်နော် 🧹', en:'Uninstallers that remove leftovers cleanly 🧹' },
  { keys:['file ရှာ software','file search','ဖိုင်ရှာ software','file ရှာမရ'], search:'file search everything listary finder', my:'File မြန်မြန် ရှာဖို့ ဒါလေးတွေ သုံးပါနော် 🔎 နာမည်ရိုက်လိုက်တာနဲ့ ချက်ချင်း ပေါ်ပါတယ်။', en:'Fast file search tools 🔎 Results appear as you type.' },
  { keys:['clipboard','copy မှတ်','ကူးထားတာ မှတ်'], search:'clipboard ditto copy history', my:'Copy လုပ်ထားတာတွေ ပြန်သုံးဖို့ Clipboard Manager ကောင်းပါတယ်နော် 📋', en:'A clipboard manager lets you reuse copied items 📋' },
  { keys:['database software','sql software','database ကြည့်'], search:'database sql dbeaver heidisql sqlite', my:'Database ကြည့်/ပြင်ဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 🗄️', en:'Database tools 🗄️' },
  { keys:['virtual machine','vm software','virtualbox လို'], search:'virtual machine virtualbox vmware', my:'Computer ထဲမှာ နောက် Computer တစ်လုံး စမ်းသုံးဖို့ Virtual Machine Software ပါနော် 🖥️ RAM အပို လိုပါတယ်နော်။', en:'Virtual machine software 🖥️ You will need spare RAM.' },
  { keys:['torrent software','torrent ဆွဲ'], search:'torrent qbittorrent download', my:'Torrent ဆွဲဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် ⬇️ တရားဝင် File တွေပဲ ဆွဲပါနော်။', en:'Torrent clients ⬇️ Please download only legitimate files.' },
  { keys:['image viewer','ပုံကြည့် software','ဓာတ်ပုံကြည့် software'], search:'image viewer xnview irfanview faststone photo', my:'ပုံတွေ မြန်မြန် ကြည့်ဖို့ Image Viewer တွေပါနော် 🖼️', en:'Fast image viewers 🖼️' },
  { keys:['pdf ပြင်','pdf edit','pdf ပေါင်း','pdf merge','pdf ခွဲ'], search:'pdf editor merge pdf24 stirling pdfsam', my:'PDF ပြင်/ပေါင်း/ခွဲ ဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 📄', en:'PDF edit/merge/split tools 📄' },
  { keys:['video ပြောင်း','video convert','format ပြောင်း software'], search:'video converter handbrake convert mkvtoolnix', my:'Video Format ပြောင်းဖို့/အရွယ်ချုံ့ဖို့ ဒါလေးတွေ ကောင်းပါတယ်နော် 🎞️', en:'Video converters 🎞️' },
  { keys:['email software','အီးမေးလ် software','mail software'], search:'email mail thunderbird client', my:'Email သုံးဖို့ ဒါလေးတွေ ရှိပါတယ်နော် 📧', en:'Email clients 📧' },
  { keys:['cloud storage','cloud software','drive software','file သိမ်း online'], search:'cloud storage google drive dropbox sync', my:'File တွေ Online သိမ်းဖို့ Cloud Storage တွေပါနော် ☁️ အခမဲ့ ပမာဏ ကန့်သတ်ချက် ရှိပါတယ်နော်။', en:'Cloud storage options ☁️ Free tiers have size limits.' },
  { keys:['encryption software','file စာဝှက်','drive လော့ခ်'], search:'encryption veracrypt cryptomator security', my:'File/Drive ကို စာဝှက်ပြီး လုံခြုံအောင် လုပ်ဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 🔐 Password မေ့ရင် Data ပြန်မရနိုင်လို့ သတိထားပါနော်။', en:'Encryption tools 🔐 If you forget the password, data cannot be recovered.' },
  { keys:['disk health','hdd health','ssd health','disk စစ် software'], search:'disk health crystaldiskinfo smart hd tune', my:'SSD/HDD ကောင်းသေးလား စစ်ဖို့ ဒါလေးတွေ သုံးပါနော် 💽 Health % နည်းလာရင် Backup ချက်ချင်း လုပ်ပါနော်။', en:'Disk health tools 💽 If health is low, back up immediately.' },
  { keys:['duplicate file','file ထပ်','duplicate ရှာ'], search:'duplicate finder czkawka cleaner', my:'ထပ်နေတဲ့ File တွေ ရှာဖျက်ဖို့ ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 🧹 မဖျက်ခင် သေချာ စစ်ပါနော်။', en:'Duplicate file finders 🧹 Check carefully before deleting.' },
  { keys:['system info','computer spec စစ်','spec ကြည့် software','hardware စစ်'], search:'system info hwinfo cpuz gpu-z hardware monitor', my:'Computer Spec အသေးစိတ် ကြည့်ဖို့ ဒါလေးတွေ သုံးပါနော် 🔍 CPU/RAM/GPU/အပူချိန် အကုန် ပြပါတယ်။', en:'System information tools 🔍 CPU/RAM/GPU/temperatures.' },
  { keys:['music player','သီချင်းနားထောင် software','mp3 player'], search:'music player foobar2000 spotify audio', my:'သီချင်း နားထောင်ဖို့ ဒါလေးတွေ ကောင်းပါတယ်နော် 🎵', en:'Music players 🎵' },
  { keys:['live stream software','stream software','live လွှင့် software'], search:'live stream obs broadcast record', my:'Live လွှင့်ဖို့ OBS Studio အသုံးအများဆုံးပါနော် 🎥 Screen Record လည်း ရပါတယ်။', en:'OBS Studio is the most popular for live streaming 🎥 It also records your screen.' },
  { keys:['youtube download','video download software','youtube ဆွဲ'], search:'youtube download yt-dlp video downloader', my:'Video Download အတွက် ဒါလေးတွေ ရှိပါတယ်နော် ⬇️ ကိုယ်ပိုင်ခွင့်ရှိတဲ့ Video တွေပဲ ဆွဲပါနော်။', en:'Video download tools ⬇️ Only download videos you have rights to.' },
  { keys:['game software','ဂိမ်း software','game launcher'], search:'game steam epic launcher gaming', my:'Game ဆော့ဖို့ Launcher တွေပါနော် 🎮 Game တစ်ခုချင်းစီရဲ့ ဈေးက သက်ဆိုင်ရာ Store မှာ ကြည့်ပါနော်။', en:'Game launchers 🎮 Individual game prices are on each store.' },
  { keys:['vector design','logo design software','illustration software'], search:'vector inkscape design illustration', my:'Logo/Vector Design အတွက် ဒါလေးတွေ သုံးနိုင်ပါတယ်နော် 🎨', en:'Vector/logo design tools 🎨' },
  { keys:['3d software','3d design','3d model'], search:'3d blender model design', my:'3D Model/Animation အတွက် Blender အခမဲ့ သုံးနိုင်ပါတယ်နော် 🧊', en:'Blender is free for 3D modelling/animation 🧊' },
  { keys:['office အခမဲ့','office free','word excel','microsoft office အစား','office အစားထိုး'], search:'office libreoffice word excel document', my:'Microsoft Office အစား အခမဲ့ တရားဝင် သုံးနိုင်တာက LibreOffice ပါနော် 📝 Word/Excel/PowerPoint ဖိုင်တွေ ဖွင့်/ပြင်/သိမ်းနိုင်ပါတယ်။ Crack Office တော့ မသုံးပါနဲ့နော်။', en:'LibreOffice is the free, legitimate Microsoft Office alternative 📝 It opens and edits Word/Excel/PowerPoint files. Avoid cracked Office.' }
];
function needReply(q, lang, apps) {
  /* train300k: exact app named (Myanmar Fonts Pack ...) wins over need keys */
  if (exactAppMatch(q, apps)) return null;
  if (has(q, ['ဈေး', 'price', 'service ဈေး']) && has(q, ['service', 'ပြင်', 'တင်', 'တပ်', 'ရှင်း', 'backup လုပ်ချင်'])) return null;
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
  if (has(q, ['laptop']) && has(q, ['desktop'])) return null;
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
  var exactNamed300 = exactAppMatch(q, apps); /* train300k substring guards */
  /* complaint / angry customer first */
  if (has(q, ['မကျေနပ်','စိတ်ပျက်','စိတ်ဆိုး','တိုင်မယ်','refund','ငွေပြန်အမ်း','ဝန်ဆောင်မှု မကောင်း','အလိမ်ခံ','complaint','မကောင်းဘူး ဆိုင်']) && q.indexOf('pos') === -1)
    return reply('complaint', pick(lang,
      'စိတ်မကောင်းဖြစ်ရတဲ့အတွက် တောင်းပန်ပါတယ်နော် 🙏 အဆင်မပြေတာ ဘာဖြစ်ခဲ့လဲ ပြောပြပေးပါ၊ ဆိုင်ရှင်ကို တိုက်ရိုက် ပြောနိုင်အောင် ဖုန်း ' + CONFIG.phone + ' (သို့) Telegram @kohtike1367 ကနေ ဆက်သွယ်ပေးပါနော်။ သေချာ ပြန်စစ်ဆေးပေးပါမယ်။',
      'I am very sorry about that 🙏 Please tell us what happened, and contact the owner directly on ' + CONFIG.phone + ' or Telegram @kohtike1367. We will check it properly.'),
      { buttons: contactButtons(), chips: CHIPS });
  /* NeoTech AI itself / offline Gemma */
  if (has(q, ['offline ai', 'gemma', 'internet မရှိလည်း ai', 'လိုင်းမရှိလည်း ai', 'neotech ai ဘယ်လို သုံး', 'ai ဘယ်လို သုံးရ', 'ai app', 'ai ဒေါင်း', 'offline သုံးလို့ရလား ai']))
    return reply('offline-ai', pick(lang,
      'NeoTech AI ကို Website မှာ Guest အနေနဲ့ တန်းသုံးလို့ရပါတယ်နော် 🤖 Google Login ဝင်ရင် စကားပြော History Sync ရပါတယ်။\nဖုန်း Android App မှာတော့ NeoTech AI Offline ပါပြီး ဆက်တင် (⚙️) ထဲက Download နှိပ်မှ ဒေါင်းပါတယ် (အကြီး 3.7 GB / အသေး 2.6 GB) — ဒေါင်းပြီးရင် Internet မရှိလည်း ဖြေပေးနိုင်ပါတယ်နော်။',
      'NeoTech AI works right away on the website as a guest 🤖 Sign in with Google to sync chat history.\nThe Android app includes NeoTech AI Offline: download it from Settings (⚙️) — Large 3.7 GB / Small 2.6 GB — and afterwards it answers with no internet.'),
      { chips: ['POS ဈေးနှုန်း','Software ရှာရန်','ဆိုင်လိပ်စာ/ဖုန်း'] });
  /* small talk */
  if (has(q, ['နေကောင်းလား','how are you','နေကောင်းရဲ့လား']))
    return reply('smalltalk', pick(lang, 'နေကောင်းပါတယ်နော်' + (name ? ' ' + name : '') + ' 😊 မေးပေးတာ ကျေးဇူးပါ။ ဘာကူညီပေးရမလဲနော်?', 'I am doing well, thank you 😊 How can I help you?'), { chips: CHIPS });
  if (has(q, ['ဘယ်သူ လုပ်ထား','ဘယ်သူဖန်တီး','who made you','who created you','ဘယ်သူ သင်ပေး']))
    return reply('who-made', pick(lang, 'ကျွန်မကို NeoTech Computer က သင်ပေးထားတာပါနော် 🤖 ဆိုင် Customer တွေကို မြန်မြန် ကူညီနိုင်ဖို့ပါ။', 'I was trained by NeoTech Computer 🤖 to help our customers quickly.'), { chips: CHIPS });
  if (has(q, ['ဟာသ','joke','ရယ်စရာ']))
    return reply('joke', pick(lang, 'Computer က ဘာလို့ အေးနေလဲ သိလား? Windows တွေ ဖွင့်ထားလို့ပါ 😄 နောက်ထပ် ဘာကူညီပေးရမလဲနော်?', 'Why was the computer cold? It left its Windows open 😄 How else can I help?'), { chips: CHIPS });
  if (has(q, ['အသက်ဘယ်လောက်','how old are you','ချစ်လား','love you']))
    return reply('smalltalk', pick(lang, 'ကျွန်မက AI Agent လေးမို့ အသက်တော့ မရှိပါဘူးနော် 😊 ဒါပေမဲ့ Customer တွေကို ကူညီရတာ ကြိုက်ပါတယ်။ ဘာလိုအပ်ပါသလဲနော်?', 'I am an AI agent, so I have no age 😊 But I do enjoy helping customers. What do you need?'), { chips: CHIPS });
  if (!exactNamed300 && !has(q, ['software menu','video menu','pos menu','products menu','tools menu']) && has(q, ['ဘာလုပ်နိုင်','ဘာတွေ လုပ်နိုင်','what can you do','အကူအညီ','help','ဘယ်လိုသုံးရ','menu ပြပါ']))
    return reply('capabilities', pick(lang,'ကျွန်မ ကူညီပေးနိုင်တာတွေပါနော် 😊\n• Software ရှာပေးတာ (နာမည်/လိုအပ်ချက် ပြောပါ)\n• NeoTech POS ဈေးနှုန်း/Feature/စမ်းသုံးနည်း\n• Computer ပြဿနာ အခြေခံ ဖြေရှင်းနည်း\n• Service ဈေးနှုန်း၊ ဆိုင်လိပ်စာ/ဖွင့်ချိန်/ဖုန်း\n• ပုံထုတ်ပေးတာ (ဥပမာ "ကြောင်ပုံ ထုတ်ပေး")\nဘာလိုအပ်ပါသလဲနော်?','Here is what I can do 😊\n• Find software (by name or need)\n• NeoTech POS prices/features/trial\n• Basic computer troubleshooting\n• Service prices, shop address/hours/phone\n• Generate images (e.g. "draw a cat")\nWhat do you need?'),{chips:['POS ဈေးနှုန်း','Software ရှာရန်','Computer ပြင်ရန်','ကြောင်ပုံ ထုတ်ပေး']});
  if (has(q, ['မနက်ခင်း','good morning','နေ့လယ်','good afternoon','ညချမ်း','good evening','good night']))
    return reply('greeting', pick(lang,'မင်္ဂလာပါ' + (name ? ' ' + name : '') + ' 🙏 NeoTech AI Agent ပါနော်။ ဘာကူညီပေးရမလဲနော်?','Hello' + (name ? ' ' + name : '') + ' 🙏 I am the NeoTech AI Agent. How can I help?'),{chips:CHIPS});
  if (has(q, ['တော်လိုက်တာ','ကောင်းလိုက်တာ','ချီးကျူး','great job','well done','မိုက်တယ်']))
    return reply('smalltalk', pick(lang,'ကျေးဇူးတင်ပါတယ်နော် 😊 နောက်ထပ် လိုအပ်တာ ရှိရင် မေးလိုက်ပါနော်။','Thank you 😊 Ask me anything else you need.'),{chips:CHIPS});
  if (has(q, ['တောင်းပန်','sorry','စိတ်မရှိပါနဲ့']))
    return reply('smalltalk', pick(lang,'ရပါတယ်နော်၊ စိတ်မရှိပါဘူး 😊 ဘာကူညီပေးရမလဲနော်?','No problem at all 😊 How can I help?'),{chips:CHIPS});
  if (/^(ဟုတ်ကဲ့|ဟုတ်|ok|okay|အင်း|အေး)[\s!.နော်]*$/.test(q))
    return reply('ack', pick(lang,'ဟုတ်ကဲ့နော် 😊 နောက်ထပ် ဘာလိုအပ်ပါသလဲနော်?','Sure 😊 What else do you need?'),{chips:CHIPS});
  if (!exactNamed300 && has(q, ['တနင်္ဂနွေ','sunday','ပိတ်ရက်','ရုံးပိတ်ရက်','holiday ဖွင့်']))
    return reply('hours', pick(lang,'တနင်္ဂနွေအပါအဝင် နေ့တိုင်း ဖွင့်ပါတယ်နော် 🕘 မနက် ၉ နာရီမှ ည ၇ နာရီ၊ ပိတ်ရက် မရှိပါဘူး။','Open every day including Sunday 🕘 9 AM – 7 PM, no closing days.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['အိမ်လာပြင်','အိမ်ရောက် service','home service','လာပြင်ပေး','အိမ်မှာ လာလုပ်']))
    return reply('home-service', pick(lang,'အိမ်လာ Service ရမရက နေရာနဲ့ အလုပ်ပေါ် မူတည်လို့ ဆိုင်ကို အရင် မေးပေးပါနော် 🙏 ဖုန်း ' + CONFIG.phone + ' / Telegram @kohtike1367 ပါ။ ဆိုင်မှာဆိုရင် ပျဉ်းမနား၊ နေ့တိုင်း 9AM–7PM ပါနော်။','Home service depends on location and the job, so please ask the shop first 🙏 ' + CONFIG.phone + ' / Telegram @kohtike1367. The shop is in Pyinmana, daily 9AM–7PM.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['ချိန်းချင်','appointment','ကြိုချိန်း','booking','အချိန်ယူ']))
    return reply('booking', pick(lang,'အချိန်ချိန်းချင်ရင် ဖုန်း ' + CONFIG.phone + ' (သို့) Telegram @kohtike1367 ကနေ ပြောထားပေးပါနော် 📅 စက်အမျိုးအစားနဲ့ ပြဿနာလေး ပြောပေးရင် အဆင်ပြေဆုံး အချိန် ပြန်ပြောပေးပါမယ်။','To book a time, call ' + CONFIG.phone + ' or message Telegram @kohtike1367 📅 Tell us the device and problem and we will suggest the best time.'),{buttons:contactButtons(),chips:CHIPS});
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
  if (has(q, ['size ဘယ်လောက်','ဘယ်လောက် mb','file size','အရွယ်အစား ကော']) && ctx.lastResults && ctx.lastResults.length) {
    var sz = ctx.lastResults[0];
    return reply('followup-size', pick(lang, sz.name + ' ရဲ့ File Size က ' + (sz.size || 'အသေးစိတ် စာမျက်နှာမှာ ကြည့်ပါနော်') + ' ပါနော် 📦', sz.name + ' file size is ' + (sz.size || 'shown on its detail page') + ' 📦'), { cards: ctx.lastResults, chips: CHIPS });
  }
  if (/^(free လား|အခမဲ့လား|ပိုက်ဆံပေးရလား|is it free)[\s?？]*$/.test(q) && ctx.lastResults && ctx.lastResults.length)
    return reply('followup-free', pick(lang,'ဟုတ်ပါတယ်နော် ✅ ဒီ Software တွေက အခမဲ့ တရားဝင် Software တွေပါ၊ Download ဆွဲတာ ပိုက်ဆံ မပေးရပါဘူး။','Yes ✅ These are free, legitimate software — no payment to download.'), { cards: ctx.lastResults, chips: CHIPS });
  if (has(q, ['install ဘယ်လို','ဘယ်လို တပ်ရ','တပ်နည်း ကော','how to install']) && ctx.lastResults && ctx.lastResults.length)
    return reply('followup-install', pick(lang,'Install လုပ်နည်းကို Software အသေးစိတ် စာမျက်နှာမှာ မြန်မာလို အဆင့်ဆင့် ရေးထားပါတယ်နော် 📖 အောက်က Card နှိပ်ပြီး ဖတ်ကြည့်ပါ။ မရရင် Telegram ကနေ မေးပါနော်။','The Burmese step-by-step install guide is on the software detail page 📖 Tap a card below. Ask on Telegram if you get stuck.'), { cards: ctx.lastResults, buttons:[btnTg()], chips: CHIPS });
  if (has(q, ['ဘယ်ဟာ ရွေးရ','ဘယ်ဟာ ယူရ','which one should']) && ctx.lastResults && ctx.lastResults.length)
    return reply('followup-which', pick(lang,'အစပြုသူဆိုရင် ပထမတစ်ခု (' + ctx.lastResults[0].name + ') ကို အရင် စမ်းသုံးကြည့်ပါနော် ⭐ အဆင်မပြေရင် နောက်တစ်ခု ပြောင်းသုံးလို့ရပါတယ်။','For beginners, try the first one (' + ctx.lastResults[0].name + ') first ⭐ You can switch later if needed.'), { cards: ctx.lastResults, chips: CHIPS });
  if (has(q, ['နောက်ထပ် ပြပါ','နောက်တစ်ခု ပြပါ','more software','ထပ်ပြပါ']) && ctx.lastResults && ctx.lastResults.length)
    return reply('followup-more', pick(lang,'Software အမျိုးအစားစုံ ကြည့်ချင်ရင် Software စာမျက်နှာမှာ အကုန် ရှိပါတယ်နော် 📂 လိုအပ်ချက်လေး ပြောရင် အတိအကျ ထပ်ရှာပေးပါမယ်။','See all software categories on the Software page 📂 Tell me your need and I will search more exactly.'), { cards: ctx.lastResults, buttons:[btnRoute('Software အားလုံး','#/software')], chips: CHIPS });
  if (has(q, ['အသေးစိတ် ကော','အသေးစိတ်ပြော','more detail','ဆက်ပြော']) && ctx.lastResults && ctx.lastResults.length)
    return reply('followup-detail', pick(lang, 'အသေးစိတ်ကို အောက်က Card နှိပ်ပြီး ကြည့်လို့ရပါတယ်နော် 👇 Install လုပ်နည်းလည်း အဲဒီစာမျက်နှာမှာ ပါပါတယ်။', 'Tap a card below for full details and the install guide 👇'), { cards: ctx.lastResults, chips: CHIPS });
  /* POS deeper */
  if (has(q, ['pos','ပီအိုအက်စ်']) || (last.indexOf('pos') === 0 && has(q, ['barcode','printer','stock','အကြွေး','report','backup','staff','ဝန်ထမ်း']))) {
    var qPlan = q.replace(/တစ်လ/g, '1လ').replace(/သုံးလ/g, '3လ').replace(/ခြောက်လ/g, '6လ')
      .replace(/တစ်နှစ်/g, '1နှစ်').replace(/သုံးနှစ်/g, '3နှစ်')
      .replace(/one month/g, '1month').replace(/three months/g, '3month').replace(/six months/g, '6month')
      .replace(/one year/g, '1year').replace(/three years/g, '3year');
    var planM = qPlan.match(/(1|3|6)\s*(လ|month)/) || qPlan.match(/(1|3)\s*(နှစ်|year)/);
    if (planM && has(q, ['ဈေး','price','ဘယ်လောက်','how much','ကျပ်'])) {
      var plans = { '1လ':'25,000','3လ':'60,000','6လ':'110,000','1နှစ်':'200,000','3နှစ်':'450,000',
                    '1month':'25,000','3month':'60,000','6month':'110,000','1year':'200,000','3year':'450,000' };
      var pkey = planM[1] + planM[2];
      var planMy = { '1':'၁','3':'၃','6':'၆' }[planM[1]] || planM[1];
      if (plans[pkey]) return reply('pos-price', pick(lang,
        'NeoTech POS ' + planMy + ' ' + planM[2] + ' Plan က ' + plans[pkey] + ' ကျပ်ပါနော် 💰\nအရင် ၁၅ ရက် အခမဲ့ စမ်းသုံးနိုင်ပါတယ်။ Plan အားလုံး — ၁ လ 25,000 / ၃ လ 60,000 / ၆ လ 110,000 / ၁ နှစ် 200,000 / ၃ နှစ် 450,000 ကျပ်ပါနော်။',
        'NeoTech POS ' + planM[1] + ' ' + planM[2] + ' plan is ' + plans[pkey] + ' Ks 💰\nTry free for 15 days first. All plans — 1mo 25,000 / 3mo 60,000 / 6mo 110,000 / 1yr 200,000 / 3yr 450,000 Ks.'),
        { buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()), chips:['POS ဝယ်ချင်တယ်','POS စမ်းသုံးရန်'] });
    }
    if (has(q, ['သက်တမ်းကုန်','trial ကုန်','စမ်းသုံးကုန်','expire','renew','သက်တမ်းတိုး']))
      return reply('pos-renew', pick(lang,'Trial/Plan သက်တမ်းကုန်ရင် Data မပျောက်ပါဘူးနော် ✅ Activation Key အသစ် ထည့်လိုက်ရင် ဆက်သုံးနိုင်ပါတယ်။ သက်တမ်းတိုးဖို့ ဖုန်း ' + CONFIG.phone + ' / Telegram @kohtike1367 ကနေ မှာယူပါနော်။ ဈေးနှုန်း — ၁ လ 25,000 / ၃ လ 60,000 / ၆ လ 110,000 / ၁ နှစ် 200,000 / ၃ နှစ် 450,000 ကျပ်ပါနော်။','When a trial/plan expires your data stays safe ✅ Enter a new activation key to continue. To renew, call ' + CONFIG.phone + ' or message Telegram @kohtike1367. Prices — 1mo 25,000 / 3mo 60,000 / 6mo 110,000 / 1yr 200,000 / 3yr 450,000 Ks.'),{buttons:contactButtons(),chips:['POS ဈေးနှုန်း']});
    if (has(q, ['computer လဲ','စက်အသစ် ရွှေ့','pc လဲ','data ရွှေ့ pos','pos ရွှေ့']))
      return reply('pos-move', pick(lang,'Computer အသစ် လဲရင် POS Data ကို Backup ဖိုင်ကနေ ရွှေ့လို့ရပါတယ်နော် 💾 Activation Key က Computer တစ်လုံးနဲ့ ချိတ်ထားလို့ ဆိုင်ကို ဆက်သွယ်ပြီး Reset လုပ်ခိုင်းပါနော် — ဖုန်း ' + CONFIG.phone,'Moving to a new computer: restore POS data from backup 💾 The activation key is bound to one computer, so contact us to reset it — ' + CONFIG.phone),{buttons:contactButtons(),chips:['POS ဈေးနှုန်း']});
    if (has(q, ['နှစ်လုံး','2 လုံး','lan','network ချိတ်','cloud pos','ဖုန်းနဲ့ pos','android pos','mobile pos','နှစ်ဆိုင်','ဆိုင်ခွဲ','two shops','two branches','branch pos']))
      return reply('pos-single', pick(lang,'NeoTech POS က Windows Computer တစ်လုံးမှာ Offline သုံးဖို့ လုပ်ထားတာပါနော် 🖥️ Computer နှစ်လုံး LAN/Cloud ချိတ်သုံးတာတော့ မပါပါဘူး။ ဆိုင်ခွဲ/စက်အများကြီး လိုရင် ဆိုင်နဲ့ တိုင်ပင်ပေးပါနော် — ဖုန်း ' + CONFIG.phone,'NeoTech POS is an offline Windows POS for one computer 🖥️ LAN/cloud multi-PC sharing is not included. For multiple branches/PCs, please discuss with the shop — ' + CONFIG.phone),{buttons:contactButtons(),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['expiry','သက်တမ်းကုန်ရက် ပစ္စည်း','ရက်လွန်','ကုန်ဆုံးရက်','exp date','သက်တမ်းကုန်ခါနီး']))
      return reply('pos-expiry', pick(lang,'POS မှာ ပစ္စည်း Expiry Date မှတ်ထားပြီး သက်တမ်းကုန်ခါနီး သတိပေးပါတယ်နော် 📅 ကုန်စုံ/အလှကုန်/ဆေးဆိုင်တွေအတွက် အထူးအသုံးဝင်ပါတယ်။','POS records product expiry dates and warns before they expire 📅 Great for grocery/cosmetics/pharmacy shops.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['size','color','အရွယ်','အရောင် ခွဲ','variant']))
      return reply('pos-variant', pick(lang,'POS မှာ အဝတ်အထည်လို Size × Color ခွဲပြီး Stock/Barcode သီးသန့် မှတ်ထားနိုင်ပါတယ်နော် 👕','POS supports size × colour variants with separate stock/barcodes, e.g. for clothing 👕'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['quotation','ဈေးနှုန်းတင်ပြ','quote','ဈေးတင်ပြ']))
      return reply('pos-quotation', pick(lang,'POS မှာ Quotation ထုတ်ပြီး Customer လက်ခံရင် အရောင်းအဖြစ် တန်းပြောင်းလို့ရပါတယ်နော် 📋 FOC/% Discount လည်း ထည့်နိုင်ပါတယ်။','POS creates quotations and converts them to a sale when accepted 📋 FOC/% discounts supported.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['return','refund pos','ပြန်လဲ','ကုန်ပြန်','ငွေပြန်အမ်း pos','အလဲအထပ်']))
      return reply('pos-return', pick(lang,'POS မှာ Return/Refund မှတ်ထားနိုင်ပြီး Stock အလိုအလျောက် ပြန်ဝင်ပါတယ်နော် ↩️','POS records returns/refunds and restores stock automatically ↩️'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['discount','လျှော့ဈေး','အလျှော့','promo','promotion pos']))
      return reply('pos-discount', pick(lang,'POS အရောင်းမှာ Discount (% (သို့) ကျပ်) ထည့်နိုင်ပါတယ်နော် 🏷️ ဝန်ထမ်း လျှော့ခွင့်ကိုလည်း Admin က ထိန်းထားနိုင်ပါတယ်။','POS sales support % or amount discounts 🏷️ Admin can control staff discount permission.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['အသုံးစရိတ်','expense','နေ့စဉ်အသုံး','ကုန်ကျစရိတ် မှတ်']))
      return reply('pos-expense', pick(lang,'POS မှာ နေ့စဉ် အသုံးစရိတ် မှတ်ထားနိုင်ပြီး အမြတ်အစွန်း Report မှာ ထည့်တွက်ပေးပါတယ်နော် 💸 ဝန်ထမ်းက ယနေ့ အသုံးစရိတ်ကို ကြည့်/ထည့်/ပြင်/ဖျက် လုပ်နိုင်ပါတယ်။','POS records daily expenses and includes them in profit reports 💸 Staff can view/add/edit/delete today expenses.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['supplier','ပစ္စည်းသွင်း','ကုန်ဝင် မှတ်','purchase','အဝယ်စာရင်း']))
      return reply('pos-supplier', pick(lang,'POS မှာ ကုန်ဝင် (ဘယ်သူ့ဆီက) မှတ်ထားနိုင်ပြီး Supplier ကို ပေးရန်ကျန် အကြွေးလည်း ခွဲမှတ်နိုင်ပါတယ်နော် 🚚','POS records goods-in (from whom) and supplier payables separately 🚚'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['service အလုပ်','ပြင်အလုပ် မှတ်','job card','warranty မှတ်']))
      return reply('pos-service', pick(lang,'POS မှာ Service အလုပ် (စက်လက်ခံ/ပြင်/ပြန်ပေး) နဲ့ Supplier Warranty မှတ်ထားနိုင်ပါတယ်နော် 🔧 Service ဘောက်ချာ ဒီဇိုင်းလည်း သီးသန့် ပြင်နိုင်ပါတယ်။','POS tracks service jobs (receive/repair/return) and supplier warranty 🔧 Service voucher design is customizable separately.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['guide','သင်တန်း','tutorial','သုံးနည်း သင်','ဘယ်လိုသုံးရ pos','အသုံးပြုနည်း','လမ်းညွှန်']))
      return reply('pos-guide', pick(lang,'POS ထဲမှာ မြန်မာလို Guide (ပုံနဲ့တကွ) နဲ့ Tutorial Video တွေ ပါပါတယ်နော် 📖 မသိတာရှိရင် Telegram ကနေ မေးလို့လည်း ရပါတယ်။','POS includes a Burmese guide with pictures and tutorial videos 📖 You can also ask us on Telegram.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['windows ဘယ်','system requirement','requirement','စက်အနိမ့်ဆုံး','spec လို pos','windows လို','စက်လိုအပ်ချက်']))
      return reply('pos-requirement', pick(lang,'NeoTech POS က Windows 10/11 Computer မှာ သုံးနိုင်ပါတယ်နော် 🖥️ Offline ဖြစ်လို့ စက်အရမ်းအားကောင်းဖို့ မလိုပါဘူး။ ကိုယ့်စက်နဲ့ ရမရ သေချာချင်ရင် ၁၅ ရက် အခမဲ့ စမ်းသုံးကြည့်ပါနော်။','NeoTech POS runs on Windows 10/11 PCs 🖥️ It is offline and does not need a powerful machine. Try the 15-day free trial on your PC.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS စမ်းသုံးရန်','POS ဈေးနှုန်း']});
    if (has(q, ['logo ထည့်','ဆိုင်နာမည် ထည့်','customize','ပုံစံ ပြင်','theme','menu ပြင်','အရောင် ပြောင်း']))
      return reply('pos-customize', pick(lang,'POS မှာ ဆိုင်နာမည်/Logo၊ ဘောက်ချာ ပုံစံ၊ Menu နာမည်/ဖျောက်/ပြန်စီ၊ Theme အရောင် အကုန် Customize လုပ်နိုင်ပါတယ်နော် 🎨','POS is fully customizable: shop name/logo, voucher design, menu rename/hide/reorder, themes 🎨'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['နေ့ပိတ်','daily close','ငွေစာရင်း ချုပ်','အရောင်းချုပ်','နေ့စဉ် ချုပ်','ငွေချုပ်']))
      return reply('pos-daily', pick(lang,'POS မှာ နေ့စဉ် အရောင်း/အသုံးစရိတ်/အမြတ် စာရင်းချုပ် ကြည့်နိုင်ပြီး PDF Report လည်း ထုတ်နိုင်ပါတယ်နော် 📊','POS shows daily sales/expense/profit summaries with PDF reports 📊'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['barcode','ဘားကုဒ်','scanner','စကန်နာ','scan ဖတ်','camera scan']))
      return reply('pos-barcode', pick(lang,'NeoTech POS မှာ Barcode Scanner (USB) ချိတ်သုံးနိုင်သလို Camera နဲ့လည်း Scan ဖတ်နိုင်ပါတယ်နော် 📷 ပစ္စည်းကို Scan ဖတ်လိုက်တာနဲ့ အရောင်းထဲ တန်းဝင်ပြီး ဈေး/Stock အလိုအလျောက် တွက်ပေးပါတယ်။ Scanner မရှိလည်း နာမည်ရိုက်ရှာပြီး ရောင်းလို့ရပါတယ်နော်။','NeoTech POS works with a USB barcode scanner and camera scanning 📷 Scanning adds the item with price/stock automatically. You can also search by name without a scanner.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['printer','ပရင်တာ','80mm','58mm','a5','a4','ဘောက်ချာ ထုတ်','ဘောက်ချာ print','thermal','voucher print','voucher ထုတ်','receipt print']))
      return reply('pos-printer', pick(lang,'POS ဘောက်ချာကို A4 / A5 / 80mm / 58mm Printer အမျိုးမျိုးနဲ့ ထုတ်နိုင်ပါတယ်နော် 🖨️ Thermal Printer (80mm) ဆိုရင် ဆိုင်အရောင်းအတွက် အမြန်ဆုံးပါ။ Print Customize မှာ ဆိုင်နာမည်/Logo/ပုံစံ ပြင်လို့ရပါတယ်။','POS vouchers print on A4 / A5 / 80mm / 58mm printers 🖨️ An 80mm thermal printer is fastest for shop sales. Shop name/logo/layout are customizable.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['ဝန်ထမ်း','staff','permission','ခွင့်ပြု','အလုပ်သမား','cashier','အရောင်းဝန်ထမ်း','admin account']))
      return reply('pos-staff', pick(lang,'POS မှာ Owner/Admin နဲ့ ဝန်ထမ်း အကောင့် ခွဲထားနိုင်ပါတယ်နော် 👥 ဝန်ထမ်းက ယနေ့အရောင်းပဲ မြင်ရပြီး အမြတ်/ကုန်ကျစရိတ် မမြင်ရအောင် သတ်မှတ်ထားလို့ရပါတယ်။ ဘယ် Menu သုံးခွင့်ပေးမလဲဆိုတာ Admin က ရွေးပေးနိုင်ပါတယ်နော်။','POS has owner/admin and staff accounts 👥 Staff can be limited to today sales only, without seeing profit/cost. Admin controls which menus each person can use.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['stock','လက်ကျန်','ကုန်ဝင်','ကုန်ထွက်','ပစ္စည်းစာရင်း','inventory','ပစ္စည်းကျန်']))
      return reply('pos-stock', pick(lang,'POS မှာ လက်ကျန် Stock ကို အလိုအလျောက် တွက်ပေးပါတယ်နော် 📦 ကုန်ဝင် (ဘယ်သူ့ဆီက)၊ ကုန်ထွက် (ဘယ်သူ့ဆီ)၊ အရောင်း ခွဲမှတ်ထားပြီး Stock နည်းလာရင် သတိပေးပါတယ်။','POS tracks remaining stock automatically 📦 Goods-in, goods-out and sales are recorded separately, with low-stock awareness.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['အကြွေး','debt','အတိုး','ပေးရန်ရှိ','ရရန်ရှိ','customer အကြွေး']))
      return reply('pos-debt', pick(lang,'POS မှာ အကြွေးယူတဲ့ Customer စာရင်း၊ ပေးရန်ကျန်၊ ပြန်ဆပ်တာ မှတ်ထားနိုင်ပါတယ်နော် 📒 Supplier ကို ပေးရန်ရှိတာလည်း ခွဲမှတ်နိုင်ပါတယ်။','POS records customer debt, remaining balances and repayments 📒 Supplier payables are tracked separately too.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['report','အစီရင်ခံ','အမြတ်','စာရင်းချုပ်','profit','pdf report','လစဉ် စာရင်း']))
      return reply('pos-report', pick(lang,'POS မှာ နေ့စဉ်/လစဉ် အရောင်း၊ အမြတ်၊ အသုံးစရိတ် Report တွေ ကြည့်နိုင်ပြီး PDF ထုတ်လို့လည်း ရပါတယ်နော် 📊','POS shows daily/monthly sales, profit and expense reports, with PDF export 📊'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['backup','data ပျောက်','data လုံခြုံ','စာရင်း ပျောက်','auto backup','data သိမ်း']))
      return reply('pos-backup', pick(lang,'POS Data က ကိုယ့် Computer ထဲမှာပဲ ရှိပြီး Auto Backup လည်း ပါပါတယ်နော် 💾 USB/Drive ထဲ Backup ဖိုင် ပုံမှန် ကူးထားရင် Computer ပျက်ရင်တောင် စာရင်း ပြန်ရနိုင်ပါတယ်။','POS data stays on your own computer with auto backup 💾 Copy the backup to USB/Drive regularly so records survive a PC failure.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')].concat(contactButtons()),chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
    if (has(q, ['internet လို','အင်တာနက် လို','online လို','wifi လို']))
      return reply('pos-offline', pick(lang,'POS သုံးဖို့ Internet မလိုပါဘူးနော် ✅ Offline အလုပ်လုပ်ပါတယ်။ Activation Key ထည့်ချိန်မှာပဲ Internet တစ်ကြိမ် လိုပါတယ်။','No internet needed to use the POS ✅ It works offline; internet is needed once for activation.'),{buttons:[btnRoute('POS အသေးစိတ်','pos.html')],chips:['POS ဈေးနှုန်း','POS စမ်းသုံးရန်']});
  }
  /* payment / delivery — never invent */
  if (has(q, ['ငွေချေ','payment method','kbzpay','kpay','wavepay','wave pay','wave ရလား','ဘဏ် လွှဲ','ငွေလွှဲ','ဘယ်လို ပေးရ','aya pay','cb pay']))
    return reply('payment', pick(lang,'ငွေချေနည်းကို ဆိုင်နဲ့ တိုက်ရိုက် အတည်ပြုပေးပါနော် 🙏 ဖုန်း ' + CONFIG.phone + ' (သို့) Telegram @kohtike1367 ကနေ မေးလိုက်ရင် အဆင်ပြေဆုံး နည်းလမ်း ပြောပြပါမယ်။ ကျွန်မ မသေချာတာ မပြောချင်လို့ပါနော်။','Please confirm the payment method directly with the shop 🙏 Call ' + CONFIG.phone + ' or message Telegram @kohtike1367 for the best option.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['ပို့ပေး','delivery','အိမ်ရောက်','ပို့ခ','တင်ပို့']))
    return reply('delivery', pick(lang,'ပို့ပေးနိုင်မနိုင်နဲ့ ပို့ခက နေရာပေါ် မူတည်လို့ ဆိုင်ကို အရင် မေးပေးပါနော် 🚚 ဖုန်း ' + CONFIG.phone + ' / Telegram @kohtike1367 ပါ။ POS Activation Key ဆိုရင်တော့ Telegram ကနေ ပို့ပေးပါတယ်နော်။','Delivery availability and fee depend on your location, so please ask the shop first 🚚 ' + CONFIG.phone + ' / Telegram @kohtike1367. POS activation keys are sent via Telegram.'),{buttons:contactButtons(),chips:CHIPS});
  /* service process */
  if (has(q, ['ဘယ်လောက်ကြာ','ဘယ်နှစ်ရက်','ကြာမလဲ','how long','စောင့်ရမလား']) && has(q, ['ပြင်','service','windows','တင်','repair']))
    return reply('service-time', pick(lang,'ပြင်ချိန်က ပြဿနာပေါ် မူတည်ပါတယ်နော် ⏱️ Windows တင်တာ/Software Setup ဆိုရင် ပုံမှန် တစ်ရက်အတွင်း ရတတ်ပြီး၊ Hardware/Motherboard ဆိုရင် စစ်ဆေးပြီးမှ အချိန် ပြောပြပါမယ်။ မပြင်ခင် ဈေးနဲ့ အချိန်ကို အရင် ပြောပြပါတယ်နော်။','Repair time depends on the problem ⏱️ Windows/software setup is usually same-day; hardware/motherboard timing is quoted after diagnosis. We quote price and time before repairing.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['ဘာယူလာ','ဘာတွေ ယူလာ','charger ယူ','bring what','ယူလာရမလဲ']))
    return reply('service-bring', pick(lang,'ဆိုင်လာရင် စက်နဲ့အတူ Charger/Adapter ပါ ယူလာပေးပါနော် 🔌 အရေးကြီး File ရှိရင် ကြိုပြောပါ — မပြင်ခင် Backup လုပ်ပေးပါမယ်။ Password ရှိရင်လည်း စစ်ဆေးဖို့ လိုနိုင်ပါတယ်နော်။','Please bring the charger/adapter with the machine 🔌 Tell us about important files first — we back up before repairing. A login password may be needed for testing.'),{buttons:contactButtons(),chips:CHIPS});
  if (!exactNamed300 && !/(^|[^a-z])pos([^a-z]|$)/.test(q) && has(q, ['အာမခံ','warranty ရ','warranty ရှိ','ပြန်ပျက်']))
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
  /* paid software names -> free legitimate alternative */
  var PAID_ALT = [
    ['photoshop','gimp krita photo editor','Adobe Photoshop'],
    ['illustrator','inkscape vector design','Adobe Illustrator'],
    ['premiere','shotcut kdenlive capcut video editor','Adobe Premiere'],
    ['idm','free download manager xdm jdownloader downloader','Internet Download Manager'],
    ['winrar','7-zip peazip bandizip archive','WinRAR'],
    ['microsoft word','libreoffice wps office document','Microsoft Word'],
    ['microsoft excel','libreoffice wps office spreadsheet','Microsoft Excel'],
    ['microsoft powerpoint','libreoffice wps office presentation','Microsoft PowerPoint'],
    ['after effects','shotcut kdenlive capcut video editor','Adobe After Effects'],
    ['autocad','inkscape blender design 3d','AutoCAD'],
    ['coreldraw','inkscape vector design','CorelDRAW'],
    ['microsoft office','libreoffice wps office document','Microsoft Office'],
    ['adobe acrobat pro','pdf24 creator stirling pdf editor','Adobe Acrobat Pro'],
    ['spotify premium','spotify clementine music player','Spotify Premium'],
    ['youtube premium','youtube video browser','YouTube Premium'],
    ['netflix','youtube kodi video player','Netflix'],
    ['camtaisa','obs studio screen recorder','Camtasia'],
    ['camtasia','obs studio screen recorder','Camtasia'],
    ['zoom pro','zoom jitsi meet meeting','Zoom Pro'],
    ['teamviewer premium','anydesk rustdesk remote desktop','TeamViewer Premium']
  ];
  for (var pa = 0; pa < PAID_ALT.length; pa++) {
    if (q.indexOf(PAID_ALT[pa][0]) !== -1 && has(q, ['software','ဆော့ဖ်ဝဲ','download','ဒေါင်း','လိုချင်','ရှိလား','အခမဲ့','free','သုံးချင်','ပေး','ရချင်','premium','pro'])) {
      var paFound = searchApps(apps, PAID_ALT[pa][1], 5);
      var paCards = cardsOf(paFound, lang);
      return reply('free-alternative', pick(lang,
        PAID_ALT[pa][2] + ' က Paid Software မို့ အခမဲ့ မပေးနိုင်ပါဘူးနော် 🙏 အစားထိုး အခမဲ့ တရားဝင် သုံးနိုင်တာက ' + (paFound[0] ? paFound[0].name : 'အခမဲ့ Software') + ' ပါနော် — အလုပ်အများစု လုပ်နိုင်ပါတယ်။ တခြား ရွေးချယ်စရာတွေလည်း အောက်မှာ ပြထားပါတယ်။',
        PAID_ALT[pa][2] + ' is paid software, so we cannot provide it free 🙏 A free, legitimate alternative is ' + (paFound[0] ? paFound[0].name : 'free software') + ', which covers most tasks. More options below.'),
        { cards: paCards, lastResults: paCards, chips: CHIPS });
    }
  }
  /* recommend by need */
  var need = has(q, ['စက်ဝယ်','စက် ဝယ်','pc ဝယ်','laptop ဝယ်','computer ဝယ်','သိန်း']) && has(q, ['ဝယ်','သိန်း','gaming','edit']) ? null : needReply(q, lang, apps);
  if (need) return need;
  /* PC buying advice */
  if (has(q, ['pc ဝယ်','computer ဝယ်','laptop ဝယ်','စက်ဝယ်','စက် ဝယ်','buy a pc','buy laptop','ဘယ် laptop','ဘယ် computer','gaming pc','game ဆော့ဖို့','edit လုပ်ဖို့ စက်','edit စက်','ကျောင်းသုံး','ရုံးသုံး စက်','office သုံး စက်']) || (has(q, ['ဝယ်ချင်တယ်','ဝယ်ချင်']) && has(q, ['သိန်း','gaming','edit','laptop','computer','pc']))) {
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
  if (!exactNamed300 && has(q, ['gpu','graphics card','ဂရပ်ဖစ်']))
    return reply('gpu-basics', pick(lang,'Graphics Card (GPU) က Game နဲ့ Video Edit အတွက် အရေးကြီးပါတယ်နော် 🎮 ရုံးသုံး/စာရိုက်ရုံဆိုရင် သီးသန့် GPU မလိုပါဘူး။ Game ဆော့မယ်ဆိုရင် GPU ကို ဘတ်ဂျက် အများဆုံး ပေးရွေးပါနော်။','A graphics card (GPU) matters for gaming and video editing 🎮 Office/typing does not need a dedicated GPU. For gaming, spend the biggest share on the GPU.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['windows 10 နဲ့ 11','windows 11 နဲ့ 10','windows 10 vs 11','windows ဘယ်ဟာ']))
    return reply('windows-compare', pick(lang,'စက်အသစ်/အားကောင်းရင် Windows 11၊ စက်ဟောင်း/အားနည်းရင် Windows 10 က ပိုချောပါတယ်နော် 🪟 Windows 10 က Update ရပ်သွားပြီမို့ လုံခြုံရေးအတွက် ရရင် Windows 11 တင်တာ ပိုကောင်းပါတယ်။ ဆိုင်မှာ Windows တင်ပေးခြင်း စတင်ဈေး 25,000 ကျပ်ပါ။','Windows 11 for newer/stronger PCs; Windows 10 runs smoother on older/weaker ones 🪟 Windows 10 updates have ended, so Windows 11 is safer if supported. Installation starts at 25,000 Ks.'),{buttons:contactButtons().concat([btnRoute('Service အသေးစိတ်','#/services')]),chips:CHIPS});
  if (has(q, ['windows တင် နည်း','windows install လုပ်နည်း','how to install windows','windows ပြန်တင် နည်း']))
    return reply('windows-install-steps', pick(lang,'Windows တင်နည်း အကျဉ်းပါနော် 🪟\n၁။ အရေးကြီး File တွေ အရင် Backup လုပ်ပါ\n၂။ Microsoft အစစ် Site ကနေ Windows ဆွဲပြီး Bootable USB လုပ်ပါ\n၃။ USB ကနေ Boot တက်ပြီး Install လုပ်ပါ\n၄။ Driver + Update + အခြေခံ Software တပ်ပါ\nကိုယ်တိုင် မလုပ်ရဲရင် ဆိုင်မှာ တင်ပေးပါတယ် — စတင်ဈေး 25,000 ကျပ်၊ Backup အရင် လုပ်ပေးပါတယ်နော်။','Windows install overview 🪟\n1. Back up important files first\n2. Download Windows from Microsoft and make a bootable USB\n3. Boot from USB and install\n4. Install drivers, updates and basic software\nWe can do it for you from 25,000 Ks, backup first.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['printer ဝယ်','ပရင်တာ ဝယ်','printer ရွေး','ဘယ် printer','scanner ဝယ်','scanner ရွေး']))
    return reply('printer-buying', pick(lang,'Printer ရွေးရင် ဒါတွေ ကြည့်ပါနော် 🖨️\n• နေ့တိုင်း စာရွက်များများ ထုတ်ရင် Ink Tank (မင်ပုလင်း) အမျိုးအစား ပိုတန်ပါတယ်\n• ဆိုင်ဘောက်ချာဆို 80mm Thermal Printer\n• Wi-Fi ပါရင် ဖုန်းကနေပါ ထုတ်လို့ရပါတယ်\n• Scanner ပါတဲ့ All-in-One ဆိုရင် Scan/Copy ပါ ရပါတယ်\nလက်ရှိဈေးနဲ့ Model ကို ဆိုင်မှာ မေးပေးပါနော်။ Setup လုပ်ပေးခြင်း စတင်ဈေး 15,000 ကျပ်ပါ။','Choosing a printer 🖨️\n• Heavy daily printing: ink-tank models are cheapest to run\n• Shop vouchers: 80mm thermal printer\n• Wi-Fi models print from phones too\n• All-in-one models add scan/copy\nAsk the shop for current models/prices. Setup starts at 15,000 Ks.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['router','ရောက်တာ','wifi အားနည်း','wifi မမိ','လိုင်းအားနည်း']))
    return reply('router-basics', pick(lang,'Wi-Fi အားနည်းရင် Router ကို အိမ်အလယ်နဲ့ မြင့်တဲ့နေရာ ထားပါနော် 📶 နံရံထူရင် အားကျပါတယ်။ အိမ်ကျယ်ရင် Router အားကောင်းတာ (သို့) ထပ်ဆင့် တစ်လုံး လိုနိုင်ပါတယ်။ Setup လုပ်ပေးခြင်း စတင်ဈေး 15,000 ကျပ်ပါနော်။','For weak Wi-Fi, place the router centrally and high 📶 Thick walls weaken it. Large homes may need a stronger router or a second access point. Setup starts at 15,000 Ks.'),{buttons:contactButtons(),chips:CHIPS});
  if (!exactNamed300 && has(q, ['ups','မီးပျက်','အင်ဗာတာ','inverter','မီးအားကျ']))
    return reply('ups-basics', pick(lang,'မီးပျက်တတ်တဲ့ နေရာမှာ UPS သုံးရင် Computer ကို ရုတ်တရက် မပိတ်ဘဲ Save လုပ်ချိန် ရပါတယ်နော် 🔋 Desktop ဆိုရင် UPS အထူးလိုပြီး၊ Laptop က Battery ပါလို့ ပိုခံပါတယ်။ ကိုယ့်စက် Watt နဲ့ ကိုက်တာ ရွေးရပါမယ် — ဆိုင်မှာ မေးပေးပါနော်။','A UPS gives you time to save work when power cuts 🔋 Desktops especially need one; laptops have batteries. Choose by your PC wattage — ask the shop.'),{buttons:contactButtons(),chips:CHIPS});
  if (has(q, ['ဘယ်ဟာ အကောင်းဆုံး','which is best','အကောင်းဆုံး software','best app'])) {
    var pop2 = apps.filter(function(a){return a.popular;}).slice(0,5);
    var pcards = cardsOf(pop2.length?pop2:apps.slice(0,5), lang);
    return reply('which-best', pick(lang,'ဘာအတွက် သုံးမှာလဲပေါ် မူတည်ပါတယ်နော် ⭐ အသုံးအများဆုံးတွေကို ပြထားပါတယ်။ Video/Photo/PDF စသဖြင့် လိုအပ်ချက်လေး ပြောရင် အတိအကျ ရွေးပေးပါမယ်။','It depends what you need it for ⭐ Here are the most popular. Tell me the job (video/photo/PDF…) and I will pick exactly.'),{cards:pcards,lastResults:pcards,chips:['Video Edit Software','PDF Software','Office Software အခမဲ့']});
  }
  return null;
}

/* ---------------- free image generation ----------------
   Cloudflare Workers AI FLUX.1 schnell via worker POST /image ONLY
   (free 10,000 neurons/day). No third-party fallback: watermarked
   generators must never appear in NeoTech AI images. On failure we
   retry once, then reply honestly with a retry button.
   Per-visitor cap: CONFIG.imageDailyLimit (counted on success only). */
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
  ['pan', 'colorful flowers'], ['ain', 'beautiful modern house'], ['kar', 'modern car on a road'],
  ['သင်္ကြန်', 'Myanmar Thingyan water festival celebration'],
  ['မုန့်ဟင်းခါး', 'bowl of Myanmar mohinga fish noodle soup'],
  ['ထမင်း', 'plate of Myanmar rice and curry'],
  ['လက်ဖက်', 'Myanmar tea leaf salad lahpet'],
  ['ပုဂံ', 'ancient Bagan temples in Myanmar at sunrise'],
  ['bagan', 'ancient Bagan temples in Myanmar at sunrise'],
  ['အင်းလေး', 'Inle Lake Myanmar with leg-rowing fisherman'],
  ['ရှမ်းပြည်', 'Shan State Myanmar hills landscape'],
  ['ဆရာတော်', 'Buddhist monk in maroon robes meditating peacefully'],
  ['ဘုန်းကြီး', 'Buddhist monk in maroon robes'],
  ['ဆရာ', 'teacher in a classroom'], ['teacher', 'teacher in a classroom'],
  ['ဆရာဝန်', 'doctor in a hospital'], ['doctor', 'doctor in a hospital'],
  ['ကျောင်းသား', 'student studying with books'], ['student', 'student studying'],
  ['လယ်သမား', 'farmer in green rice fields'], ['farmer', 'farmer in fields'],
  ['အင်ဂျင်နီယာ', 'engineer with laptop and blueprints'],
  ['မွေးနေ့', 'birthday cake with candles and balloons'], ['birthday', 'birthday cake with candles'],
  ['မင်္ဂလာဆောင်', 'elegant wedding celebration'], ['wedding', 'elegant wedding celebration'],
  ['ကလေး', 'happy child playing'], ['baby', 'cute baby smiling'],
  ['ယုန်', 'cute rabbit'], ['rabbit', 'cute rabbit'],
  ['ငါး', 'colorful tropical fish underwater'], ['fish', 'colorful fish underwater'],
  ['လိပ်ပြာ', 'beautiful butterfly on flower'], ['butterfly', 'beautiful butterfly'],
  ['ပန်ဒါ', 'cute panda eating bamboo'], ['panda', 'cute panda'],
  ['ခြင်္သေ့', 'majestic lion'], ['lion', 'majestic lion'],
  ['ဝက်', 'cute pig'], ['နွား', 'cow in green field'],
  ['မြွေဟောက်', 'cobra snake'], ['မိကျောင်း', 'crocodile'],
  ['ရထား', 'train traveling through countryside'], ['train', 'train in countryside'],
  ['လေယာဉ်', 'airplane flying in blue sky'], ['airplane', 'airplane in sky'],
  ['သင်္ဘော', 'ship sailing on ocean'], ['ship', 'ship on ocean'],
  ['စက်ဘီး', 'bicycle in a park'], ['bicycle', 'bicycle in park'],
  ['တံတားကြီး', 'grand suspension bridge'],
  ['ရေတံခွန်', 'beautiful waterfall in forest'], ['waterfall', 'waterfall in forest'],
  ['သဲကန္တာရ', 'desert dunes at sunset'], ['desert', 'desert dunes'],
  ['တောအုပ်', 'lush green forest'], ['forest', 'lush green forest'],
  ['ကျွန်း', 'tropical island with palm trees'], ['island', 'tropical island'],
  ['မီးတောင်', 'volcano with lava'], ['volcano', 'volcano'],
  ['သက်တံ့', 'rainbow over green hills'], ['rainbow', 'rainbow over hills'],
  ['မိုးတိမ်', 'fluffy clouds in blue sky'], ['cloud', 'fluffy clouds'],
  ['နေလုံး', 'bright sun in sky'], ['sun', 'bright sun'],
  ['ဖုန်းဆိုင်', 'mobile phone shop interior'],
  ['အဝတ်ဆိုင်', 'clothing store interior with colorful clothes'],
  ['ကုန်စုံဆိုင်', 'grocery store interior with shelves of goods'],
  ['စားသောက်ဆိုင်', 'cozy restaurant interior'],
  ['ကော်ဖီဆိုင်', 'cozy coffee shop interior'],
  ['စာကြည့်တိုက်', 'grand library with bookshelves'], ['library', 'grand library'],
  ['အားကစားကွင်း', 'football stadium with lights'],
  ['ကမ်းခြေ', 'sandy beach with palm trees'],
  ['ဥယျာဉ်', 'beautiful garden with flowers'], ['garden', 'beautiful garden'],
  ['anime', 'anime style illustration'], ['အနီမဲ', 'anime style illustration'],
  ['ကာတွန်း', 'cartoon style illustration'], ['cartoon', 'cartoon style illustration'],
  ['3d', '3D render style'], ['watercolor', 'watercolor painting style'],
  ['ရေဆေး', 'watercolor painting style'],
  ['realistic', 'photorealistic'], ['အစစ်လို', 'photorealistic'],
  ['အဝါရောင်', 'yellow color theme'], ['ခရမ်းရောင်', 'purple color theme'],
  ['ပန်းရောင်', 'pink color theme'], ['အဖြူရောင်', 'white color theme'],
  ['အနက်ရောင်', 'black color theme'], ['လိမ္မော်ရောင်', 'orange color theme'],
  ['မနက်ခင်း', 'morning light'], ['ညဘက်', 'night scene with lights'],
  ['မိုးရွာနေတဲ့', 'rainy atmosphere'], ['နှင်းကျနေတဲ့', 'snowy atmosphere'],
  ['ရယ်နေတဲ့', 'smiling happily'], ['ချစ်စရာကောင်းတဲ့', 'adorable and cute'],
  ['ကြီးမားတဲ့', 'grand and majestic'], ['သေးသေးလေး', 'tiny and cute']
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
  if (!translateImagePrompt._sorted) translateImagePrompt._sorted = IMAGE_WORDS.slice().sort(function (a, b) { return b[0].length - a[0].length; });
  var sorted = translateImagePrompt._sorted;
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
  if ((has(q, ['logo design', 'logo လုပ်ပေး', 'လိုဂို လုပ်ပေး', 'လိုဂို ဆွဲ', 'poster design', 'banner design', 'ပိုစတာ လုပ်ပေး']) && q.indexOf('pos') === -1 && q.indexOf('customize') === -1) ||
      has(q, ['ပုံထုတ်', 'ပုံဆွဲ', 'ပုံဖန်တီး', 'ပုံလုပ်', 'ဓာတ်ပုံထုတ်', 'ဓာတ်ပုံဆွဲ', 'image ထုတ်', 'poster ထုတ်', 'poster လုပ်', 'ပိုစတာ ထုတ်', 'ပိုစတာ လုပ်', 'pon htoke', 'pon swal', 'pon lote', 'ပုံလေး ထုတ်', 'ပုံလေး ဆွဲ', 'ပုံလေး လုပ်', 'တစ်ပုံ ထုတ်', 'တစ်ပုံ လုပ်', 'တပုံ ထုတ်', 'ပုံတစ်ပုံ', 'ပုံလေး လုပ်ပေး', 'ပုံဖန်တီးပေး', 'image လုပ်', 'image ဖန်တီး', 'ပုံဆွဲပေး', 'ပုံထုတ်ပေး']) ||
      /(ပုံ|ဓာတ်ပုံ|ပိုစတာ|poster)\s*[^?？]*?(ထုတ်|ဆွဲ|ဖန်တီး|လုပ်ပေး)/.test(q))
    trigger = 'my';
  else if (/\b(generate|create|make|draw|paint)\b[^.?!]*\b(image|picture|photo|poster|logo|artwork|drawing)\b/.test(q) ||
           /\b(image|picture)\s+(generate|generation|create)\b/.test(q) ||
           /^\s*(draw|paint)\s+(a|an|the|me)\b/.test(q) || /^\s*(picture|image|photo)\s+of\b/.test(q) ||
           /\b(make|create|generate|draw)\s+me\s+(a|an|the)\b/.test(q))
    trigger = 'en';
  if (!trigger && imageBlocked(raw) && has(q, ['image','picture','photo','draw','ပုံ'])) return { subject: q, prompt: '', blocked: true };
  if (!trigger && /^(draw|paint|image|picture|ပုံထုတ်|ပုံဆွဲ)[\s?？!.]*$/.test(q)) return { subject: '', prompt: '', needSubject: true };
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
             src: '', source: 'cloudflare' },
    imageRequest: req,
    chips: ['နောက်တစ်ပုံ', 'ပုံထုတ်ပေးပါ', 'POS ဈေးနှုန်း']
  });
}
/* Async: worker /image (Cloudflare FLUX) only. One automatic retry after a
   short delay, then an honest error reply with a retry button — never a
   watermarked third-party image. Daily cap counted on success only. */
function imageErrorReply(req, lang, quota) {
  var retryText = (req.subject ? req.subject + 'ပုံ ထုတ်ပေး' : 'ပုံထုတ်ပေးပါ');
  var r = reply('image-error', pick(lang,
    'ပုံထုတ်လို့ မရသေးဘူး၊ ခဏနေမှ ပြန်စမ်းပေးပါနော် 🙏 ပုံထုတ်စနစ် ခဏ အလုပ်များနေလို့ပါ။ အောက်က ခလုတ်နှိပ်ပြီး ပြန်စမ်းလို့ရပါတယ်နော်။',
    'I could not generate the image just now 🙏 The image service is busy — please wait a moment and tap retry below.'),
    { chips: [retryText, 'POS ဈေးနှုန်း'], retryText: retryText });
  r.imageRecord = quota.record;
  r.lastImageSubject = req.subject; r.lastImagePrompt = req.prompt;
  return r;
}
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
  var endpoint = (ctx.endpoint !== undefined ? ctx.endpoint : CONFIG.endpoint) || '';
  var doFetch = fetchFn || (typeof fetch === 'function' ? fetch : null);
  if (!endpoint || !doFetch) return Promise.resolve(imageErrorReply(req, lang, quota));
  var timeoutMs = ctx.imageTimeoutMs || CONFIG.imageTimeoutMs || 60000;
  var retryDelayMs = ctx.imageRetryDelayMs !== undefined ? ctx.imageRetryDelayMs : 2500;
  function attempt() {
    var seed = Math.floor(Math.random() * 1000000);
    var ctrl = null, timer = null;
    var opts = { method: 'POST', headers: { 'Content-Type': 'application/json' },
                 body: JSON.stringify({ prompt: req.prompt, size: 768, seed: seed }) };
    if (typeof AbortController !== 'undefined') { ctrl = new AbortController(); opts.signal = ctrl.signal; }
    var fetchPromise = Promise.resolve().then(function () { return doFetch(endpoint.replace(/\/$/, '') + '/image', opts); })
      .then(function (res) { if (!res || !res.ok) throw new Error('bad response'); return res.json(); })
      .then(function (data) {
        if (data && data.image && String(data.image).indexOf('data:image/') === 0) {
          var base = imageAnswer(req, lang, seed);
          base.image = { subject: req.subject, prompt: req.prompt, seed: seed,
                         src: String(data.image), source: 'cloudflare' };
          base.imageRecord = { date: quota.record.date, count: quota.record.count + 1 };
          base.lastImageSubject = req.subject; base.lastImagePrompt = req.prompt;
          return base;
        }
        throw new Error('empty image');
      });
    var timeoutPromise = new Promise(function (_, reject) {
      timer = setTimeout(function () { if (ctrl) try { ctrl.abort(); } catch (e) {} reject(new Error('timeout')); }, timeoutMs);
    });
    return Promise.race([fetchPromise, timeoutPromise])
      .then(function (r) { clearTimeout(timer); return r; },
            function (e) { clearTimeout(timer); throw e; });
  }
  return attempt().catch(function () {
    return new Promise(function (resolve) { setTimeout(resolve, retryDelayMs); })
      .then(attempt);
  }).catch(function () { return imageErrorReply(req, lang, quota); });
}

/* On-device Offline AI (Android app only): Gemma-4 E2B via LiteRT-LM,
   model downloaded on demand by the native bridge (NeoTechNative).
   Online Gemini stays default/better; offline model answers general
   questions when the user turns Offline mode on or has no internet. */
var OFFLINE_MODELS = [
  { id: 'e2b', name: 'NeoTech AI Offline အသေး', sizeGB: 2.6, minRamGB: 6, tag: 'Best overall — အကြံပြုထားပါတယ်',
    url: 'https://huggingface.co/litert-community/gemma-4-E2B-it-litert-lm/resolve/main/gemma-4-E2B-it.litertlm' },
  { id: 'e4b', name: 'NeoTech AI Offline အကြီး', sizeGB: 3.7, minRamGB: 8, tag: 'အဖြေအရည်အသွေး ပိုကောင်းတယ် — RAM ပိုလိုတယ်',
    url: 'https://huggingface.co/litert-community/gemma-4-E4B-it-litert-lm/resolve/main/gemma-4-E4B-it.litertlm' }
];
var OFFLINE_MODEL = OFFLINE_MODELS[1]; // E4B primary (user choice 2026-12-24)
function recommendOfflineModel(ramMB) {
  return (ramMB && ramMB >= 7600) ? 'e4b' : 'e2b';
}
/* Instant-ready plan (user 2026-12-24: "တန်းသုံးလို့ရအောင်"): on first
   launch the app auto-downloads the model — no Settings trip. Wi-Fi (or
   user already agreed to mobile data) starts immediately; mobile data
   asks with ONE tap (never silently burn 3.7 GB); paused-by-user stays
   paused until resume; chat stays usable online the whole time. */
function autoOfflinePlan(st, modelId, prefs) {
  if (!st || !st.models) return 'no-bridge';
  prefs = prefs || {};
  var cur = st.models[modelId] || {};
  if (cur.downloaded) return 'ready';
  if (st.downloading) return 'downloading';
  var model = OFFLINE_MODELS.filter(function (x) { return x.id === modelId; })[0] || OFFLINE_MODEL;
  var needMB = Math.round(model.sizeGB * 1024) + 300;
  if (st.freeMB && st.freeMB < needMB) return 'no-storage';
  if (prefs.auto === false) return 'paused';
  if (st.online === false) return 'no-internet';
  if (st.wifi || prefs.dataOk) return 'autodownload';
  return 'ask-data';
}
function offlineSystemPrompt() {
  return 'You are NeoTech AI, the assistant of NeoTech Computer, Pyinmana, Nay Pyi Taw, Myanmar. ' +
    'Open daily 9 AM-7 PM. Phone 09692887691. Telegram @kohtike1367. Website https://neotechmm.github.io/ . ' +
    'Reply in the same language as the user: natural Burmese, English, or mixed. Be helpful and step-by-step. ' +
    'NeoTech POS prices: 1 month 25,000 Ks, 3 months 60,000 Ks, 6 months 110,000 Ks, 1 year 200,000 Ks, ' +
    '3 years 450,000 Ks, 15-day free trial, NO lifetime plan. Never invent prices, stock, warranty or delivery; ' +
    'direct to phone 09692887691 / Telegram @kohtike1367. Only legitimate/free software; refuse cracked software ' +
    'and suggest a free alternative. You are running offline on the phone; say so if asked about live news/prices.';
}
/* Current date/time context sent with EVERY remote (Gemini worker) and
   offline (Gemma) request so the model always knows today/now in
   Myanmar time and never answers "I don't know the date". */
function nowContext() {
  var text = '';
  try {
    text = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Yangon',
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date());
  } catch (e) { text = new Date().toString(); }
  return { iso: new Date().toISOString(), timezone: 'Asia/Yangon',
    text: text + ' (Myanmar time, Asia/Yangon)' };
}
function buildOfflinePrompt(messages, input) {
  var lines = ['[Current date/time: ' + nowContext().text +
    '. Use this for today/date/time questions; never say you do not know the date.]'];
  (messages || []).slice(-8).forEach(function (m) {
    var c = String((m && (m.content || m.text)) || '').slice(0, 1200).trim();
    if (c) lines.push((m.role === 'user' ? 'User: ' : 'NeoTech AI: ') + c);
  });
  var q = String(input || '').trim();
  if (!lines.length || lines[lines.length - 1].indexOf(q) === -1)
    lines.push('User: ' + q);
  return lines.join('\n').slice(-6000);
}
function shouldUseOffline(ctx) {
  return !!(ctx && typeof ctx.offlineAi === 'function' &&
    (ctx.offlineMode === true || ctx.online === false));
}

/* Hybrid router: local exact facts first, Gemini (via worker) for general
   questions only, local fallback on empty/error/timeout/quota. */
var LOCAL_FIRST = true;
function routeAnswer(input, ctx, fetchFn) {
  ctx = ctx || {};
  var clarify = clarifyReply(input);
  if (clarify && !(ctx.image && ctx.image.data)) return Promise.resolve(clarify);
  var local = answer(input, ctx);
  if (local.intent === 'image' || local.intent === 'image-ask' || local.intent === 'image-blocked')
    return generateImage(input, ctx, fetchFn).then(function (r) { return r || local; });
  var endpoint = (ctx.endpoint !== undefined ? ctx.endpoint : CONFIG.endpoint) || '';
  var doFetch = fetchFn || (typeof fetch === 'function' ? fetch : null);
  var hasImage = !!(ctx.image && ctx.image.data && ctx.image.mime);
  if (!hasImage && local.intent === 'fallback' && shouldUseOffline(ctx)) {
    var offLang = isMy(norm(input)) ? 'my' : 'en';
    return Promise.resolve()
      .then(function () { return ctx.offlineAi(buildOfflinePrompt(ctx.messages, input)); })
      .then(function (text) {
        text = String(text || '').trim();
        if (!text) throw new Error('offline-empty');
        return reply('offline-ai', text,
          { chips: followUpChips('remote', offLang), memory: detectMemory(expandRoman(norm(input)), ctx.memory) });
      })
      .catch(function () {
        if (ctx.online === false)
          return reply('offline', pick(offLang,
            'Internet မရှိသေးဘူးနော် 📶 Offline AI Model ကို ဆက်တင်ထဲမှာ အရင် Download လုပ်ထားရင် Internet မရှိလည်း မေးလို့ရပါတယ်။ NeoTech ဈေးနှုန်း/Software တွေကိုတော့ အခုလည်း မေးလို့ရပါတယ်။',
            'No internet 📶 Download the Offline AI model in Settings first, then I can answer without internet. NeoTech prices/software still answer now.'),
            { buttons: contactButtons(), chips: CHIPS, retryText: String(input || '') });
        return null; // online: fall through to Gemini below
      })
      .then(function (r) { return r || routeRemote(); });
  }
  return routeRemote();
  function routeRemote() {
  if (!hasImage && local.intent === 'fallback' && ctx.online === false)
    return Promise.resolve(reply('offline', remoteErrorText('offline', isMy(norm(input)) ? 'my' : 'en'),
      { buttons: contactButtons(), chips: CHIPS, retryText: String(input || '') }));
  if (!hasImage && (local.intent !== 'fallback' || !endpoint || !doFetch)) return Promise.resolve(local);
  if (hasImage && (!endpoint || !doFetch))
    return Promise.resolve(reply('vision-unavailable', pick(isMy(norm(input)) ? 'my' : 'en',
      'ပုံကို ကြည့်ဖြေဖို့ Server ချိတ်ဆက်မှု လိုပါတယ်နော် 🙏 အခု မရသေးလို့ Error စာသားကို ရိုက်ပို့ပေးပါ၊ ဒါမှမဟုတ် ဆိုင် Telegram ကို ပုံပို့ပေးပါနော်။',
      'Photo answers need the server connection 🙏 Please type the error text, or send the photo to our Telegram.'),
      { buttons: contactButtons(), chips: CHIPS }));
  var msgs = (ctx.messages && ctx.messages.length ? ctx.messages : [{ role:'user', content:String(input||'') }]).slice(-20)
    .map(function(m){ return { role: m.role === 'user' ? 'user' : 'assistant', content: String(m.content || m.text || '').slice(0,3000) }; });
  var mem = detectMemory(expandRoman(norm(input)), ctx.memory);
  var styleNote = mem.length === 'short' ? '\n(အတိုချုံး ဖြေပါ / answer briefly)'
    : mem.length === 'long' ? '\n(အသေးစိတ် အဆင့်ဆင့် ရှင်းပြပါ / explain in detail step by step)' : '';
  if (styleNote && msgs.length && msgs[msgs.length - 1].role === 'user')
    msgs[msgs.length - 1].content += styleNote;
  var totalChars = 0;
  msgs = msgs.filter(function (m) { totalChars += m.content.length; return totalChars <= 24000; });
  var timeoutMs = ctx.timeoutMs || CONFIG.endpointTimeoutMs || 12000;
  var retryDelayMs = ctx.retryDelayMs != null ? ctx.retryDelayMs : 900;
  function attempt() {
    var ctrl = null, timer = null;
    var payload = { messages: msgs, now: nowContext() };
    if (hasImage) payload.image = ctx.image;
    var opts = { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) };
    if (typeof AbortController !== 'undefined') { ctrl = new AbortController(); opts.signal = ctrl.signal; }
    if (ctx.signal) {
      if (ctx.signal.aborted) return Promise.reject(new Error('aborted'));
      if (ctx.signal.addEventListener) ctx.signal.addEventListener('abort', function(){ if (ctrl) try{ctrl.abort();}catch(e){} });
    }
    var fetchPromise = Promise.resolve().then(function(){ return doFetch(endpoint, opts); })
      .then(function(res){
        if (!res || !res.ok) { var e = new Error('bad response'); e.status = res ? res.status : 0; throw e; }
        return res.json();
      })
      .then(function(data){
        if (data && data.reply) return reply(hasImage ? 'vision' : 'remote', String(data.reply),
          { chips: followUpChips(hasImage ? 'vision' : 'remote', isMy(norm(input)) ? 'my' : 'en'), memory: mem });
        throw new Error('empty reply');
      });
    var timeoutPromise = new Promise(function(_, reject){
      timer = setTimeout(function(){ if (ctrl) try{ctrl.abort();}catch(e){} reject(new Error('timeout')); }, timeoutMs);
    });
    return Promise.race([fetchPromise, timeoutPromise])
      .then(function(r){ clearTimeout(timer); return r; })
      .catch(function(e){ clearTimeout(timer); throw e; });
  }
  return attempt().catch(function(e1){
    if (e1 && (e1.message === 'aborted' || e1.status === 429 || e1.status === 400)) throw e1;
    return new Promise(function(res){ setTimeout(res, retryDelayMs); }).then(attempt);
  }).catch(function(e){
      if (e && e.message === 'aborted')
        return reply('stopped', pick(isMy(norm(input)) ? 'my' : 'en',
          'ရပ်လိုက်ပါပြီနော် ⏹️ နောက်မေးခွန်း မေးလို့ရပါတယ်။',
          'Stopped ⏹️ You can ask the next question.'), { chips: CHIPS });
      if (hasImage) return reply('vision-unavailable', pick(isMy(norm(input)) ? 'my' : 'en',
        'ပုံကို အခု ကြည့်ဖြေလို့ မရသေးပါဘူးနော် 🙏 Server/Gemini ပမာဏ ကုန်နေနိုင်ပါတယ်။ Error စာသားကို ရိုက်ပို့ပေးပါ၊ ဒါမှမဟုတ် ဆိုင် Telegram ကို ပုံပို့ပေးပါနော်။',
        'I could not read the photo right now 🙏 The server/Gemini quota may be exhausted. Please type the error text, or send the photo to our Telegram.'),
        { buttons: contactButtons(), chips: CHIPS, retryText: String(input || '') });
      if (e && e.status === 429)
        return reply('remote-busy', remoteErrorText(429, isMy(norm(input)) ? 'my' : 'en'),
          { buttons: contactButtons(), chips: CHIPS, retryText: String(input || '') });
      return reply('remote-error', remoteErrorText(e && e.status ? e.status : 0, isMy(norm(input)) ? 'my' : 'en'),
        { buttons: contactButtons(), chips: CHIPS, retryText: String(input || '') });
    });
  }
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
  if (has(q, ['install မရ', 'install လုပ်မရ', 'install တင်မရ', 'software တပ်မရ', 'တပ်မရဘူး software']))
    return troubleReply(lang,
      'Software Install မရရင် ⚠️\n၁။ Error စာသားကို ဓာတ်ပုံရိုက်ထားပါ\n၂။ C: Drive နေရာလွတ် ရှိလား စစ်ပါ\n၃။ Installer ကို Right-click > Run as administrator နဲ့ စမ်းပါ\n၄။ Windows Version နဲ့ ကိုက်တဲ့ (64-bit/32-bit) ဟာ ဒေါင်းထားလား စစ်ပါ\nမရရင် ဆိုင်မှာ Software တပ်ဆင်ပေးပါတယ် — စတင်ဈေး 15,000 ကျပ်ပါနော်။',
      'Software will not install ⚠️\n1. Photograph the error message\n2. Check free space on C:\n3. Right-click the installer > Run as administrator\n4. Make sure you downloaded the right build (64-bit/32-bit) for your Windows\nWe can install it for you — from 15,000 Ks.',
      apps, null);
  if (has(q, ['windows error', 'error တက်', 'error ပေါ်', 'app crash', 'program crash', 'ဖွင့်ရင် ပိတ်သွား', 'not responding', 'ရပ်သွား']))
    return troubleReply(lang,
      'Windows / Program Error တက်ရင် ⚠️\n၁။ Error စာသားကို ဓာတ်ပုံရိုက်ထားပါ\n၂။ Restart တစ်ခါ လုပ်ကြည့်ပါ\n၃။ Windows Update နဲ့ Driver Update လုပ်ပါ\n၄။ မကြာသေးခင် တပ်ထားတဲ့ Software ကို ပြန်ဖြုတ်ကြည့်ပါ\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော် — Virus ရှင်းခြင်း/စစ်ဆေးမှု စတင်ဈေး 20,000 ကျပ်ပါ။',
      'Windows or program errors ⚠️\n1. Photograph the error message\n2. Restart once\n3. Run Windows Update and update drivers\n4. Remove recently installed software\nStill failing? Bring it in — diagnosis/clean-up starts at 20,000 Ks.',
      apps, null);
  if (has(q, ['shortcut virus', 'shortcut ဖြစ်', 'usb virus', 'ဖိုင်တွေ shortcut', 'virus', 'ဗိုင်းရပ်စ်', 'malware']))
    return troubleReply(lang,
      'Virus / Shortcut Virus ဖြစ်နိုင်ပါတယ်နော် 🦠\n၁။ USB ကို တခြား Computer တွေမှာ မထိုးပါနဲ့\n၂။ Shortcut တွေကို မနှိပ်ပါနဲ့၊ Data အစစ်က ဖျောက်ထားတာ ဖြစ်တတ်ပါတယ်\n၃။ NeoTech Error Fixer နဲ့ အခမဲ့ စစ်ဆေးရှင်းလင်းနိုင်ပါတယ် (အောက်မှာ ကြည့်ပါ)\n၄။ မရရင် ဆိုင်ယူလာပါ — Virus ရှင်းခြင်း စတင်ဈေး 20,000 ကျပ်ပါနော်',
      'This sounds like a virus / shortcut virus 🦠\n1. Do not plug the USB into other computers\n2. Do not click the shortcuts — your real data is usually just hidden\n3. Try the free NeoTech Error Fixer below\n4. If it persists, bring it to us — virus clean-up starts at 20,000 Ks',
      apps, 'neotech error fixer shortcut virus');
  if (has(q, ['internet နှေး', 'လိုင်းနှေး', 'wifi နှေး', 'net နှေး', 'slow internet', 'internet slow']))
    return troubleReply(lang,
      'Internet နှေးရင် 📶\n၁။ Router Restart လုပ်ကြည့်ပါ (၃၀ စက္ကန့် ပိတ်ပြီး ပြန်ဖွင့်)\n၂။ ဖုန်းနဲ့ အဲဒီ Wi-Fi စမ်းပါ — ဖုန်းလည်းနှေးရင် လိုင်းဘက်ကပါ\n၃။ Download/Update ကြီးတွေ ဆွဲနေလား စစ်ပါ\n၄။ Router နဲ့ နီးနီး (သို့) ကြိုးနဲ့ စမ်းကြည့်ပါ\nမရရင် ဆိုင်မှာ Wi-Fi/Network Setup စစ်ပေးပါတယ် — စတင်ဈေး 15,000 ကျပ်ပါနော်။',
      'Slow internet 📶\n1. Restart the router (off 30 seconds)\n2. Test the same Wi-Fi on your phone — if also slow, it is the line\n3. Check for big downloads/updates running\n4. Move closer to the router or test with a cable\nWe offer Wi-Fi/network setup from 15,000 Ks.',
      apps, null);
  if (has(q, ['zoom အသံ', 'meeting အသံ', 'teams အသံ', 'mic မရ', 'microphone မရ', 'အသံမကြားရ', 'mic အသံ', 'microphone အသံ', 'အသံမဝင်', 'mic မဝင်', 'headphone အသံ', 'အသံမကြား']))
    return troubleReply(lang,
      'Zoom/Meeting အသံမကြားရရင် 🎙️\n၁။ Zoom Settings > Audio မှာ Speaker/Mic မှန်လား စစ်ပြီး Test လုပ်ပါ\n၂။ Headphone တပ်ထားရင် အဲဒီ Headphone ကို ရွေးထားလား စစ်ပါ\n၃။ Windows Privacy မှာ Microphone ခွင့်ပြုထားလား စစ်ပါ\n၄။ Zoom ကို Update လုပ်ပြီး ပြန်ဝင်ကြည့်ပါ\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'No audio in Zoom/meetings 🎙️\n1. In Zoom Settings > Audio, check speaker/mic and test\n2. If using headphones, make sure they are selected\n3. Allow microphone in Windows Privacy settings\n4. Update Zoom and rejoin\nBring it in if it persists.',
      apps, null);
  if (has(q, ['hard disk အသံ', 'hdd အသံ', 'disk အသံမြည်', 'clicking sound', 'တတောက်တောက်']))
    return troubleReply(lang,
      'Hard Disk အသံမြည်နေရင် အရေးကြီးပါတယ် ⚠️\n၁။ အရေးကြီး File တွေ ချက်ချင်း Backup လုပ်ပါ — Disk ပျက်ခါနီး လက္ခဏာ ဖြစ်နိုင်ပါတယ်\n၂။ စက်ကို အတင်း ဆက်မသုံးပါနဲ့\n၃။ SSD လဲလိုက်ရင် မြန်လည်းမြန်၊ စိတ်ချရပါတယ် (တပ်ဆင်ခ စတင်ဈေး 10,000 ကျပ်၊ ပစ္စည်းဖိုး မပါ)\nData အရေးကြီးရင် ဆိုင်ယူလာပါနော်။',
      'A clicking hard disk is serious ⚠️\n1. Back up important files immediately — it may be failing\n2. Avoid heavy use\n3. An SSD upgrade is faster and safer (fitting from 10,000 Ks, parts extra)\nBring it in if your data matters.',
      apps, null);
  if (has(q, ['နှေးနေ', 'နှေးတယ်', 'နှေး', 'slow', 'စက်လေး', 'computer လေး', 'laptop လေး', 'hang', 'ဟမ်း', 'စောင့်နေရ', 'speed up', 'မြန်အောင် လုပ်', 'မြန်ချင်']))
    return troubleReply(lang,
      'PC နှေးရင် ဒီအဆင့်လေးတွေ စစ်ကြည့်ပါနော် 🐢\n၁။ Restart တစ်ခါ လုပ်ကြည့်ပါ\n၂။ Task Manager (Ctrl+Shift+Esc) မှာ CPU/Memory အများဆုံးသုံးနေတဲ့ Program ကို ပိတ်ပါ\n၃။ C: Drive နေရာလွတ် 15% အထက် ရှိပါစေ\n၄။ Startup Program တွေ လျှော့ပါ\n၅။ HDD သုံးနေရင် SSD လဲလိုက်ရင် အများကြီး မြန်လာပါမယ် (တပ်ဆင်ခ စတင်ဈေး 10,000 ကျပ်)\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'If your PC is slow, try these steps 🐢\n1. Restart once\n2. In Task Manager (Ctrl+Shift+Esc), close the heaviest program\n3. Keep at least 15% free space on C:\n4. Reduce startup programs\n5. Upgrading HDD to SSD makes a huge difference (fitting from 10,000 Ks)\nStill slow? Bring it in and we will check it.',
      apps, null);
  if (has(q, ['မပွင့်တော့', 'မပွင့်ဘူး', 'power မလာ', 'no power', "won't turn on", 'wont turn on', 'not turning on', 'ဖွင့်မရ', 'ပါဝါ မလာ']) && !has(q, ['software', 'app မပွင့်', 'program']))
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
  if (has(q, ['ပူနေ', 'အရမ်းပူ', 'overheat', 'ပူပြီး ပိတ်', 'fan သံကျယ်', 'အပူတက်', 'fan အသံကျယ်', 'အပူချိန် မြင့်', 'getting hot', 'too hot']))
    return troubleReply(lang,
      'Computer အရမ်းပူရင် 🌡️\n၁။ လေဝင်လေထွက် ပိတ်နေတဲ့နေရာမှာ မသုံးပါနဲ့၊ စာအုပ်ပုံပေါ် မတင်ပါနဲ့\n၂။ Fan ပေါက်က ဖုန်တွေ သန့်ရှင်းပါ\n၃။ အတွင်းပိုင်း သန့်ရှင်းရေးနဲ့ Thermal Paste လဲရင် အများကြီး သက်သာပါတယ် — စတင်ဈေး 25,000 ကျပ်ပါနော်\nပူပြီး အလိုအလျောက် ပိတ်နေရင် ဆိုင်ယူလာပါနော်။',
      'If the computer overheats 🌡️\n1. Do not block the vents or use it on soft surfaces\n2. Clean dust from the fan vents\n3. Internal cleaning + new thermal paste helps a lot — from 25,000 Ks\nIf it shuts down from heat, please bring it in.',
      apps, null);
  if (has(q, ['password မေ့', 'စကားဝှက် မေ့', 'forgot password', 'password မမှတ်မိ', 'login မရ', 'pin မေ့']))
    return troubleReply(lang,
      'Password မေ့သွားရင် 🔐\n၁။ Microsoft Account နဲ့ ဝင်ထားရင် account.microsoft.com ကနေ Password ပြန်ချိန်းနိုင်ပါတယ်\n၂။ PIN မေ့ရင် "I forgot my PIN" ကနေ ပြန်သတ်မှတ်နိုင်ပါတယ်\n၃။ အရေးကြီးဖိုင်တွေ ရှိရင် ကိုယ်တိုင် အတင်းမလုပ်ပါနဲ့နော် — Data ပျောက်နိုင်ပါတယ်\nဆိုင်ယူလာရင် တရားဝင်နည်းလမ်းနဲ့ ကူညီစစ်ဆေးပေးပါတယ်နော်။',
      'Forgot your password 🔐\n1. With a Microsoft account, reset it at account.microsoft.com\n2. For a forgotten PIN, use "I forgot my PIN"\n3. If important files are on it, do not force it — data could be lost\nBring it in and we will help through legitimate methods.',
      apps, null);
  if (has(q, ['data ပျောက်', 'ဖိုင်ပျောက်', 'file ပျောက်', 'ဖိုင်တွေ ပျောက်', 'ပျောက်သွား', 'ဖျက်မိ', 'deleted', 'data recovery', 'ပြန်ရချင်', 'format ချမိ']))
    return troubleReply(lang,
      'Data ပျောက်သွားရင် အရေးကြီးတာက ⚠️\n၁။ အဲဒီ Drive/USB ကို ဆက်မသုံးပါနဲ့ — ရေးမိလေ ပြန်ရဖို့ ခက်လေပါ\n၂။ Recycle Bin ထဲ အရင်ကြည့်ပါ\n၃။ Format ချမိရင်လည်း ဘာမှ အသစ်မရေးဘဲ ဆိုင်ယူလာပါနော်\nData Backup/ပြန်လည်ရယူရန် အကူအညီ စတင်ဈေး 15,000 ကျပ်ပါ။ ပြန်ရနိုင်မရနိုင်က အခြေအနေပေါ် မူတည်လို့ ပွင့်လင်းစွာ စစ်ဆေးပြောပြပါတယ်နော်။',
      'If data is lost, most important ⚠️\n1. Stop using that drive/USB — writing more makes recovery harder\n2. Check the Recycle Bin first\n3. Even after a format, bring it in without writing anything new\nBackup/recovery help starts at 15,000 Ks; we will honestly assess the chances.',
      apps, null);
  if (has(q, ['မီးလာပြီး မပွင့်', 'fan လည်ပြီး', 'screen မလာဘူး power', 'beep သံ', 'အသံမြည် computer']))
    return troubleReply(lang,
      'Power လာပြီး Screen မလာရင် ⚠️\n၁။ RAM ကို ဖြုတ်/ပြန်တပ် ကြည့်နိုင်ရင် စမ်းပါ (မရဲရင် မလုပ်ပါနဲ့နော်)\n၂။ Monitor ကြိုး/တခြား Monitor စမ်းပါ\n၃။ Beep သံ အရေအတွက်က ပြဿနာ ညွှန်ပြတတ်လို့ မှတ်ထားပါ\nMotherboard/RAM ပြဿနာ ဖြစ်နိုင်လို့ ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော် — Motherboard/Power ပြင် စတင်ဈေး 40,000 ကျပ်ပါ။',
      'Power on but no display ⚠️\n1. Reseat RAM only if you are confident\n2. Test the monitor cable/another monitor\n3. Note any beep pattern — it indicates the fault\nIt may be motherboard/RAM — diagnosis at the shop, repair from 40,000 Ks.',
      apps, null);
  if (has(q, ['black screen', 'screen အမည်း', 'အမည်းရောင်ပဲ', 'အနက်ရောင်ပဲ', 'screen မဲ', 'မျက်နှာပြင် မဲ', 'display မလာ', 'screen မလာ', 'မျက်နှာပြင် မလာ', 'no display', 'screen blank', 'display မပေါ်', 'screen black', 'black after update']))
    return troubleReply(lang,
      'Screen မဲနေရင် ⬛\n၁။ Brightness တင်ကြည့်ပါ၊ Caps Lock မီးလာလား စစ်ပါ\n၂။ HDMI/Display ကြိုး သေချာတပ်ထားလား စစ်ပါ\n၃။ Power ခလုတ် ၁၅ စက္ကန့် ဖိပြီး ပြန်ဖွင့်ကြည့်ပါ\nမရရင် Screen/Graphics ပြဿနာ ဖြစ်နိုင်လို့ ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'Black screen ⬛\n1. Raise brightness; check if the Caps Lock light responds\n2. Check the HDMI/display cable\n3. Hold power 15 seconds and restart\nIf it persists, it may be a screen/graphics fault — bring it in for diagnosis.',
      apps, null);
  if (has(q, ['အသံမလာ', 'အသံမထွက်', 'no sound', 'sound မရ', 'speaker မလာ', 'audio မရ', 'sound not working', 'audio not working', 'no audio']))
    return troubleReply(lang,
      'အသံမလာရင် 🔊\n၁။ Volume အသံချဲ့ထားလား၊ Mute ဖြစ်နေလား စစ်ပါ\n၂။ Speaker/Headphone မှန်တဲ့နေရာ ရွေးထားလား စစ်ပါ (အသံအိုင်ကွန် နှိပ်ကြည့်ပါ)\n၃။ Audio Driver Update လုပ်ကြည့်ပါ\n၄။ တခြား Headphone နဲ့ စမ်းကြည့်ပါ\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'No sound 🔊\n1. Check volume and mute\n2. Check the correct speaker/headphone output is selected\n3. Update the audio driver\n4. Test with another headphone\nStill silent? Bring it in for diagnosis.',
      apps, null);
  if (has(q, ['keyboard မရ', 'ကီးဘုတ် မရ', 'ခလုတ်မရ', 'ခလုတ်တွေ မနှိပ်', 'keyboard ခလုတ်', 'mouse pointer မရွေ့', 'pointer မရွေ့', 'cursor မရွေ့', 'keyboard ပျက်', 'စာရိုက်မရ', 'touchpad မရ', 'mouse မရ', 'မောက်စ် မရ']))
    return troubleReply(lang,
      'Keyboard/Mouse/Touchpad မရရင် ⌨️\n၁။ USB ကြိုး ပြန်ဖြုတ်/တပ် ကြည့်ပါ၊ တခြား Port စမ်းပါ\n၂။ Laptop Touchpad ဆိုရင် Fn ခလုတ်နဲ့ ပိတ်မိနေလား စစ်ပါ\n၃။ Restart လုပ်ကြည့်ပါ\n၄။ အရည်ဖိတ်ထားရင် ချက်ချင်း ပိတ်ပြီး ဆိုင်ယူလာပါနော်\nအစိတ်အပိုင်း လဲတပ်ခ စတင်ဈေး 15,000 ကျပ်ပါ (ပစ္စည်းဖိုး မပါ)။',
      'Keyboard/mouse/touchpad not working ⌨️\n1. Replug USB and try another port\n2. On laptops, check the Fn touchpad toggle\n3. Restart\n4. If liquid was spilled, switch off and bring it in immediately\nPart fitting starts at 15,000 Ks (parts extra).',
      apps, null);
  if (has(q, ['battery မခံ', 'အားသွင်းရင် မီးမလင်း', 'မီးမလင်း', 'အားမဝင်', 'ဘက်ထရီ မခံ', 'battery ကုန်မြန်', 'အားမခံ', 'charging မရ', 'အားသွင်းမရ', 'battery ပွ', 'အားမဝင်', 'အားကုန်မြန်', 'battery drain', 'not charging', 'battery အားကုန်']))
    return troubleReply(lang,
      'Battery အားမခံရင် 🔋\n၁။ Brightness လျှော့၊ မလိုတဲ့ Program ပိတ်ပါ\n၂။ Battery Health စစ်ကြည့်ပါ (ဆိုင်မှာ စစ်ပေးပါတယ်)\n၃။ Battery ပွလာရင်/ဖောင်းလာရင် ဆက်မသုံးပါနဲ့ — အန္တရာယ် ရှိပါတယ်နော်\nBattery လဲတပ်ခ စတင်ဈေး 15,000 ကျပ်ပါ (ပစ္စည်းဖိုး မပါ)။',
      'Battery draining fast 🔋\n1. Lower brightness and close unused programs\n2. Check battery health (we can test it)\n3. If the battery is swollen, stop using it — it is dangerous\nBattery fitting starts at 15,000 Ks (parts extra).',
      apps, null);
  if (has(q, ['usb မသိ', 'usb မဖတ်', 'pendrive မပေါ်', 'usb မပေါ်', 'external hdd မပေါ်']))
    return troubleReply(lang,
      'USB မပေါ်ရင် 💾\n၁။ တခြား USB Port မှာ ထိုးကြည့်ပါ\n၂။ တခြား Computer မှာ ရလား စမ်းပါ — မရရင် USB ပျက်နိုင်ပါတယ်\n၃။ Disk Management မှာ Drive Letter ရှိလား စစ်ပါ\n၄။ Format ချခိုင်းရင် Data အရေးကြီးရင် မချပါနဲ့နော်\nData အရေးကြီးရင် ဆက်မသုံးဘဲ ဆိုင်ယူလာပါနော်။',
      'USB not detected 💾\n1. Try another USB port\n2. Test on another computer — if it fails there too, the USB may be faulty\n3. Check Disk Management for a drive letter\n4. Do not format if the data matters\nBring it in without using it further.',
      apps, null);
  if (has(q, ['screen မှိတ်', 'မျက်နှာပြင် မှိတ်', 'screen flicker', 'screen အစင်း', 'အစင်းကြောင်း ပေါ်', 'display အစင်း']))
    return troubleReply(lang,
      'Screen မှိတ်တုတ်/အစင်းပေါ်ရင် 🖥️\n၁။ Display ကြိုး သေချာတပ်ထားလား စစ်ပါ\n၂။ Graphics Driver Update လုပ်ကြည့်ပါ\n၃။ တခြား Monitor နဲ့ စမ်းရင် Screen လား Graphics လား ခွဲနိုင်ပါတယ်\nScreen လဲတပ်ခ စတင်ဈေး 15,000 ကျပ်ပါ (ပစ္စည်းဖိုး မပါ)။ ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'Screen flickering or lines 🖥️\n1. Check the display cable\n2. Update the graphics driver\n3. Test with another monitor to isolate screen vs graphics\nScreen fitting starts at 15,000 Ks (parts extra).',
      apps, null);
  if (has(q, ['c drive ပြည့်', 'disk ပြည့်', 'နေရာမရှိ', 'storage ပြည့်', 'disk full', 'space မလောက်']))
    return troubleReply(lang,
      'Disk နေရာပြည့်ရင် 💽\n၁။ Recycle Bin ရှင်းပါ၊ Downloads ဖိုဒါ စစ်ပါ\n၂။ မသုံးတဲ့ Program တွေ ဖြုတ်ပါ\n၃။ Video/File ကြီးတွေ External HDD/USB ရွှေ့ပါ\n၄။ C: နေရာလွတ် 15% အထက် ထားပါ — မဟုတ်ရင် စက် နှေးပါတယ်နော်\nနေရာချဲ့ချင်ရင် SSD Upgrade တပ်ဆင်ခ စတင်ဈေး 10,000 ကျပ်ပါ။',
      'Disk full 💽\n1. Empty Recycle Bin and check Downloads\n2. Uninstall unused programs\n3. Move large files to external storage\n4. Keep 15%+ free on C: or the PC slows down\nSSD upgrade fitting starts at 10,000 Ks.',
      apps, null);
  if (has(q, ['restart ဖြစ်', 'အလိုအလျောက် ပိတ်', 'ရုတ်တရက် ပိတ်', 'random restart', 'ပိတ်ပိတ်သွား', 'shutdown ဖြစ်']))
    return troubleReply(lang,
      'အလိုအလျောက် Restart/ပိတ်နေရင် ⚠️\n၁။ အရမ်းပူနေလား စစ်ပါ — ပူရင် သန့်ရှင်းရေး လိုနိုင်ပါတယ်\n၂။ မီးအား တည်ငြိမ်လား၊ Adapter ကောင်းလား စစ်ပါ\n၃။ RAM/SSD ချို့ယွင်းရင်လည်း ဖြစ်တတ်ပါတယ်\nဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော် — အတွင်းပိုင်း သန့်ရှင်းရေး စတင်ဈေး 25,000 ကျပ်ပါ။',
      'Random restarts/shutdowns ⚠️\n1. Check overheating — cleaning may be needed\n2. Check power stability and adapter\n3. Faulty RAM/SSD can also cause it\nWe can diagnose it — internal cleaning starts at 25,000 Ks.',
      apps, null);
  if (has(q, ['windows update မပြီး', 'update ရပ်နေ', 'update ကြာ', 'update fail', 'update မရ']))
    return troubleReply(lang,
      'Windows Update ရပ်နေရင် 🪟\n၁။ Internet တည်ငြိမ်လား စစ်ပြီး စောင့်ကြည့်ပါ (တစ်ခါတစ်ရံ ကြာတတ်ပါတယ်)\n၂။ C: နေရာလွတ် ရှိလား စစ်ပါ\n၃။ Restart လုပ်ပြီး ပြန် Update ကြည့်ပါ\nအတင်း ပိတ်ပစ်ရင် Windows ပျက်နိုင်လို့ သတိထားပါနော်။ မရရင် ဆိုင်ယူလာပါနော်။',
      'Windows Update stuck 🪟\n1. Check internet and wait — it can take a while\n2. Check free space on C:\n3. Restart and update again\nForcing power off can break Windows, so be careful. Bring it in if it persists.',
      apps, null);
  if (has(q, ['software မပွင့်', 'app မပွင့်', 'program မပွင့်', 'ဖွင့်မရ software', 'not opening', 'crash ဖြစ်']))
    return troubleReply(lang,
      'Software မပွင့်ရင် 🧩\n၁။ Restart လုပ်ကြည့်ပါ\n၂။ Software ကို Update လုပ်ပါ (သို့) ပြန်တပ်ကြည့်ပါ\n၃။ Windows Update လုပ်ထားလား စစ်ပါ\n၄။ Crack Software ဆိုရင် Virus ကြောင့် ဖြစ်တတ်လို့ အခမဲ့ တရားဝင် အစားထိုး သုံးပါနော်\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'Software not opening 🧩\n1. Restart\n2. Update or reinstall the software\n3. Check Windows Update\n4. Cracked software often breaks from viruses — use a free legitimate alternative\nBring it in if it persists.',
      apps, null);
  if (has(q, ['စာလုံးအတုံးအခဲ', 'အတုံးအခဲ', 'font မမှန်', 'မြန်မာစာ မပေါ်', 'tofu', 'အတုံးအခဲပေါ်', 'zawgyi', 'ဇော်ဂျီ']))
    return troubleReply(lang,
      'မြန်မာစာ အတုံးအခဲ (□□□) ပေါ်ရင် Font ပြဿနာပါနော် 🔤\n၁။ Pyidaungsu Unicode Font တပ်ပါ (အောက်မှာ ရှာပေးထားပါတယ်)\n၂။ Zawgyi နဲ့ ရေးထားတဲ့ စာက Unicode မှာ မမှန်နိုင်လို့ ပြောင်းဖတ်ရပါတယ်\n၃။ Keyboard ကို Unicode လက်ကွက် ထားပါ\nဆိုင်မှာ Font/Keyboard Setup လုပ်ပေးပါတယ် — Software Setup စတင်ဈေး 15,000 ကျပ်ပါနော်။',
      'Myanmar text showing boxes (□□□) is a font problem 🔤\n1. Install Pyidaungsu Unicode font (below)\n2. Zawgyi text needs conversion for Unicode\n3. Use a Unicode keyboard layout\nWe offer font/keyboard setup from 15,000 Ks.',
      apps, 'pyidaungsu myanmar font unicode keyboard');
  if (has(q, ['bluetooth မရ', 'bluetooth မချိတ်', 'webcam မရ', 'camera မရ computer', 'hdmi မလာ', 'monitor မလာ']))
    return troubleReply(lang,
      'Bluetooth/Camera/HDMI မရရင် 🔌\n၁။ ကြိုး/ချိတ်ဆက်မှု သေချာလား စစ်ပါ၊ တခြား Port စမ်းပါ\n၂။ Driver Update လုပ်ကြည့်ပါ\n၃။ Windows Settings > Privacy မှာ Camera ခွင့်ပြုထားလား စစ်ပါ\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'Bluetooth/camera/HDMI problems 🔌\n1. Check cables/connections and try another port\n2. Update drivers\n3. Check camera permission in Windows Privacy settings\nBring it in if it persists.',
      apps, null);
  if (has(q, ['ပွင့်တာကြာ', 'boot ကြာ', 'startup ကြာ', 'ဖွင့်ရင် ကြာ', 'slow boot', 'slow startup']))
    return troubleReply(lang,
      'Computer ပွင့်တာ ကြာရင် 🐢\n၁။ Startup Program တွေ လျှော့ပါ (Task Manager > Startup)\n၂။ C: နေရာလွတ် စစ်ပါ\n၃။ HDD သုံးနေရင် SSD လဲတာ အထိရောက်ဆုံးပါ — ပွင့်ချိန် စက္ကန့်ပိုင်း ဖြစ်သွားပါမယ် (တပ်ဆင်ခ စတင်ဈေး 10,000 ကျပ်)\nဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'Slow boot 🐢\n1. Reduce startup programs (Task Manager > Startup)\n2. Check free space on C:\n3. An SSD upgrade is the biggest fix — boot in seconds (fitting from 10,000 Ks)\nWe can check it for you.',
      apps, null);
  if (has(q, ['အချိန်မမှန်', 'date မမှန်', 'နာရီမမှန်', 'time wrong', 'cmos']))
    return troubleReply(lang,
      'အချိန်/Date မမှန်ရင် 🕘\n၁။ Settings မှာ Automatic Time ဖွင့်ပါ\n၂။ Internet ချိတ်ပြီး Sync လုပ်ကြည့်ပါ\n၃။ ပိတ်တိုင်း အချိန်ပျက်နေရင် CMOS Battery ကုန်နေနိုင်ပါတယ်\nဆိုင်မှာ စစ်ဆေးလဲပေးပါတယ်နော်။',
      'Wrong date/time 🕘\n1. Enable automatic time in Settings\n2. Connect to internet and sync\n3. If it resets every shutdown, the CMOS battery may be flat\nWe can check and replace it.',
      apps, null);
  if (has(q, ['hard disk မပေါ်','hdd မပေါ်','ssd မပေါ်','drive မပေါ်','disk မပေါ်','hard disk မသိ','ssd မသိ']))
    return troubleReply(lang,
      'Hard Disk/SSD မပေါ်ရင် 💽\n၁။ ကြိုး (SATA/Power) သေချာတပ်ထားလား စစ်ပါ\n၂။ Disk Management မှာ ပေါ်လား ကြည့်ပါ — ပေါ်ပြီး Letter မရှိရင် Letter ပေးပါ\n၃။ Format ချခိုင်းရင် Data အရေးကြီးရင် လုံးဝ မချပါနဲ့နော်\n၄။ BIOS မှာပါ မပေါ်ရင် Disk/ကြိုး ပျက်နိုင်ပါတယ်\nData အရေးကြီးရင် ဆက်မသုံးဘဲ ဆိုင်ယူလာပါနော်။',
      'Hard disk/SSD not showing 💽\n1. Check SATA/power cables\n2. Look in Disk Management — assign a letter if missing\n3. Never format if the data matters\n4. If BIOS also cannot see it, the disk/cable may be faulty\nBring it in without using it further if data matters.',
      apps, null);
  if (has(q, ['စက်ပိတ်သွား','ပိတ်သွားတယ်','ရုတ်တရက် ပိတ်သွား','သုံးနေရင်း ပိတ်','ပိတ်ပိတ်သွား']))
    return troubleReply(lang,
      'သုံးနေရင်း စက်ပိတ်သွားရင် ⚠️\n၁။ အရမ်းပူနေလား စစ်ပါ — ပူရင် သန့်ရှင်းရေး/Thermal Paste လိုနိုင်ပါတယ်\n၂။ Adapter/Charger ကောင်းလား၊ မီးအား တည်ငြိမ်လား စစ်ပါ\n၃။ Battery ပွနေရင် ဆက်မသုံးပါနဲ့နော်\nဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော် — အတွင်းပိုင်း သန့်ရှင်းရေး စတင်ဈေး 25,000 ကျပ်ပါ။',
      'PC shutting down while in use ⚠️\n1. Check overheating — cleaning/thermal paste may be needed\n2. Check adapter/charger and power stability\n3. Stop using a swollen battery\nWe can diagnose it — internal cleaning from 25,000 Ks.',
      apps, null);
  if (has(q, ['camera မပေါ်','webcam မပေါ်','camera မလာ','webcam မလာ','ကင်မရာ မရ']))
    return troubleReply(lang,
      'Camera မပေါ်ရင် 📷\n၁။ Windows Settings > Privacy > Camera မှာ ခွင့်ပြုထားလား စစ်ပါ\n၂။ Zoom/Meeting App ထဲမှာ Camera မှန်လား ရွေးပါ\n၃။ Camera Driver Update လုပ်ကြည့်ပါ\n၄။ Laptop Camera ပိတ်ခလုတ်/အဖုံး ရှိနေလား စစ်ပါ\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော်။',
      'Camera not showing 📷\n1. Allow camera in Windows Settings > Privacy > Camera\n2. Select the right camera in Zoom/meeting app\n3. Update the camera driver\n4. Check any laptop camera shutter/switch\nBring it in if it persists.',
      apps, null);
  /* train300k: wider hardware faults customers actually report */
  if (has(q, ['hdmi မပေါ်', 'hdmi မလာ', 'monitor မလာ',
      'webcam မပေါ်', 'dvd မဖတ်', 'sd card မပေါ်',
      'external hard disk မပေါ်', 'boot မတက်', 'restart ခဏခဏ', 'screen တုန်',
      'အရောင် မမှန်', 'adapter ပူ', 'hinge ကျိုး', 'screen အစင်း', 'key တစ်ခု မနှိပ်',
      'usb port မရ', 'charging ကြိုး မဝင်']))
    return troubleReply(lang,
      'Hardware ပြဿနာ ဖြစ်နိုင်ပါတယ်နော် 🔧\n၁။ ကြိုး/ချိတ်ဆက်မှု သေချာတပ်ထားလား စစ်ပြီး ပြန်ဖြုတ်/တပ် ကြည့်ပါ\n၂။ Restart တစ်ခါ လုပ်ကြည့်ပါ\n၃။ Driver Update လုပ်ကြည့်ပါ (Device Manager မှာ အဝါရောင် သတိပေးချက် ရှိလား စစ်ပါ)\n၄။ တခြား ကြိုး/Port/ပစ္စည်းနဲ့ အစားထိုး စမ်းကြည့်ပါ\nမရရင် ဆိုင်မှာ စစ်ဆေးပေးပါတယ်နော် — အစိတ်အပိုင်း လဲတပ်ခ စတင်ဈေး 15,000 ကျပ်ပါ (ပစ္စည်းဖိုး မပါ)။',
      'This sounds like a hardware fault 🔧\n1. Check cables/connections and replug\n2. Restart once\n3. Update drivers (check Device Manager for yellow warnings)\n4. Test with another cable/port/device\nStill failing? Bring it in — part fitting starts at 15,000 Ks (parts extra).',
      apps, null);
  return null;
}


/* ---- v10 quality/UX pure helpers ---- */
function followUpChips(intent, lang) {
  var my = {
    'pos-price': ['POS စမ်းသုံးချင်တယ်', 'POS ဘယ်လိုဝယ်ရမလဲ', 'POS မှာ ဘာတွေပါလဲ'],
    'pos': ['POS ဈေးနှုန်း', 'POS စမ်းသုံးချင်တယ်', 'POS ဘယ်လိုဝယ်ရမလဲ'],
    'software': ['နောက်တစ်ခု ရှာပေး', 'Software Menu ဖွင့်ပေး', 'အခမဲ့ Software ပြပေး'],
    'download': ['Software Menu ဖွင့်ပေး', 'နောက်ဆုံး video ပြပေး', 'POS ဈေးနှုန်း'],
    'troubleshoot': ['ဆိုင်လိပ်စာ/ဖုန်း', 'Service ဈေးနှုန်း', 'Computer A+ Episode 1 ပြပေး'],
    'image': ['နောက်တစ်ပုံ', 'ပုံများ', 'Software ရှာရန်'],
    'video': ['နောက်ဆုံး video ပြပေး', 'Video Menu ဖွင့်ပေး', 'Computer ပြင်ရန်'],
    'products': ['Budget ၁၅ သိန်း Laptop ပြပေး', 'Second Computer မှာ Laptop ရှာပေး', 'ဆိုင်လိပ်စာ/ဖုန်း'],
    'remote': ['အတိုချုံး ပြောပါ', 'အသေးစိတ် ရှင်းပြပါ', 'ဥပမာ ပေးပါ'],
    'vision': ['အသေးစိတ် ရှင်းပြပါ', 'ဆိုင်လိပ်စာ/ဖုန်း', 'Service ဈေးနှုန်း']
  };
  var en = {
    'pos-price': ['I want to try POS', 'How to buy POS', 'What does POS include'],
    'software': ['Search another app', 'Open Software menu', 'Show free software'],
    'troubleshoot': ['Shop address/phone', 'Service prices', 'Show Computer A+ Episode 1'],
    'image': ['Another image', 'My images', 'Search software'],
    'remote': ['Answer briefly', 'Explain in detail', 'Give an example']
  };
  var key = String(intent || '');
  if (key.indexOf('pos') === 0) key = my[key] ? key : 'pos';
  else if (key.indexOf('software') !== -1 || key.indexOf('app') !== -1 || key.indexOf('category') !== -1) key = 'software';
  else if (key.indexOf('video') !== -1) key = 'video';
  else if (key.indexOf('product') !== -1) key = 'products';
  else if (key.indexOf('image') === 0) key = 'image';
  return (lang === 'en' ? (en[key] || en.remote) : (my[key] || my.remote)).slice();
}
function clarifyReply(raw) {
  var q = expandRoman(norm(raw));
  var lang = isMy(q) ? 'my' : 'en';
  var vague = ['ဟိုဟာ','အဲ့ဒါ','အဲဒါ','ဒီဟာ','ဟိုတစ်ခု','အဲ့တစ်ခု','အဲဒီဟာ','တစ်ခုခု','that one','this one','the other one','it please','do it','show it','လုပ်ပေး','ပြပေး','ဖွင့်ပေး','ယူပေး','ပို့ပေး','ပြောပေး','ရှာပေး','ဒေါင်းပေး','ဒေါင်းလုပ် ဆွဲပေး','ကြည့်ပေး','စမ်းပေး','ပြင်ပေး','တပ်ပေး'];
  var bare = q.replace(/(နော်|please|ပါ|လေး)$/,'').replace(/[?？!.။\s]/g,'');
  var isVague = vague.some(function(v){ return bare === v.replace(/\s/g,''); });
  if (!isVague) return null;
  return reply('clarify', pick(lang,
    'ဘယ်ဟာကို ပြောတာလဲနော် 🙏 အောက်ကတစ်ခုခု ရွေးပေးပါ၊ ဒါမှမဟုတ် နာမည်လေး ပြောပေးပါ — ဥပမာ "VLC ဖွင့်ပေး"၊ "POS ဈေးနှုန်း"၊ "Computer A+ Episode 5 ပြပေး"။',
    'Which one do you mean? 🙏 Pick below or tell me the name — e.g. "Open VLC", "POS prices", "Show Computer A+ Episode 5".'),
    { chips: ['Software Menu ဖွင့်ပေး','POS ဈေးနှုန်း','နောက်ဆုံး video ပြပေး','ဆိုင်လိပ်စာ/ဖုန်း'] });
}
function suggestionsForHour(hour) {
  var h = Number(hour);
  if (!isFinite(h)) h = 12;
  if (h < 11) return ['POS ဈေးနှုန်း မေးရန်','Software ရှာရန်','Computer ပြဿနာ ဖြေရှင်းရန်','ဆိုင်လိပ်စာ/ဖုန်း'];
  if (h < 17) return ['Software ရှာရန်','Rufus ကို ဒေါင်းပေး','Products မှာ SSD ရှာပေး','ပုံထုတ်ရန်'];
  return ['နောက်ဆုံး video ပြပေး','Computer A+ Episode 1 ပြပေး','POS ဈေးနှုန်း မေးရန်','ပုံထုတ်ရန်'];
}
function exportChatText(session) {
  var msgs = (session && session.messages) || [];
  var lines = ['NeoTech AI — ' + ((session && session.title) || 'Chat'), ''];
  msgs.forEach(function(m){
    lines.push((m.role === 'user' ? 'You: ' : 'NeoTech AI: ') + String(m.text || '').trim());
    lines.push('');
  });
  return lines.join('\n').trim() + '\n';
}
function pruneStore(store, maxSessions, maxMessages) {
  if (!store || !Array.isArray(store.sessions)) return { name:'', activeId:null, sessions:[] };
  var ms = maxSessions || 40, mm = maxMessages || 200;
  store.sessions = store.sessions.slice(0, ms);
  store.sessions.forEach(function(sess){
    if (sess && Array.isArray(sess.messages) && sess.messages.length > mm)
      sess.messages = sess.messages.slice(-mm);
  });
  return store;
}
function remoteErrorText(status, lang) {
  if (status === 429) return pick(lang,
    'အခု မေးတဲ့သူ များနေလို့ ခဏစောင့်ပေးပါနော် 🙏 တစ်မိနစ်လောက်နေမှ ပြန်မေးကြည့်ပါ။ NeoTech အချက်အလက်တွေကိုတော့ ဆက်မေးလို့ရပါတယ်။',
    'Many people are asking right now 🙏 Please wait about a minute and try again. NeoTech questions still work.');
  if (status === 0 || status === 'offline') return pick(lang,
    'Internet ချိတ်ဆက်မှု မရှိသေးဘူးနော် 📶 လိုင်းပြန်ရရင် အလိုလို ပြန်သုံးလို့ရပါမယ်။ NeoTech ဈေးနှုန်း/Software တွေကိုတော့ Offline မှာလည်း မေးလို့ရပါတယ်။',
    'No internet connection 📶 It will work again when you are back online. NeoTech prices/software still answer offline.');
  return pick(lang,
    'Server က အခု မဖြေနိုင်သေးဘူးနော် 🙏 ခဏနေမှ ပြန်စမ်းကြည့်ပါ။ အရေးကြီးရင် ဖုန်း ' + CONFIG.phone + ' ကို ဆက်သွယ်ပါနော်။',
    'The server cannot answer right now 🙏 Please try again shortly. For urgent help call ' + CONFIG.phone + '.');
}

/* Simple safe markdown for bot replies: escape HTML first, then **bold**,
   - / * bullets -> list, line breaks preserved. No raw HTML from model. */
function escHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function renderMarkdown(text) {
  var src = String(text == null ? '' : text);
  var codeBlocks = [];
  src = src.replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g, function (m, lang, code) {
    codeBlocks.push({ lang: lang || '', code: code.replace(/\n$/, '') });
    return '\u0001CODE' + (codeBlocks.length - 1) + '\u0001';
  });
  var lines = escHtml(src).split('\n'), out = [], inList = false, i = 0;
  function inline(t) {
    return t.replace(/`([^`]+)`/g, '<code class="ntai-code-inline">$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/(^|[^*])\*([^\s*][^*]*)\*/g, '$1<em>$2</em>')
            .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }
  function cells(line) {
    return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); });
  }
  function isTableSep(line) { return /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(line) && line.indexOf('-') !== -1; }
  while (i < lines.length) {
    var line = lines[i];
    var codeM = line.match(/^\u0001CODE(\d+)\u0001$/);
    if (codeM) {
      if (inList) { out.push('</ul>'); inList = false; }
      var cb = codeBlocks[Number(codeM[1])];
      out.push('<div class="ntai-codewrap"><div class="ntai-codehead"><span>' + escHtml(cb.lang || 'code') +
        '</span><button type="button" class="ntai-codecopy">📋 Copy</button></div>' +
        '<pre class="ntai-code"><code>' + escHtml(cb.code) + '</code></pre></div>');
      i++; continue;
    }
    if (line.indexOf('|') !== -1 && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      if (inList) { out.push('</ul>'); inList = false; }
      var head = cells(line); i += 2; var rows = [];
      while (i < lines.length && lines[i].indexOf('|') !== -1 && lines[i].trim()) { rows.push(cells(lines[i])); i++; }
      out.push('<div class="ntai-tablewrap"><table class="ntai-table"><thead><tr>' +
        head.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div>');
      continue;
    }
    var h = line.match(/^\s*(#{1,3})\s+(.*)$/);
    if (h) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push('<div class="ntai-mdh">' + inline(h[2]) + '</div>'); i++; continue;
    }
    var m = line.match(/^\s*[-*•]\s+(.*)$/);
    if (m) {
      if (!inList) { out.push('<ul class="ntai-ul">'); inList = true; }
      out.push('<li>' + inline(m[1]) + '</li>');
    } else {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(inline(line));
    }
    i++;
  }
  if (inList) out.push('</ul>');
  return out.join('<br>').replace(/<br>(<\/?ul[^>]*>)/g, '$1').replace(/(<\/ul>)<br>/g, '$1')
    .replace(/<br>(<li>)/g, '$1').replace(/(<\/li>)<br>/g, '$1')
    .replace(/<br>(<div class="ntai-(?:codewrap|tablewrap|mdh))/g, '$1')
    .replace(/(<\/div>)<br>/g, '$1');
}

function filterSessions(sessions, query) {
  var q = String(query || '').trim().toLowerCase();
  var list = Array.isArray(sessions) ? sessions : [];
  if (!q) return list.slice();
  return list.filter(function (x) {
    return String((x && x.title) || '').toLowerCase().indexOf(q) !== -1;
  });
}
function collectImages(sessions) {
  var out = [];
  (Array.isArray(sessions) ? sessions : []).forEach(function (sess) {
    ((sess && sess.messages) || []).forEach(function (m) {
      if (m && m.image && (m.image.src || m.image.subject))
        out.push({ src: m.image.src || '', subject: m.image.subject || '',
          sessionId: sess.id, sessionTitle: sess.title || '' });
    });
  });
  return out;
}
function isAiRoute(hash) {
  var h = String(hash == null ? '' : hash);
  return h === '#/ai' || h.indexOf('#/ai/') === 0 || h.indexOf('#/ai?') === 0;
}


/* ---- optional login + auto-train (pure, testable) ----
   Guest use is NEVER gated. Training collection is anonymized:
   personal data is stripped before anything is stored/sent, and
   POS private data is never collected. */
function stripPii(text) {
  var t = String(text == null ? '' : text);
  t = t.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]');
  t = t.replace(/https?:\/\/[^\s]*[?&](token|key|auth|password|secret)=[^\s&]*/gi, '[link]');
  t = t.replace(/\b(password|passwd|pwd|api[_ -]?key|secret|token|activation key|license key)\b\s*[:=]?\s*\S+/gi, '$1 [hidden]');
  t = t.replace(/(စကားဝှက်|password)\s*[:=]?\s*\S+/gi, 'စကားဝှက် [hidden]');
  t = t.replace(/\b\d{1,2}\/[A-Za-z]{3,}\(?(N|NAING|E|P|T|Y)\)?\d{6}\b/g, '[nrc]');
  t = t.replace(/(?:\+?95|0)9[\d\s-]{7,11}\d/g, '[phone]');
  t = t.replace(/\+?\d[\d\s-]{8,}\d/g, '[number]');
  t = t.replace(/(ကျွန်တော့်နာမည်|ကျွန်မနာမည်|နာမည်က|my name is|i am|i'm)\s+[^\s,။.!?]+/gi, '$1 [name]');
  t = t.replace(/\b[A-Za-z0-9_-]{24,}\b/g, '[code]');
  return t.replace(/\s+/g, ' ').trim();
}
var TRAIN_PRIVATE_WORDS = ['pos sales','အရောင်းစာရင်း','customer list','customer စာရင်း',
  'accounting','စာရင်းချုပ်','stock cost','အရင်းဈေး','employee','ဝန်ထမ်းစာရင်း','salary','လစာ'];
function trainingRecord(question, answerText, intent, ts) {
  var q = stripPii(question).slice(0, 1000);
  var a = stripPii(answerText).slice(0, 2000);
  if (q.length < 3 || !a) return null;
  var low = (q + ' ' + a).toLowerCase();
  for (var i = 0; i < TRAIN_PRIVATE_WORDS.length; i++)
    if (low.indexOf(TRAIN_PRIVATE_WORDS[i]) !== -1) return null;
  if (/\[hidden\]/.test(q)) return null; /* credential-bearing question: never store */
  return { question: q, answer: a, intent: String(intent || '').slice(0, 60),
    lang: isMy(q) ? 'my' : 'en', source: 'website-ai', processed: false,
    createdAt: new Date(ts || Date.now()).toISOString() };
}
function trainToggleState(stored) {
  if (stored === '0' || stored === 'off' || stored === false) return false;
  return true; /* default ON, anonymized only, visible notice + easy off */
}
function authUiState(user) {
  if (!user) return { loggedIn: false, label: 'Guest', photo: '' };
  return { loggedIn: true,
    label: String(user.displayName || user.email || 'Customer').slice(0, 60),
    photo: String(user.photoURL || '') };
}
/* Login route (2026-12-24 fix): NEVER signInWithPopup/Redirect — that sends
   users to neotech-computer.firebaseapp.com/__/auth/handler which showed
   "The requested action is invalid." Direct Google account chooser instead:
   site page -> window.NeoTechAuth (GIS in-page); Android app native bridge;
   WebView without bridge -> open website login in system browser (Google
   blocks OAuth inside WebViews); normal web (ai.html) -> GIS One Tap/button
   + signInWithCredential, no page change. */
function loginRoute(env) {
  env = env || {};
  if (env.hasSiteAuth) return 'site';
  if (env.hasNative) return 'native';
  if (env.isWebView) return 'browser';
  return 'gis';
}
function authErrorText(code) {
  code = String(code || '');
  if (code === 'auth/unauthorized-domain')
    return 'Login domain ခွင့်ပြုချက် မရသေးပါ — NeoTech ကို အသိပေးပါ။ Guest အနေနဲ့ ဆက်သုံးလို့ရပါတယ်။';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request' || code === 'auth/user-cancelled')
    return 'Login မဝင်ဖြစ်ပါ။ ဝင်ချင်ရင် Login ခလုတ်ကို ပြန်နှိပ်ပါနော်။';
  if (code === 'auth/network-request-failed')
    return 'Internet ချိတ်ဆက်မှု မရသေးပါ။ လိုင်းစစ်ပြီး ပြန်ကြိုးစားပါနော်။ Guest အနေနဲ့ ဆက်သုံးလို့ရပါတယ်။';
  if (code === 'auth/operation-not-allowed')
    return 'Google Login စနစ် မဖွင့်ရသေးပါ — NeoTech ကို အသိပေးပါ။ Guest အနေနဲ့ ဆက်သုံးလို့ရပါတယ်။';
  return 'Login မရသေးပါဘူး — ခဏနေ ပြန်ကြိုးစားပါနော်။ Guest အနေနဲ့ ဆက်သုံးလို့ရပါတယ်။';
}
function toFsFields(obj) {
  var fields = {};
  Object.keys(obj || {}).forEach(function (k) {
    var v = obj[k];
    if (typeof v === 'boolean') fields[k] = { booleanValue: v };
    else if (typeof v === 'number') fields[k] = { integerValue: String(Math.round(v)) };
    else fields[k] = { stringValue: String(v == null ? '' : v) };
  });
  return fields;
}

var NeoTechAI = { CONFIG: CONFIG, answer: answer, routeAnswer: routeAnswer, searchApps: searchApps, closestApps: closestApps, expandRoman: expandRoman, CHIPS: CHIPS,
  parseImageRequest: parseImageRequest, translateImagePrompt: translateImagePrompt,
  checkImageLimit: checkImageLimit,
  generateImage: generateImage, imageBlocked: imageBlocked, IMAGE_WORDS: IMAGE_WORDS,
  EMBEDDED_APPS: EMBEDDED_APPS, EMBEDDED_CATEGORIES: EMBEDDED_CATEGORIES,
  catalogApps: catalogApps, catalogCategories: catalogCategories, renderMarkdown: renderMarkdown, isAiRoute: isAiRoute,
  filterSessions: filterSessions, collectImages: collectImages, parseSiteCommand: parseSiteCommand, EMBEDDED_PRODUCTS: EMBEDDED_PRODUCTS,
  searchProducts: searchProducts, detectMemory: detectMemory, parseBudgetKs: parseBudgetKs,
  lastUserText: lastUserText, validateAttach: validateAttach,
  voiceLangFor: voiceLangFor, ttsText: ttsText, EMBEDDED_VIDEOS: EMBEDDED_VIDEOS,
  searchVideos: searchVideos, isDownloadCommand: isDownloadCommand, appDownloadUrl: appDownloadUrl,
  stripPii: stripPii, trainingRecord: trainingRecord, trainToggleState: trainToggleState,
  authUiState: authUiState, loginRoute: loginRoute, authErrorText: authErrorText,
  toFsFields: toFsFields, followUpChips: followUpChips,
  clarifyReply: clarifyReply, suggestionsForHour: suggestionsForHour,
  exportChatText: exportChatText, pruneStore: pruneStore, remoteErrorText: remoteErrorText,
  OFFLINE_MODEL: OFFLINE_MODEL, OFFLINE_MODELS: OFFLINE_MODELS,
  recommendOfflineModel: recommendOfflineModel, autoOfflinePlan: autoOfflinePlan,
  offlineSystemPrompt: offlineSystemPrompt,
  buildOfflinePrompt: buildOfflinePrompt, shouldUseOffline: shouldUseOffline,
  nowContext: nowContext };
if (typeof module !== 'undefined' && module.exports) module.exports = NeoTechAI;
if (typeof window !== 'undefined') window.NeoTechAI = NeoTechAI;

/* ---------------- browser UI: full-page Gemini-style chat (#/ai) ---------------- */
if (typeof document === 'undefined' || typeof window === 'undefined') return;

var FONT = '"Manrope","Noto Sans Myanmar","Pyidaungsu","Myanmar Text","Noto Sans Myanmar UI",system-ui,sans-serif';
var SUGGESTIONS = [
  { icon: '🛒', label: 'POS ဈေးနှုန်း မေးရန်', send: 'POS ဈေးနှုန်း' },
  { icon: '🖥️', label: 'Software ရှာရန်', send: 'Software ရှာရန်' },
  { icon: '🔧', label: 'Computer ပြဿနာ ဖြေရှင်းရန်', send: 'Computer ပြင်ရန်' },
  { icon: '🎨', label: 'ပုံထုတ်ရန်', send: 'ပုံထုတ်ရန်' },
  { icon: '📍', label: 'ဆိုင်လိပ်စာ/ဖုန်း', send: 'ဆိုင်လိပ်စာ/ဖုန်း' },
  { icon: '🎛️', label: 'Website မှာ ဘာတွေ ခိုင်းလို့ရလဲ', send: 'Website မှာ ဘာတွေ ခိုင်းလို့ရလဲ' }
];

var CSS = [
'.ntai-fab{position:fixed;right:18px;bottom:24px;z-index:980;display:flex;align-items:center;gap:9px;border:1px solid rgba(125,211,252,.55);cursor:pointer;color:#fff;font:800 16px/1.3 ' + FONT + ';padding:10px 16px 10px 10px;border-radius:999px;background:linear-gradient(145deg,#1d6fe0,#0b2f66 70%);box-shadow:0 16px 38px rgba(0,16,48,.55),inset 0 1px 0 rgba(255,255,255,.4)}',
'.ntai-fab:hover{filter:brightness(1.12)}',
'.ntai-fab.nt-hide{display:none}',
'.ntai-logo{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:50%;font-size:19px;font-weight:900;font-style:italic;color:#fff;background:radial-gradient(circle at 32% 28%,#7dd3fc,#1d6fe0 55%,#082a5c);box-shadow:inset 0 1px 2px rgba(255,255,255,.7),0 4px 12px rgba(0,20,60,.5)}',
'.ntai-logo-img{width:40px;height:40px;border-radius:10px;object-fit:contain;flex:none;filter:drop-shadow(0 3px 8px rgba(0,20,60,.55))}',
'.ntai-logo-img.sm{width:32px;height:32px;border-radius:7px;vertical-align:-5px;margin-right:6px}',
'.ntai-logo-img.lg{width:88px;height:88px;border-radius:22px;display:block;margin-bottom:14px}',
'.ntai-doll{border-radius:50%;object-fit:cover;flex:none;border:2px solid rgba(125,211,252,.75);box-shadow:0 6px 18px rgba(0,16,48,.55)}',
'.ntai-doll.top{width:56px;height:56px}',
'.ntai-doll.lg{width:128px;height:128px;display:block;margin:0 auto}',
'.ntai-headcenter{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0}',
'.ntai-headcenter .nm{font-size:13px;font-weight:700;color:#fff;background:rgba(2,8,26,.55);padding:1px 12px;border-radius:999px;line-height:1.5}',
'.ntai-welcome .nm{display:inline-block;margin:10px auto 14px;font-size:14px;font-weight:700;color:#fff;background:rgba(2,8,26,.55);padding:2px 14px;border-radius:999px}',
'.ntai-navlink{color:#7dd3fc!important}',
/* user 2026-12-24: hide floating TikTok/Facebook/Telegram promo circles + popup cards site-wide (in-page .pos-promo sections untouched) */
'.promo-dock,.promo-card{display:none!important;visibility:hidden!important;pointer-events:none!important}',
/* full page */
'.ntai-page{position:fixed;left:0;right:0;bottom:0;top:var(--ntai-top,0px);z-index:49;display:none;color:#fff;font:400 16.5px/1.7 ' + FONT + ';background:radial-gradient(900px 560px at 85% 108%,rgba(59,130,246,.55),transparent 62%),radial-gradient(760px 480px at 8% -12%,rgba(124,58,237,.42),transparent 60%),radial-gradient(620px 420px at 55% 45%,rgba(14,165,233,.20),transparent 65%),linear-gradient(165deg,#020617 0%,#071a3d 46%,#0b2a63 78%,#123a8f 100%);background-size:140% 140%;animation:ntai-glow 16s ease-in-out infinite alternate}',
'@keyframes ntai-glow{0%{background-position:0% 0%}100%{background-position:70% 90%}}',
'.ntai-page.open{display:flex}',
'.ntai-page{overflow:hidden}',
'.ntai-page::before,.ntai-page::after{content:"";position:absolute;inset:-22%;pointer-events:none;z-index:0;will-change:transform,opacity}',
'.ntai-page::before{background:radial-gradient(42% 34% at 22% 26%,rgba(56,189,248,.50),transparent 70%),radial-gradient(38% 32% at 82% 72%,rgba(124,58,237,.48),transparent 70%),radial-gradient(30% 26% at 64% 16%,rgba(59,130,246,.42),transparent 70%);filter:blur(34px);animation:ntai-drift 18s ease-in-out infinite alternate}',
'.ntai-page::after{background-image:radial-gradient(rgba(255,255,255,.75) 1px,transparent 1.6px),radial-gradient(rgba(125,211,252,.65) 1px,transparent 1.6px);background-size:130px 130px,190px 190px;background-position:0 0,60px 90px;opacity:.34;animation:ntai-stars 42s linear infinite}',
'@keyframes ntai-drift{0%{transform:translate3d(-3%,-2%,0) scale(1) rotate(0deg);opacity:.82}50%{opacity:1}100%{transform:translate3d(4%,3%,0) scale(1.14) rotate(4deg);opacity:.9}}',
'@keyframes ntai-stars{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-130px,-190px,0)}}',
'.ntai-main,.ntai-side{position:relative;z-index:1}',
'.ntai-msg.bot{text-shadow:0 1px 10px rgba(0,4,20,.55)}',
'@media (prefers-reduced-motion:reduce){.ntai-page,.ntai-page::before,.ntai-page::after{animation:none!important}}',

'.ntai-side{flex:none;width:300px;display:flex;flex-direction:column;gap:4px;padding:16px 14px;background:rgba(2,8,26,.66);backdrop-filter:blur(14px);border-right:1px solid rgba(147,197,253,.20);overflow:hidden}',
'.ntai-page.sidehide .ntai-side{display:none}',
'.ntai-side-brand{display:flex;align-items:center;gap:6px;padding:2px 2px 14px}',
'.ntai-side-brand b{flex:1;font-size:24px;font-weight:600;display:block;line-height:1.35;color:#fff}',
'.ntai-side-brand span{font-size:12.5px;color:#c3d4f5}',
'.ntai-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#34d399;margin-right:5px;box-shadow:0 0 8px #34d399}',
'.ntai-item{display:flex;align-items:center;gap:18px;width:100%;min-height:56px;padding:10px 8px;border:0;border-radius:14px;background:none;cursor:pointer;color:#f2f2f2;text-align:left;font:400 18px/1.5 ' + FONT + '}',
'.ntai-item:hover{background:rgba(59,130,246,.20)}',
'.ntai-item .ic{flex:none;width:28px;text-align:center;font-size:21px}',
'.ntai-search{width:100%;box-sizing:border-box;margin:0 0 8px;padding:12px 16px;border-radius:999px;border:1px solid #333;background:#1a1a1a;color:#fff;font:400 15.5px/1.5 ' + FONT + ';outline:none}',
'.ntai-settings{display:none;padding:8px;border-radius:14px;background:#141414;margin:4px 0}',
'.ntai-settings.open{display:block}',
'.ntai-settings button{display:block;width:100%;min-height:46px;padding:9px 12px;border:0;border-radius:10px;background:none;color:#f2f2f2;text-align:left;cursor:pointer;font:400 15.5px/1.5 ' + FONT + '}',
'.ntai-settings button:hover{background:#232323}',
'.ntai-chatbtn{display:flex;align-items:center;justify-content:center;gap:10px;min-height:60px;margin-top:12px;padding:13px 20px;border:0;border-radius:999px;cursor:pointer;color:#fff;font:600 18px/1.4 ' + FONT + ';background:#2f7bff}',
'.ntai-chatbtn:hover{filter:brightness(1.12)}',

'.ntai-side-label{font-size:16px;font-weight:500;color:#bfdbfe;padding:16px 8px 4px}',
'.ntai-sessions{flex:1;overflow:auto;display:flex;flex-direction:column;gap:5px;padding-right:2px}',
'.ntai-srow{display:flex;align-items:center;gap:4px;border-radius:14px;padding:2px 4px 2px 8px}',
'.ntai-srow:hover{background:rgba(59,130,246,.16)}',
'.ntai-srow.active{background:rgba(59,130,246,.30)}',
'.ntai-srow button:first-child{flex:1;min-width:0;text-align:left;background:none;border:0;color:#f2f2f2;font:400 16px/1.55 ' + FONT + ';cursor:pointer;padding:9px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'.ntai-srow small{display:block;color:#a9c2ec;font-weight:400;font-size:11.5px}',
'.ntai-del{flex:none;min-width:42px;min-height:42px;background:none;border:0;border-radius:50%;color:#fda4af;font-size:16px;cursor:pointer}',
'.ntai-del:hover{background:rgba(253,164,175,.14)}',
'.ntai-side-foot{font-size:12.5px;color:#a9c2ec;line-height:1.6;padding:10px 8px 0}',
'.ntai-main{flex:1;min-width:0;display:flex;flex-direction:column}',
'.ntai-topbar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:transparent}',
'.ntai-topbar b{flex:1;font-size:19px;font-weight:600;color:#fff;padding-left:6px}',
'.ntai-iconbtn{flex:none;width:46px;height:46px;min-width:46px;min-height:46px;border-radius:50%;border:0;background:none;color:#fff;font-size:20px;cursor:pointer;line-height:1}',
'.ntai-iconbtn:hover{background:rgba(59,130,246,.25)}',
'.ntai-scroll{flex:1;overflow:auto;scroll-behavior:smooth}',
'.ntai-col{max-width:820px;margin:0 auto;padding:14px 22px 18px;display:flex;flex-direction:column;gap:22px}',
'.ntai-welcome{padding:5vh 2px 6px;text-align:center}',
'.ntai-welcome h1{margin:0;font-size:clamp(28px,5vw,40px);font-weight:600;line-height:1.45;color:#fff}',
'.ntai-welcome p{margin:10px 0 0;color:#dbeafe;font-size:16px}',
'.ntai-suggest{display:flex;flex-direction:column;margin-top:30px;text-align:left}',
'.ntai-srow2{display:flex;align-items:center;gap:16px;width:100%;text-align:left;cursor:pointer;color:#f2f2f2;background:none;border:0;border-radius:14px;padding:11px 8px;min-height:52px;font:400 17.5px/1.5 ' + FONT + '}',
'.ntai-srow2:hover{background:rgba(59,130,246,.18)}',
'.ntai-srow2 .ic{flex:none;width:30px;text-align:center;font-size:22px}',


'.ntai-msg{word-break:break-word;letter-spacing:normal}',
'.ntai-msg.user{align-self:flex-end;max-width:82%;padding:12px 18px;border-radius:24px;background:linear-gradient(145deg,#2f7bff,#1d4ed8);color:#fff;box-shadow:0 10px 26px rgba(29,78,216,.42)}',
'.ntai-row{display:flex;gap:10px;align-items:flex-start}',
'.ntai-avatar{width:34px;height:34px;border-radius:50%;object-fit:cover;flex:none;border:1.5px solid rgba(125,211,252,.7)}',
'.ntai-msg.bot{min-width:0}',
'.ntai-msg strong{font-weight:800;color:#fff}',
'.ntai-ul{margin:5px 0 5px 20px;padding:0}',
'.ntai-ul li{margin:3px 0}',
'.ntai-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin-top:12px}',
'.ntai-card{display:block;text-decoration:none;color:#fff;background:rgba(10,30,68,.82);border:1px solid rgba(125,211,252,.45);border-radius:16px;padding:13px 15px}',
'.ntai-card:hover{border-color:#7dd3fc;background:rgba(16,44,96,.92)}',
'.ntai-card b{color:#8ab4f8}.ntai-card span{display:block;font-size:14px;line-height:1.65;color:#d6d6d6}.ntai-card em{font-style:normal;font-size:12px;color:#c3d4f5}',
'.ntai-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:11px}',
'.ntai-btns a,.ntai-btns button{text-decoration:none;color:#fff;font-weight:600;font-size:14.5px;padding:10px 16px;min-height:44px;display:inline-flex;align-items:center;border-radius:999px;background:#2f7bff;border:0;cursor:pointer;font-family:inherit}',
'.ntai-imgwrap{margin-top:12px}',
'.ntai-img{width:100%;max-width:460px;border-radius:18px;border:0;display:block;background:#161616;min-height:140px}',
'.ntai-imgnote{font-size:12.5px;color:#c3d4f5;margin-top:6px}',
'.ntai-typing{display:flex;gap:10px;align-items:center;color:#c3d4f5;font-size:14.5px}',
'.ntai-dots{display:inline-flex;gap:4px}.ntai-dots i{width:7px;height:7px;border-radius:50%;background:#8ab4f8;animation:ntai-blink 1.1s infinite}',
'.ntai-dots i:nth-child(2){animation-delay:.18s}.ntai-dots i:nth-child(3){animation-delay:.36s}',
'@keyframes ntai-blink{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}',
'.ntai-composer{flex:none;padding:8px 16px calc(16px + env(safe-area-inset-bottom,0px));background:transparent}',
'.ntai-composer-in{max-width:820px;margin:0 auto}',
'.ntai-chips{display:none;flex-wrap:wrap;gap:8px;padding:0 2px 10px}',
'.ntai-chips.open{display:flex}',
'.ntai-chips button{cursor:pointer;color:#fff;background:rgba(23,54,112,.88);border:1px solid rgba(125,211,252,.5);border-radius:999px;padding:10px 15px;min-height:44px;font:500 14px/1.5 ' + FONT + '}',
'.ntai-chips button:hover{background:rgba(37,84,168,.95)}',
'.ntai-form{display:flex;align-items:flex-end;gap:2px;width:100%;box-sizing:border-box;padding:6px;border-radius:28px;border:1px solid rgba(147,197,253,.55);background:rgba(15,35,75,.88);box-shadow:0 14px 40px rgba(2,10,40,.55),0 0 28px rgba(59,130,246,.28)}',
'.ntai-form:focus-within{background:rgba(19,44,92,.95);border-color:#7dd3fc;box-shadow:0 14px 40px rgba(2,10,40,.55),0 0 0 3px rgba(56,189,248,.30),0 0 36px rgba(59,130,246,.45)}',
'.ntai-input{flex:1 1 auto;width:auto;min-width:0;box-sizing:border-box;resize:none;border:0;background:transparent;color:#fff;padding:10px 4px;min-height:44px;max-height:140px;overflow-y:auto;font:400 17px/1.55 ' + FONT + ';outline:none;white-space:pre-wrap;overflow-wrap:break-word}',
'.ntai-plus,.ntai-mic{flex:none;width:44px;height:44px;min-width:44px;min-height:44px;border-radius:50%;border:0;background:none;color:#fff;font-size:24px;cursor:pointer;line-height:1;padding:0}',
'.ntai-plus:hover,.ntai-mic:hover{background:#333}',
'.ntai-mic{font-size:20px}',
'.ntai-mic.listening{background:#b3261e;animation:ntai-blink 1.1s infinite}',
'.ntai-input::placeholder{color:#a8a8a8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ntai-send{flex:none;width:44px;height:44px;min-width:44px;min-height:44px;border-radius:50%;border:0;cursor:pointer;color:#fff;font-size:17px;background:#2f7bff;padding:0}',
'.ntai-send:hover{filter:brightness(1.15)}',
'.ntai-hint{text-align:center;font-size:12px;color:#a9c2ec;margin-top:9px}',
'.ntai-backdrop{display:none}',
'.ntai-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}',
'.ntai-gallery figure{margin:0}',
'.ntai-gallery img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;background:#161616;display:block}',
'.ntai-gallery figcaption{font-size:12.5px;color:#c3d4f5;margin-top:5px}',
'.ntai-settings .ntai-lang,.ntai-settings .ntai-tts{text-align:left}',
'.ntai-attach-preview{display:none;align-items:center;gap:8px;color:#dbeafe;font-size:13.5px;padding:6px 10px}',
'.ntai-attach-preview.open{display:flex}',
'.ntai-attach-preview img{width:44px;height:44px;object-fit:cover;border-radius:10px}',
'.ntai-attach-preview button{background:none;border:0;color:#fff;cursor:pointer;font-size:16px}',
'.ntai-msgactions{display:flex;gap:6px;margin-top:6px}',
'.ntai-msgactions button{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#dbeafe;border-radius:999px;padding:5px 12px;font-size:12.5px;cursor:pointer;min-height:32px}',
'.ntai-msgactions button:hover{background:rgba(255,255,255,.18)}',
'.ntai-account{margin:4px 2px;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(147,197,253,.18);font-size:13px;line-height:1.35;color:#dbeafe}',
'.ntai-account .row{display:flex;align-items:center;gap:7px;min-width:0}',
'.ntai-account .who{display:flex;align-items:center;gap:7px;font-weight:600;color:#fff;min-width:0;flex:1}',
'.ntai-account .who img,.ntai-account .ava{width:24px;height:24px;border-radius:50%;object-fit:cover;flex:0 0 auto}',
'.ntai-account .ava{display:flex;align-items:center;justify-content:center;background:#1e7a4f;color:#fff;font-size:12px;font-weight:700}',
'.ntai-account .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
'.ntai-account .sync{font-size:10.5px;color:#8fb3e8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ntai-account button{flex:0 0 auto;width:auto;margin:0;min-height:28px;border:0;border-radius:999px;cursor:pointer;padding:3px 10px;font:600 12px/1.3 ' + FONT + ';background:#fff;color:#123}',
'.ntai-account button.ghost{background:rgba(255,255,255,.12);color:#fff}',
'.ntai-account .note{font-size:11px;color:#a9c2ec;margin-top:4px}',
'.ntai-train{display:flex;gap:9px;align-items:flex-start;padding:10px 12px;color:#f2f2f2;font-size:14.5px;line-height:1.55;cursor:pointer}',
'.ntai-train input{width:20px;height:20px;margin-top:3px;flex:none}',
'.ntai-privacy{padding:0 12px 10px;font-size:12.5px;line-height:1.6;color:#a9c2ec}',
'.ntai-modelbanner{display:none;margin:10px 14px 0;padding:12px 14px;border-radius:16px;background:rgba(10,35,80,.88);border:1px solid rgba(125,211,252,.55);color:#eaf3ff;font-size:14.5px;line-height:1.6}',
'.ntai-modelbanner.show{display:block}',
'.ntai-modelbanner .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:9px}',
'.ntai-modelbanner button{min-height:44px;border:0;border-radius:999px;padding:8px 16px;cursor:pointer;font:700 14px/1.35 '+FONT+';background:#2f7bff;color:#fff}',
'.ntai-modelbanner button.ghost{background:rgba(255,255,255,.14);color:#dbeafe}',
'.ntai-modelbar{height:9px;border-radius:99px;background:#1e293b;margin-top:9px;overflow:hidden}',
'.ntai-modelbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#38bdf8,#2563eb);transition:width .4s}',
'.ntai-offlinebar{height:8px;border-radius:99px;background:#1e293b;margin:2px 12px 10px;overflow:hidden}',
'.ntai-offlinebar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#38bdf8,#2563eb);transition:width .4s}',
'@media (max-width:860px){',
'.ntai-side{position:fixed;top:var(--ntai-top,0px);bottom:0;left:0;z-index:60;width:min(340px,92vw);transform:translateX(-105%);transition:transform .22s ease;background:rgba(2,8,26,.94)}',
'.ntai-page.sidehide .ntai-side{display:flex}',
'.ntai-page.drawer .ntai-side{transform:translateX(0)}',
'.ntai-backdrop{display:none;position:fixed;inset:0;top:var(--ntai-top,0px);z-index:55;background:rgba(0,0,0,.65)}',
'.ntai-page.drawer .ntai-backdrop{display:block}',
'.ntai-topbar{display:flex}',
'.ntai-col{padding:10px 18px 12px;gap:18px}',
'.ntai-welcome{padding-top:6vh}',
'.ntai-msg.user{max-width:88%}',
'.ntai-composer{padding:6px 10px calc(10px + env(safe-area-inset-bottom,0px))}',
'.ntai-fab{right:12px;bottom:calc(84px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));padding:9px 14px 9px 9px}',
'}',,

'.ntai-page{font-size:var(--ntai-font,16.5px)}',
'.ntai-tablewrap{overflow-x:auto;margin:10px 0;border:1px solid rgba(125,211,252,.35);border-radius:12px}',
'.ntai-table{border-collapse:collapse;width:100%;font-size:.94em}',
'.ntai-table th,.ntai-table td{padding:8px 10px;border-bottom:1px solid rgba(125,211,252,.22);text-align:left;vertical-align:top}',
'.ntai-table th{background:rgba(29,111,224,.35)}',
'.ntai-codewrap{margin:10px 0;border:1px solid rgba(125,211,252,.35);border-radius:12px;overflow:hidden;background:rgba(2,6,23,.72)}',
'.ntai-codehead{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:rgba(29,111,224,.28);font-size:13px}',
'.ntai-codecopy{min-height:36px;border:0;border-radius:8px;padding:4px 10px;cursor:pointer;background:rgba(255,255,255,.14);color:#fff;font:inherit}',
'.ntai-code{margin:0;padding:12px;overflow-x:auto;font:13.5px/1.55 ui-monospace,Menlo,Consolas,monospace;white-space:pre}',
'.ntai-code-inline{background:rgba(125,211,252,.18);padding:1px 6px;border-radius:6px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.92em}',
'.ntai-mdh{font-weight:800;font-size:1.08em;margin:12px 0 4px}',
'.ntai-offline{display:none;padding:8px 14px;text-align:center;background:#7c2d12;color:#fff;font-weight:700}',
'.ntai-offline.show{display:block}',
'.ntai-scrolldown{position:absolute;right:18px;bottom:118px;z-index:5;width:46px;height:46px;border-radius:50%;border:1px solid rgba(125,211,252,.6);background:rgba(7,26,61,.92);color:#fff;font-size:20px;cursor:pointer;display:none}',
'.ntai-scrolldown.show{display:block}',
'.ntai-stopbtn{min-height:42px;border:0;border-radius:999px;padding:6px 14px;cursor:pointer;background:#dc2626;color:#fff;font:700 14px/1.3 '+FONT+'}',
'.ntai-useractions{display:flex;gap:6px;justify-content:flex-end;margin-top:4px}',
'.ntai-useractions button{min-height:36px;border:0;border-radius:999px;padding:4px 10px;cursor:pointer;background:rgba(255,255,255,.14);color:#dbeafe;font:600 13px/1.3 '+FONT+'}',
'.ntai-page.open{animation:ntai-pageglow 900ms ease-out both}',
'@keyframes ntai-pageglow{0%{opacity:.35;box-shadow:inset 0 0 0 rgba(56,189,248,0)}45%{opacity:1;box-shadow:inset 0 0 140px rgba(56,189,248,.45)}100%{opacity:1;box-shadow:inset 0 0 60px rgba(56,189,248,.12)}}',
'.ntai-page.open .ntai-headcenter{animation:ntai-enter 700ms cubic-bezier(.2,.9,.3,1.2) both}',
'.ntai-page.open .ntai-welcome .ntai-doll.lg{animation:ntai-enter 800ms cubic-bezier(.2,.9,.3,1.2) both}',
'.ntai-page.open .ntai-welcome .nm{animation:ntai-rise 600ms ease-out 160ms both}',
'.ntai-page.open .ntai-welcome h1{animation:ntai-rise 650ms ease-out 220ms both}',
'.ntai-page.open .ntai-welcome p{animation:ntai-rise 650ms ease-out 300ms both}',
'.ntai-page.open .ntai-srow2{animation:ntai-rise 600ms ease-out both}',
'.ntai-page.open .ntai-srow2:nth-child(1){animation-delay:340ms}',
'.ntai-page.open .ntai-srow2:nth-child(2){animation-delay:420ms}',
'.ntai-page.open .ntai-srow2:nth-child(3){animation-delay:500ms}',
'.ntai-page.open .ntai-srow2:nth-child(4){animation-delay:580ms}',
'.ntai-page.open .ntai-srow2:nth-child(5){animation-delay:660ms}',
'.ntai-page.open .ntai-srow2:nth-child(n+6){animation-delay:720ms}',
'@keyframes ntai-enter{0%{opacity:0;transform:scale(.72) translateY(14px)}60%{opacity:1;transform:scale(1.05) translateY(0)}100%{opacity:1;transform:scale(1) translateY(0)}}',
'@keyframes ntai-rise{0%{opacity:0;transform:translateY(18px)}100%{opacity:1;transform:translateY(0)}}',
/* working doll: bounce/tilt + glow ring while thinking/searching/downloading/image */
'.ntai-typing .ntai-avatar.working,.ntai-page.working .ntai-doll.top{animation:ntai-work 1.15s ease-in-out infinite;will-change:transform,box-shadow}',
'@keyframes ntai-work{0%,100%{transform:translateY(0) rotate(-4deg) scale(1);box-shadow:0 0 0 0 rgba(56,189,248,.65),0 0 18px rgba(56,189,248,.55)}30%{transform:translateY(-6px) rotate(4deg) scale(1.06);box-shadow:0 0 0 7px rgba(56,189,248,.18),0 0 30px rgba(124,58,237,.75)}55%{transform:translateY(1px) rotate(-2deg) scale(1.02)}75%{transform:translateY(-4px) rotate(3deg) scale(1.05);box-shadow:0 0 0 12px rgba(56,189,248,0),0 0 24px rgba(56,189,248,.6)}}',
'.ntai-workstatus{display:inline-flex;align-items:center;gap:8px;min-width:0}',
'.ntai-workbar{flex:1 1 90px;max-width:180px;height:5px;border-radius:999px;background:rgba(125,211,252,.22);overflow:hidden}',
'.ntai-workbar i{display:block;height:100%;width:42%;border-radius:999px;background:linear-gradient(90deg,#38bdf8,#a78bfa,#38bdf8);animation:ntai-workslide 1.15s ease-in-out infinite}',
'@keyframes ntai-workslide{0%{transform:translateX(-110%)}100%{transform:translateX(260%)}}',
/* entry upgrade: doll flies/scales in, ring burst + glow particles, name letters fade */
'.ntai-page.open .ntai-welcome .ntai-doll.lg{animation:ntai-flyin 950ms cubic-bezier(.16,1.1,.3,1) both}',
'.ntai-page.open .ntai-doll.top{animation:ntai-flyin 850ms cubic-bezier(.16,1.1,.3,1) both}',
'@keyframes ntai-flyin{0%{opacity:0;transform:translateY(46px) scale(.45) rotate(-10deg);filter:drop-shadow(0 0 0 rgba(56,189,248,0))}55%{opacity:1;transform:translateY(-8px) scale(1.1) rotate(4deg);filter:drop-shadow(0 0 26px rgba(56,189,248,.95))}78%{transform:translateY(2px) scale(.98) rotate(-1deg)}100%{opacity:1;transform:translateY(0) scale(1) rotate(0);filter:drop-shadow(0 0 10px rgba(56,189,248,.45))}}',
'.ntai-headcenter{position:relative}',
'.ntai-page.open .ntai-headcenter::after,.ntai-page.open .ntai-welcome::after{content:"";position:absolute;left:50%;top:26px;width:54px;height:54px;margin-left:-27px;border-radius:50%;border:2px solid rgba(125,211,252,.9);pointer-events:none;animation:ntai-ringburst 950ms ease-out 120ms both}',
'.ntai-page.open .ntai-welcome{position:relative}',
'.ntai-page.open .ntai-welcome::after{top:56px;width:112px;height:112px;margin-left:-56px}',
'.ntai-page.open .ntai-welcome::before{content:"";position:absolute;left:50%;top:8px;width:190px;height:150px;margin-left:-95px;pointer-events:none;background-image:radial-gradient(circle,#fff 2px,transparent 2.6px),radial-gradient(circle,#7dd3fc 2.4px,transparent 3px),radial-gradient(circle,#fbbf24 2px,transparent 2.6px),radial-gradient(circle,#c4b5fd 2.2px,transparent 2.8px);background-size:64px 58px,82px 70px,96px 84px,74px 66px;background-position:6px 10px,34px 44px,58px 8px,12px 78px;animation:ntai-particles 1.1s ease-out both}',
'@keyframes ntai-ringburst{0%{opacity:.95;transform:scale(.55);box-shadow:0 0 24px rgba(56,189,248,.8)}100%{opacity:0;transform:scale(2.15);box-shadow:0 0 0 rgba(56,189,248,0)}}',
'@keyframes ntai-particles{0%{opacity:0;transform:scale(.55) translateY(16px)}35%{opacity:1}100%{opacity:0;transform:scale(1.28) translateY(-18px)}}',
'.ntai-page.open .nm .nl{display:inline-block;animation:ntai-letter 520ms ease-out both;animation-delay:calc(240ms + var(--i)*55ms)}',
'@keyframes ntai-letter{0%{opacity:0;transform:translateY(9px) scale(.7)}100%{opacity:1;transform:translateY(0) scale(1)}}',
'@media (prefers-reduced-motion:reduce){.ntai-page,.ntai-page::before,.ntai-page::after,.ntai-page.open,.ntai-page.open .ntai-headcenter,.ntai-page.open .ntai-headcenter::after,.ntai-page.open .ntai-welcome::before,.ntai-page.open .ntai-welcome::after,.ntai-page.open .ntai-welcome .ntai-doll.lg,.ntai-page.open .ntai-doll.top,.ntai-page.open .ntai-welcome .nm,.ntai-page.open .nm .nl,.ntai-page.open .ntai-welcome h1,.ntai-page.open .ntai-welcome p,.ntai-page.open .ntai-srow2,.ntai-typing .ntai-avatar.working,.ntai-page.working .ntai-doll.top,.ntai-workbar i,.ntai-dots i{animation:none!important}}',
/* mobile balance 2026-12-25: text was too large on phone (user screenshot) */
'@media (max-width:640px){.ntai-page{font-size:min(var(--ntai-font,15.5px),16px);line-height:1.6}.ntai-doll.top{width:44px;height:44px}.ntai-doll.lg{width:88px;height:88px}.ntai-headcenter .nm{font-size:12px;padding:0 10px}.ntai-topbar{padding:6px 10px}.ntai-iconbtn{width:42px;height:42px;min-width:42px;min-height:42px;font-size:18px}.ntai-col{padding:8px 16px 10px;gap:14px}.ntai-welcome{padding:2.5vh 0 2px}.ntai-welcome .nm{font-size:12.5px;margin:6px 0 10px}.ntai-welcome h1{font-size:24px;line-height:1.4}.ntai-welcome p{font-size:14.5px;margin-top:6px}.ntai-suggest{margin-top:14px}.ntai-srow2{gap:14px;padding:9px 6px;min-height:48px;font-size:17px;line-height:1.45}.ntai-srow2 .ic{width:26px;font-size:20px}.ntai-avatar{width:30px;height:30px}.ntai-msg.user{padding:9px 14px;border-radius:20px}.ntai-composer{padding:5px 10px calc(8px + env(safe-area-inset-bottom,0px))}.ntai-form{border-radius:24px;padding:4px}.ntai-input{font-size:16px;line-height:1.45;padding:8px 2px;min-height:42px}.ntai-plus,.ntai-mic,.ntai-send{width:42px;height:42px;min-width:42px;min-height:42px}.ntai-plus{font-size:22px}.ntai-mic{font-size:18px}.ntai-hint{font-size:11px;margin-top:6px}.ntai-page.open .ntai-welcome::after{top:44px;width:88px;height:88px;margin-left:-44px}}'
,
'.ntai-side{width:322px;padding:18px 16px calc(14px + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,rgba(4,18,46,.92),rgba(2,10,30,.94));gap:2px}',
'.ntai-side-brand{padding:4px 2px 18px;gap:10px}.ntai-side-brand b{font-size:27px;font-weight:650;letter-spacing:.1px}',
'.ntai-side-brand .ntai-iconbtn{background:rgba(255,255,255,.10);width:48px;height:48px;min-width:48px;min-height:48px}',
'.ntai-item{min-height:58px;font-size:18.5px;gap:20px;padding:10px 10px;border-radius:16px}.ntai-item .ic{width:30px;font-size:23px}',
'.ntai-side-scroll{flex:1;overflow-y:auto;min-height:0;margin-top:8px;padding-right:2px;scrollbar-width:thin}',
'.ntai-side-label{font-size:16.5px;color:#a9c2ec;font-weight:550;padding:18px 10px 6px}',
'.ntai-sessions{flex:none;overflow:visible}',
'.ntai-srow{padding:2px 2px 2px 10px;border-radius:16px}.ntai-srow button:first-child{font-size:17px;padding:11px 0}',
'.ntai-pin{flex:none;min-width:40px;min-height:42px;background:none;border:0;border-radius:50%;font-size:15px;cursor:pointer;opacity:.55}.ntai-pin:hover{opacity:1;background:rgba(125,211,252,.16)}.ntai-pin.on{opacity:1}',
'.ntai-side-bottom{display:flex;align-items:center;gap:14px;padding-top:12px}',
'.ntai-chatbtn{flex:1;margin-top:0;min-height:62px;font-size:19px;box-shadow:0 10px 26px rgba(47,123,255,.45)}',
'.ntai-avatarbtn{flex:none;width:60px;height:60px;border-radius:50%;border:2px solid rgba(125,211,252,.55);background:rgba(255,255,255,.08);cursor:pointer;display:grid;place-items:center;padding:0;overflow:hidden;color:#fff;font:700 19px/1 '+FONT+'}',
'.ntai-avatarbtn img{width:100%;height:100%;object-fit:cover;border-radius:50%}',
'.ntai-avatarbtn .ava{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#0e9f8a;color:#fff;font-size:17px;font-weight:700}',
'.ntai-side-foot{padding:8px 10px 0}',
/* Settings full page (ChatGPT-style reference, NeoTech navy branding) */
'.ntai-setpage{position:absolute;inset:0;z-index:80;display:none;overflow-y:auto;background:radial-gradient(760px 480px at 88% -8%,rgba(124,58,237,.40),transparent 60%),radial-gradient(700px 520px at 4% 108%,rgba(59,130,246,.45),transparent 62%),linear-gradient(170deg,#020617,#071a3d 55%,#0b2a63);color:#fff}',
'.ntai-setpage.open{display:block;animation:ntai-rise 320ms ease-out both}',
'.ntai-set-in{max-width:780px;margin:0 auto;padding:18px 18px 110px}',
'.ntai-set-head{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:10px 2px 18px;background:linear-gradient(180deg,rgba(2,8,26,.92),rgba(2,8,26,.55) 75%,transparent);backdrop-filter:blur(10px)}',
'.ntai-set-head h2{flex:1;text-align:center;margin:0;font-size:27px;font-weight:650}',
'.ntai-set-head .ntai-iconbtn{background:rgba(255,255,255,.13);width:54px;height:54px;min-width:54px;min-height:54px;font-size:22px}',
'.ntai-set-card{background:rgba(255,255,255,.075);border:1px solid rgba(147,197,253,.16);border-radius:30px;margin:0 0 22px;overflow:hidden}',
'.ntai-set-row{display:flex;align-items:center;gap:18px;width:100%;box-sizing:border-box;min-height:72px;padding:16px 24px;border:0;background:none;color:#fff;text-align:left;cursor:pointer;font:400 19px/1.45 '+FONT+'}',
'.ntai-set-row:hover{background:rgba(59,130,246,.16)}',
'.ntai-set-row .ic{flex:none;width:34px;text-align:center;font-size:25px}',
'.ntai-set-row .tx{flex:1;min-width:0}.ntai-set-row .tx small{display:block;color:#a9c2ec;font-size:14.5px;margin-top:2px}',
'.ntai-set-row .val{color:#a9c2ec;font-size:17px;max-width:42%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ntai-set-row .chev{color:#c3d4f5;font-size:24px;flex:none}',
'.ntai-set-row+.ntai-set-row,.ntai-set-panel+.ntai-set-row{border-top:1px solid rgba(147,197,253,.14)}',
'.ntai-set-panel{display:none;padding:6px 24px 22px;border-top:1px solid rgba(147,197,253,.14);font-size:16px;line-height:1.65;color:#dbeafe}',
'.ntai-set-panel.open{display:block}',
'.ntai-set-panel button{display:block;width:100%;min-height:50px;padding:10px 14px;border:0;border-radius:14px;background:rgba(255,255,255,.07);color:#fff;text-align:left;cursor:pointer;font:400 16px/1.5 '+FONT+';margin:6px 0}',
'.ntai-set-panel button:hover{background:rgba(59,130,246,.25)}',
'.ntai-set-panel button.sel{background:rgba(47,123,255,.45);outline:1px solid #7dd3fc}',
'.ntai-set-panel input[type=text]{width:100%;box-sizing:border-box;padding:13px 16px;border-radius:14px;border:1px solid rgba(147,197,253,.4);background:rgba(2,8,26,.6);color:#fff;font:400 16.5px/1.5 '+FONT+';outline:none;margin:6px 0}',
'.ntai-set-search{position:sticky;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:12px;max-width:680px;margin:4px auto 0;padding:8px 22px;border-radius:999px;background:rgba(30,48,92,.92);border:1px solid rgba(147,197,253,.35);box-shadow:0 16px 40px rgba(0,8,32,.6);backdrop-filter:blur(12px)}',
'.ntai-set-search span{font-size:21px}.ntai-set-search input{flex:1;min-width:0;border:0;background:transparent;color:#fff;outline:none;font:400 18px/1.5 '+FONT+';padding:10px 0}',
'.ntai-set-search input::placeholder{color:#a9c2ec}',
'.ntai-set-ava{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#0e9f8a;color:#fff;font-size:15px;font-weight:700;flex:none;overflow:hidden}.ntai-set-ava img{width:100%;height:100%;object-fit:cover}',
'.ntai-viewrow{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;color:#fff;background:rgba(255,255,255,.06);border:1px solid rgba(147,197,253,.2);border-radius:18px;padding:14px 18px;margin:0 0 10px;font:400 17px/1.5 '+FONT+'}',
'.ntai-viewrow:hover{background:rgba(59,130,246,.22)}.ntai-viewrow small{display:block;color:#a9c2ec;font-size:13.5px}',
'@media (max-width:640px){.ntai-side{width:min(350px,94vw)}.ntai-item{min-height:56px;font-size:18px}.ntai-set-in{padding:12px 14px 104px}.ntai-set-head h2{font-size:24px}.ntai-set-head .ntai-iconbtn{width:50px;height:50px;min-width:50px;min-height:50px}.ntai-set-row{min-height:68px;padding:14px 20px;font-size:18px}.ntai-set-panel{padding:6px 20px 20px}.ntai-chatbtn{min-height:60px}.ntai-avatarbtn{width:58px;height:58px}}',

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
  pruneStore(store, 40, 200);
  try { window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(store)); }
  catch (e) {
    try { pruneStore(store, 12, 80); window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(store)); } catch (e2) {}
  }
  try { if (window.__ntaiOnSave) window.__ntaiOnSave(); } catch (e) {}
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
  var prevBodyOverflow = '';

  var fab = document.createElement('button');
  fab.className = 'ntai-fab'; fab.type = 'button';
  fab.setAttribute('aria-label', 'NeoTech AI Agent ဖွင့်ရန်');
  fab.innerHTML = '<img class="ntai-logo-img" data-ai-logo="a" style="width:40px!important;height:40px!important;display:inline-block!important;object-fit:contain!important;border-radius:10px" src="'+NEOTECH_AI_LOGO+'" alt="" aria-hidden="true" onerror="this.style.display=\'none\'"><span>NeoTech AI</span>';

  var page = document.createElement('section');
  page.className = 'ntai-page'; page.setAttribute('aria-label', 'NeoTech AI Agent chat page');
  page.innerHTML =
    '<div class="ntai-backdrop" data-act="drawer-close"></div>' +
    '<aside class="ntai-side" aria-label="NeoTech AI menu">' +
      '<div class="ntai-side-brand"><img class="ntai-logo-img sm" data-ai-logo="a" style="width:34px!important;height:34px!important;display:inline-block!important;object-fit:contain!important;border-radius:9px" src="'+NEOTECH_AI_LOGO+'" alt="" aria-hidden="true" onerror="this.style.display=\'none\'"><b>NeoTech AI</b>' +
      '<button type="button" class="ntai-iconbtn" data-act="search" aria-label="Search chats">🔍</button>' +
      '<button type="button" class="ntai-iconbtn" data-act="drawer-close" aria-label="Close menu">✕</button></div>' +
      '<input class="ntai-search" type="search" placeholder="Chat ရှာရန်…" aria-label="Search chats" hidden>' +
      '<button type="button" class="ntai-item" data-act="images"><span class="ic">🖼️</span>ပုံများ</button>' +
      '<button type="button" class="ntai-item" data-act="library"><span class="ic">📚</span>Library <small style="color:#a9c2ec;font-size:14px">သိမ်းထားသော</small></button>' +
      '<button type="button" class="ntai-item" data-act="customize"><span class="ic">🎛️</span>Customize</button>' +
      '<button type="button" class="ntai-item" data-act="projects"><span class="ic">📁</span>Projects</button>' +
      '<button type="button" class="ntai-item" data-act="explore"><span class="ic">🧭</span>Explore</button>' +
      '<div class="ntai-side-scroll">' +
        '<div class="ntai-side-label" data-label="pinned" hidden>Pinned</div>' +
        '<div class="ntai-pinned"></div>' +
        '<div class="ntai-side-label">Chats</div>' +
        '<div class="ntai-sessions"></div>' +
      '</div>' +
      '<div class="ntai-side-foot">NeoTech Computer · ပျဉ်းမနား · 📞 09692887691</div>' +
      '<div class="ntai-side-bottom">' +
        '<button type="button" class="ntai-chatbtn" data-act="new">✎&nbsp; Chat</button>' +
        '<button type="button" class="ntai-avatarbtn" data-act="settings-avatar" aria-label="Settings ဖွင့်ရန်" title="Settings"><span class="ava" data-avatar-face>👤</span></button>' +
      '</div>' +
    '</aside>' +
    '<section class="ntai-setpage" aria-label="NeoTech AI Settings"><div class="ntai-set-in">' +
      '<div class="ntai-set-head">' +
        '<button type="button" class="ntai-iconbtn" data-act="settings-back" aria-label="Back">←</button>' +
        '<h2>Settings</h2>' +
        '<button type="button" class="ntai-iconbtn" data-act="settings-info" aria-label="About NeoTech AI">ⓘ</button>' +
      '</div>' +
      '<div class="ntai-set-card" data-panel="info" hidden><div class="ntai-set-panel open" style="border-top:0">' +
        '<img class="ntai-doll" style="width:64px;height:64px;display:block;margin:6px auto" src="'+NEOTECH_DOLL+'" alt="NeoTech">' +
        '<p style="text-align:center;margin:4px 0"><b>NeoTech AI</b> · NeoTech Computer၊ ပျဉ်းမနား<br>📞 09692887691 · Telegram @kohtike1367<br>Software · POS · Computer ပြဿနာ · ပုံထုတ် — အကုန် မေးလို့ရပါတယ်။</p>' +
      '</div></div>' +
      '<div class="ntai-set-card">' +
        '<button type="button" class="ntai-set-row" data-set="account" data-setrow="account အကောင့် login logout"><span class="ntai-set-ava" data-set-ava>👤</span><span class="tx">Account</span><span class="val" data-set-name>Guest</span><span class="chev">›</span></button>' +
        '<div class="ntai-set-panel" data-panel="account"><div class="ntai-account" aria-label="Account"></div>' +
        '<p>Guest အနေနဲ့လည်း အကုန်သုံးလို့ရပါတယ်။ Login ဝင်ထားရင် Chat မှတ်တမ်း အကောင့်ထဲ သိမ်းပေးပါမယ်။</p></div>' +
        '<button type="button" class="ntai-set-row" data-act="switch-account" data-setrow="switch account အကောင့်ပြောင်း"><span class="ic">🔄</span><span class="tx">Switch account</span><span class="chev">›</span></button>' +
      '</div>' +
      '<div class="ntai-set-card">' +
        '<button type="button" class="ntai-set-row" data-set="customize" data-setrow="customize personality memory စိတ်ကြိုက် မှတ်ဉာဏ် နာမည်"><span class="ic">🎁</span><span class="tx">Customize NeoTech AI<small>Personality၊ memory နဲ့ နာမည်</small></span><span class="chev">›</span></button>' +
        '<div class="ntai-set-panel" data-panel="customize">' +
          '<p><b>ဖြေပုံစံ (Personality)</b> — ရွေးထားတဲ့ပုံစံအတိုင်း ဖြေပေးပါမယ်။</p>' +
          '<button type="button" data-personality="friendly">😊 ဖော်ရွေနွေးထွေး (ပုံမှန်)</button>' +
          '<button type="button" data-personality="short">⚡ တိုတိုရှင်းရှင်း</button>' +
          '<button type="button" data-personality="detail">📖 အသေးစိတ် ရှင်းပြ</button>' +
          '<button type="button" data-personality="tech">🔧 Technician ပုံစံ (အဆင့်ဆင့်)</button>' +
          '<p><b>Memory</b> — NeoTech AI က သင့်နာမည်ကို မှတ်ထားပေးပါမယ်။</p>' +
          '<input type="text" data-act="name-input" placeholder="သင့်နာမည် ရေးပါ" aria-label="Your name">' +
          '<button type="button" data-act="name-save">💾 နာမည် သိမ်းရန်</button>' +
          '<button type="button" data-act="clear-name">👤 နာမည်မှတ်ထားတာ ဖျက်ရန်</button>' +
        '</div>' +
      '</div>' +
      '<div class="ntai-set-card">' +
        '<button type="button" class="ntai-set-row" data-set="general" data-setrow="general theme font offline download အထွေထွေ စာလုံး"><span class="ic">⚙️</span><span class="tx">General</span><span class="chev">›</span></button>' +
        '<div class="ntai-set-panel" data-panel="general">' +
          '<p><b>Website Theme</b></p>' +
          '<button type="button" data-theme-choice-btn="navy">🌌 NeoTech Navy (ပုံမှန်)</button>' +
          '<button type="button" data-theme-choice-btn="light">☀️ အလင်း Theme</button>' +
          '<button type="button" data-theme-choice-btn="black">🌑 အမည်း Theme</button>' +
          '<button type="button" data-theme-choice-btn="blue">💙 အပြာ Theme</button>' +
          '<button type="button" data-theme-choice-btn="purple">💜 ခရမ်း Theme</button>' +
          '<p><b>စာလုံးအရွယ်</b></p>' +
          '<button type="button" data-act="font-up">A+ စာကြီးရန်</button>' +
          '<button type="button" data-act="font-down">A− စာသေးရန်</button>' +
          '<div class="ntai-offlineai">' +
          '<label class="ntai-train"><input type="checkbox" data-act="offline-toggle">' +
          '<span>📴 NeoTech AI Offline (Internet မရှိလည်း ဖြေမယ်)</span></label>' +
          '<div class="ntai-privacy" data-act="offline-status">Offline AI က Android App မှာပဲ ရပါတယ်။ NeoTech AI Offline အကြီး (3.7 GB — အကောင်းဆုံး) ကို ဒီ Settings ထဲက တစ်ခါ Download လုပ်ထားရင် Internet မရှိလည်း ဖုန်းထဲမှာပဲ ဖြေပေးပါမယ်။ RAM 8 GB အထက် + နေရာလွတ် 4 GB အထက် လိုပါတယ်။</div>' +
          '<div class="ntai-offlinebar" hidden><i></i></div>' +
          '<button type="button" data-act="offline-model-e2b" hidden>⭐ NeoTech AI Offline အသေး (2.6 GB) — နေရာနည်းနည်းပဲလို</button>' +
          '<button type="button" data-act="offline-model-e4b" hidden>🏆 NeoTech AI Offline အကြီး (3.7 GB) — အကောင်းဆုံး၊ RAM 8GB+</button>' +
          '<button type="button" data-act="offline-download" hidden>⬇️ NeoTech AI Offline Download</button>' +
          '<button type="button" data-act="offline-cancel" hidden>✕ Download ရပ်ရန်</button>' +
          '<button type="button" data-act="offline-delete" hidden>🗑 NeoTech AI Offline ဖျက်ရန်</button>' +
          '</div>' +
          '<button type="button" data-act="export-chat">📤 Chat ထုတ်ယူရန် / Share</button>' +
          '<button type="button" data-act="clear-all">🗑 Chat အားလုံး ဖျက်ရန်</button>' +
        '</div>' +
        '<button type="button" class="ntai-set-row" data-set="usage" data-setrow="usage limits သုံးစွဲမှု ကန့်သတ်"><span class="ic">📊</span><span class="tx">Usage and limits</span><span class="chev">›</span></button>' +
        '<div class="ntai-set-panel" data-panel="usage"><p data-act="usage-text">စစ်နေပါတယ်…</p>' +
        '<p>NeoTech AI က အခမဲ့ပါ။ ပုံထုတ်တာက တစ်နေ့ လူတစ်ယောက် ၁၀ ပုံအထိ ရပါတယ်။ အွန်လိုင်းအဖြေ ကန့်သတ်ပြည့်သွားရင် NeoTech အချက်အလက်တွေကို Offline ဦးနှောက်က ဆက်ဖြေပေးပါမယ် — ငွေကောက်ခံတာ လုံးဝ မရှိပါ။</p></div>' +
        '<button type="button" class="ntai-set-row" data-set="notifications" data-setrow="notifications အသိပေး"><span class="ic">🔔</span><span class="tx">Notifications</span><span class="chev">›</span></button>' +
        '<div class="ntai-set-panel" data-panel="notifications">' +
          '<label class="ntai-train"><input type="checkbox" data-act="notif-toggle"><span>အသိပေးချက်များ ဖွင့်ရန်</span></label>' +
          '<p data-act="notif-status">NeoTech AI က အရေးကြီးသတင်းရှိမှ အသိပေးပါမယ်။ Spam မပို့ပါ။</p>' +
          '<button type="button" data-act="notif-permission">🔔 Browser ခွင့်ပြုချက် တောင်းရန်</button>' +
        '</div>' +
        '<button type="button" class="ntai-set-row" data-set="voice" data-setrow="voice အသံ mic tts"><span class="ic">🎙️</span><span class="tx">Voice</span><span class="chev">›</span></button>' +
        '<div class="ntai-set-panel" data-panel="voice">' +
          '<button type="button" class="ntai-lang" data-act="voice-lang" aria-label="Voice language">🎙️ အသံဘာသာ: မြန်မာ</button>' +
          '<button type="button" class="ntai-tts" data-act="tts" aria-label="Voice reply on/off">🔈 အသံနဲ့မေးရင် အသံနဲ့ဖြေမယ်</button>' +
          '<p>အသံနဲ့ မေးရင် အသံနဲ့ ပြန်ဖြေပေးပါမယ်။ အသံအရည်အသွေးက ဖုန်း/PC ပေါ် မူတည်ပါတယ်။</p>' +
        '</div>' +
        '<button type="button" class="ntai-set-row" data-set="safety" data-setrow="safety privacy လုံခြုံရေး ကိုယ်ရေး training"><span class="ic">🛡️</span><span class="tx">Safety</span><span class="chev">›</span></button>' +
        '<div class="ntai-set-panel" data-panel="safety">' +
          '<label class="ntai-train"><input type="checkbox" data-act="train-toggle" checked>' +
          '<span>AI သင်ယူမှုအတွက် မေးခွန်းများ အသုံးပြုခွင့်</span></label>' +
          '<div class="ntai-privacy">ဖွင့်ထားရင် မေးခွန်းနဲ့ အဖြေကို နာမည်/ဖုန်း/Email ဖယ်ပြီး NeoTech AI ပိုကောင်းလာအောင် သင်ယူဖို့ပဲ သုံးပါမယ်။ ကိုယ်ရေးအချက်အလက် မသိမ်းပါ။ မလိုချင်ရင် ပိတ်ထားလို့ရပါတယ်။ <span data-act="train-status"></span></div>' +
          '<p>POS ဆိုင်အချက်အလက် (အရောင်း/ဖောက်သည်/စာရင်း) ကို Website AI က လုံးဝ မမြင်ရပါ။ Cracked software လည်း မပေးပါ — အခမဲ့ အစားထိုးပဲ ညွှန်းပေးပါမယ်။</p>' +
        '</div>' +
      '</div>' +
      '<div class="ntai-set-search"><span aria-hidden="true">🔍</span>' +
      '<input type="search" data-act="settings-search" placeholder="Search settings" aria-label="Search settings"></div>' +
    '</div></section>' +
    '<div class="ntai-main">' +
      '<div class="ntai-topbar">' +
        '<button type="button" class="ntai-iconbtn" data-act="drawer" aria-label="Menu">☰</button>' +
        '<div class="ntai-headcenter"><img class="ntai-doll top" data-doll="top" style="width:56px!important;height:56px!important;display:block!important;border-radius:50%;object-fit:cover" src="'+NEOTECH_DOLL+'" alt="NeoTech"><span class="nm" aria-label="NeoTech"><span class="nl" style="--i:0">N</span><span class="nl" style="--i:1">e</span><span class="nl" style="--i:2">o</span><span class="nl" style="--i:3">T</span><span class="nl" style="--i:4">e</span><span class="nl" style="--i:5">c</span><span class="nl" style="--i:6">h</span></span></div>' +
        '<button type="button" class="ntai-iconbtn" data-act="new" aria-label="New chat">✎</button>' +
      '</div>' +
      '<div class="ntai-offline" role="status">📶 Internet မရှိသေးပါ — NeoTech အချက်အလက်တွေ Offline မေးလို့ရပါတယ်</div>' +
      '<div class="ntai-modelbanner" role="status" aria-live="polite">' +
        '<div data-act="modelbanner-text"></div>' +
        '<div class="ntai-modelbar" hidden><i></i></div>' +
        '<div class="row">' +
          '<button type="button" data-act="modelbanner-go" hidden>▶ ဆက်ဒေါင်းရန်</button>' +
          '<button type="button" class="ghost" data-act="modelbanner-pause" hidden>⏸ ရပ်ထားရန်</button>' +
        '</div>' +
      '</div>' +
      '<div class="ntai-scroll"><div class="ntai-col" role="log" aria-live="polite"></div></div>' +
      '<div class="ntai-composer"><div class="ntai-composer-in">' +
        '<div class="ntai-chips"></div>' +
        '<div class="ntai-attach-preview"></div>' +
        '<form class="ntai-form">' +
        '<button type="button" class="ntai-plus" data-act="plus" aria-label="Quick actions">＋</button>' +
        '<input type="file" class="ntai-file" accept="image/jpeg,image/png,image/webp,.txt,.md" hidden>' +
        '<textarea class="ntai-input" rows="1" autocomplete="off" ' +
        'placeholder="NeoTech AI ကို မေးပါ" aria-label="Message NeoTech AI"></textarea>' +
        '<button type="button" class="ntai-mic" data-act="mic" aria-label="Voice input" hidden>🎙️</button>' +
        '<button class="ntai-send" type="submit" aria-label="Send message">➤</button></form>' +
        '<div class="ntai-hint">Software · POS ဈေးနှုန်း · Computer ပြဿနာ · ပုံထုတ် — အကုန် မေးလို့ရပါတယ်</div>' +
      '</div></div>' +
      '<button type="button" class="ntai-scrolldown" aria-label="Scroll to bottom">↓</button>' +
    '</div>';
  document.body.appendChild(fab); document.body.appendChild(page);

  var colEl = page.querySelector('.ntai-col'),
      scrollEl = page.querySelector('.ntai-scroll'),
      chipsEl = page.querySelector('.ntai-chips'),
      sessEl = page.querySelector('.ntai-sessions'),
      input = page.querySelector('.ntai-input'),
      form = page.querySelector('.ntai-form'),
      searchInput = page.querySelector('.ntai-search'),
      micBtn = page.querySelector('.ntai-mic');

  /* ---- nav menu item (like Software / Products / Services) ---- */
  function injectNav() {
    var nav = document.getElementById('navLinks');
    if (!nav || nav.querySelector('.ntai-navlink')) return;
    var a = document.createElement('a');
    a.href = '#/ai'; a.className = 'ntai-navlink'; a.setAttribute('data-route', 'ai');
    a.innerHTML = '<img class="ntai-logo-img sm" data-ai-logo="a" style="width:32px!important;height:32px!important;display:inline-block!important;object-fit:contain!important;border-radius:8px;vertical-align:-8px;margin-right:7px" src="'+NEOTECH_AI_LOGO+'" alt="" aria-hidden="true" onerror="this.style.display=\'none\'">NeoTech AI';
    var anchor = nav.querySelector('.auth-menu-row');
    if (anchor) nav.insertBefore(a, anchor); else nav.appendChild(a);
    syncNav();
  }
  function syncNav() {
    var nav = document.getElementById('navLinks'); if (!nav) return;
    var link = nav.querySelector('.ntai-navlink'); if (!link) return;
    link.classList.toggle('active', isAiRoute(window.location.hash));
  }
  injectNav();
  if (typeof MutationObserver !== 'undefined') {
    var navEl = document.getElementById('navLinks');
    if (navEl) new MutationObserver(injectNav).observe(navEl, { childList: true });
  }

  function scrollBottom() { scrollEl.scrollTop = scrollEl.scrollHeight; }
  function renderChips(chips) {
    chipsEl.innerHTML = '';
    if (!chips || !chips.length) chipsEl.classList.remove('open');
    (chips || []).forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = c;
      b.addEventListener('click', function () { send(c); });
      chipsEl.appendChild(b);
    });
  }
  function msgHtml(m) {
    var html = renderMarkdown(m.text);
    if (m.cards && m.cards.length) {
      html += '<div class="ntai-cards">' + m.cards.map(function (c) {
        return '<a class="ntai-card" href="' + esc(c.href) + '">' +
          (c.thumb ? '<img class="ntai-cardthumb" alt="" loading="lazy" src="' + esc(c.thumb) + '">' : '') +
          '<b>' + esc(c.name) + '</b>' +
          (c.tagline ? '<span>' + esc(c.tagline) + '</span>' : '') +
          (c.size ? '<em>' + esc(c.size) + '</em>' : '') + '</a>';
      }).join('') + '</div>';
    }
    if (m.image && m.image.src) {
      html += '<div class="ntai-imgwrap"><img class="ntai-img" alt="' + esc(m.image.subject || 'NeoTech AI image') +
        '" loading="lazy" src="' + esc(m.image.src) + '">' +
        '<div class="ntai-btns"><a href="' + esc(m.image.src) + '" download="neotech-ai-image.jpg" target="_blank" rel="noopener">⬇️ Download</a></div>' +
        '</div>';
    } else if (m.image && m.image.subject) {
      html += '<div class="ntai-imgnote">🎨 ' + esc(m.image.subject) + ' (ပုံကြီးလို့ History မှာ မသိမ်းထားပါ)</div>';
    }
    if (m.retryText) {
      html += '<div class="ntai-btns"><button type="button" class="ntai-retrybtn" data-retry="' +
        esc(m.retryText) + '">↻ ပြန်စမ်းရန်</button></div>';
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
    var wrap;
    if (m.role === 'user') {
      wrap = document.createElement('div');
      wrap.className = 'ntai-msg user';
      wrap.innerHTML = msgHtml(m);
    } else {
      wrap = document.createElement('div');
      wrap.className = 'ntai-row';
      wrap.innerHTML = '<img class="ntai-avatar" src="'+NEOTECH_DOLL+'" alt="NeoTech">' +
        '<div class="ntai-msg bot">' + msgHtml(m) + '</div>';
    }
    if (m.role === 'user') {
      var uacts = document.createElement('div'); uacts.className = 'ntai-useractions';
      var ed = document.createElement('button'); ed.type = 'button'; ed.textContent = '✏️ ပြင်မေးရန်';
      ed.addEventListener('click', function () {
        input.value = String(m.text || '').replace(/\n📎.*$/, ''); autoGrow(); input.focus();
      });
      uacts.appendChild(ed); wrap.appendChild(uacts);
    }
    wrap.querySelectorAll('.ntai-codecopy').forEach(function (b) {
      b.addEventListener('click', function () {
        var code = b.closest('.ntai-codewrap').querySelector('code');
        if (navigator.clipboard && code) navigator.clipboard.writeText(code.textContent).catch(function () {});
        b.textContent = '✅ Copied'; setTimeout(function () { b.textContent = '📋 Copy'; }, 1500);
      });
    });
    if (m.role !== 'user') {
      var acts = document.createElement('div'); acts.className = 'ntai-msgactions';
      var cp = document.createElement('button'); cp.type = 'button'; cp.textContent = '📋 ကူးရန်';
      cp.addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(m.text || '').catch(function () {});
        cp.textContent = '✅ ကူးပြီး';
        setTimeout(function () { cp.textContent = '📋 ကူးရန်'; }, 1600);
      });
      var rg = document.createElement('button'); rg.type = 'button'; rg.textContent = '↻ ပြန်ဖြေရန်';
      rg.addEventListener('click', function () {
        var last = lastUserText(session.messages);
        if (last) send(last);
      });
      acts.appendChild(cp); acts.appendChild(rg);
      var retryBtn = wrap.querySelector('.ntai-retrybtn');
      if (retryBtn) retryBtn.addEventListener('click', function () { send(retryBtn.getAttribute('data-retry')); });
      wrap.querySelector('.ntai-msg').appendChild(acts);
      if (m.stream && m.text && m.text.length > 40) {
        var bodyEl = wrap.querySelector('.ntai-msg');
        var fullHtml = bodyEl.innerHTML;
        var words = m.text.split(/(\s+)/), shown = '', wi = 0;
        bodyEl.textContent = '';
        var tick = setInterval(function () {
          shown += words.slice(wi, wi + 6).join(''); wi += 6;
          bodyEl.textContent = shown;
          scrollBottom();
          if (wi >= words.length) { clearInterval(tick); bodyEl.innerHTML = fullHtml; scrollBottom(); }
        }, 24);
      }
    }
    var imgEl = wrap.querySelector ? wrap.querySelector('.ntai-img') : null;
    if (imgEl) {
      imgEl.addEventListener('load', scrollBottom);
      imgEl.addEventListener('error', function () {
        var note = document.createElement('div'); note.className = 'ntai-imgnote';
        note.textContent = 'ပုံတက်မလာသေးပါနော် 🙏 ခဏနေမှ "နောက်တစ်ပုံ" လို့ ပြန်ပြောကြည့်ပါ။';
        imgEl.parentNode.appendChild(note);
      });
    }
    colEl.appendChild(wrap);
    scrollBottom();
    return wrap;
  }
  function renderWelcome() {
    var w = document.createElement('div');
    w.className = 'ntai-welcome';
    w.innerHTML = '<img class="ntai-doll lg" data-doll="welcome" style="width:128px!important;height:128px!important;display:block!important;margin:0 auto!important;border-radius:50%;object-fit:cover" src="'+NEOTECH_DOLL+'" alt="NeoTech"><span class="nm" aria-label="NeoTech"><span class="nl" style="--i:0">N</span><span class="nl" style="--i:1">e</span><span class="nl" style="--i:2">o</span><span class="nl" style="--i:3">T</span><span class="nl" style="--i:4">e</span><span class="nl" style="--i:5">c</span><span class="nl" style="--i:6">h</span></span><h1>မင်္ဂလာပါ' + (store.name ? ' ' + esc(store.name) : '') +
      '၊<br>ဘာကူညီပေးရမလဲ?</h1>' +
      '<p>NeoTech AI ပါနော် — ကြိုက်တာ မေးလို့ရပါတယ်။</p>' +
      '<div class="ntai-suggest"></div>';
    var grid = w.querySelector('.ntai-suggest');
    var hourLabels = suggestionsForHour(new Date().getHours());
    SUGGESTIONS.slice().sort(function(a,b){ var ia=hourLabels.indexOf(a.label), ib=hourLabels.indexOf(b.label); return (ia<0?99:ia)-(ib<0?99:ib); }).forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ntai-srow2';
      b.innerHTML = '<span class="ic" aria-hidden="true">' + s.icon + '</span><span>' +
        esc(s.label) + '</span>';
      b.addEventListener('click', function () { send(s.send); });
      grid.appendChild(b);
    });
    colEl.appendChild(w);
  }
  function sessionRow(s) {
    var row = document.createElement('div');
    row.className = 'ntai-srow' + (s.id === session.id ? ' active' : '');
    var open = document.createElement('button'); open.type = 'button';
    open.innerHTML = esc(s.title || 'Chat') + '<small>' + esc(new Date(s.updated).toLocaleString()) + '</small>';
    open.setAttribute('aria-label', 'Open chat ' + (s.title || ''));
    open.addEventListener('click', function () {
      session = s; store.activeId = s.id; saveStore(store);
      page.classList.remove('drawer'); renderSession();
    });
    var pin = document.createElement('button'); pin.type = 'button';
    pin.className = 'ntai-pin' + (s.pinned ? ' on' : '');
    pin.textContent = '📌';
    pin.title = s.pinned ? 'Pin ဖြုတ်ရန်' : 'Pin ထိုးရန်';
    pin.setAttribute('aria-label', pin.title);
    pin.addEventListener('click', function () {
      s.pinned = !s.pinned; saveStore(store); renderSessions();
    });
    var del = document.createElement('button'); del.type = 'button'; del.className = 'ntai-del';
    del.textContent = '🗑'; del.setAttribute('aria-label', 'Delete this chat');
    del.addEventListener('click', function () {
      store.sessions = store.sessions.filter(function (x) { return x.id !== s.id; });
      if (!store.sessions.length) session = newSession(store);
      else if (session.id === s.id) { session = store.sessions[0]; store.activeId = session.id; }
      saveStore(store); renderSession();
    });
    row.appendChild(open); row.appendChild(pin); row.appendChild(del);
    return row;
  }
  function renderSessions() {
    sessEl.innerHTML = '';
    var pinEl = page.querySelector('.ntai-pinned');
    var pinLabel = page.querySelector('[data-label="pinned"]');
    if (pinEl) pinEl.innerHTML = '';
    var list = filterSessions(store.sessions, searchInput ? searchInput.value : '');
    var pinned = list.filter(function (x) { return x.pinned; });
    var rest = list.filter(function (x) { return !x.pinned; });
    if (pinLabel) pinLabel.hidden = !pinned.length;
    pinned.forEach(function (s) { if (pinEl) pinEl.appendChild(sessionRow(s)); });
    if (!rest.length) {
      sessEl.innerHTML = '<p style="color:#c3d4f5;padding:4px 8px">' +
        (pinned.length ? 'အခြား Chat မရှိသေးပါဘူးနော်' : 'Chat မရှိသေးပါဘူးနော်') + '</p>';
      return;
    }
    rest.forEach(function (s) { sessEl.appendChild(sessionRow(s)); });
  }
  function renderSession() {
    colEl.innerHTML = '';
    if (!session.messages.length) {
      renderWelcome();
      renderChips([]);
    } else {
      session.messages.forEach(appendMsg);
      var last = session.messages[session.messages.length - 1];
      renderChips(last && last.chips && last.chips.length ? last.chips : CHIPS);
    }
    renderSessions();
    scrollBottom();
  }
  function pushMsg(m) {
    var stored = m;
    if (m.image && m.image.src && m.image.src.indexOf('data:') === 0 && m.image.src.length > 300000) {
      stored = {}; for (var k in m) stored[k] = m[k];
      stored.image = { subject: m.image.subject, prompt: m.image.prompt, source: m.image.source, src: '' };
    }
    var welcome = colEl.querySelector('.ntai-welcome');
    if (welcome) welcome.remove();
    session.messages.push(stored); session.updated = Date.now();
    if (m.role === 'user' && session.messages.filter(function (x) { return x.role === 'user'; }).length === 1)
      session.title = m.text.slice(0, 42);
    saveStore(store); appendMsg(m); renderSessions();
  }
  function loadImageRecord() {
    try { return JSON.parse(window.localStorage.getItem(CONFIG.imageStorageKey) || 'null'); }
    catch (e) { return null; }
  }
  function localAnswer(text) {
    return answer(text, {
      apps: catalogApps(),
      categories: catalogCategories(),
      name: store.name,
      lastIntent: session.context.lastIntent,
      lastResults: session.context.lastResults
    });
  }
  /* ---- website-control action executor ---- */
  function fireInput(el) {
    if (!el) return;
    try { el.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
    try { el.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
  }
  function setSearchInput(id, value, tries) {
    var el = document.getElementById(id);
    if (el) { el.value = value || ''; fireInput(el); return; }
    if ((tries || 0) < 12) setTimeout(function () { setSearchInput(id, value, (tries || 0) + 1); }, 180);
  }
  function clickWhen(selector, tries) {
    var el = document.querySelector(selector);
    if (el) { el.click(); return; }
    if ((tries || 0) < 12) setTimeout(function () { clickWhen(selector, (tries || 0) + 1); }, 180);
  }
  function runAction(a) {
    if (!a || !a.type) return;
    if (a.type === 'navigate') {
      if (a.href === 'pos.html') window.location.href = 'pos.html';
      else window.location.hash = a.href;
    } else if (a.type === 'site-search') {
      window.location.hash = a.href;
      var ids = { software: 'softwareSearchInput', products: 'prodSearchInput',
        news: 'newsSearchInput', videos: 'videoSearchInput', second: 'scSearchInput' };
      if (ids[a.section]) setTimeout(function () { setSearchInput(ids[a.section], a.query || ''); }, 320);
    } else if (a.type === 'filter') {
      var fsel = { products: '[data-prod-cat="', news: '[data-news-filter="',
        videos: '[data-video-filter="', second: '[data-sc-cat="' }[a.section];
      if (fsel) setTimeout(function () { clickWhen(fsel + a.value + '"]'); }, 420);
    } else if (a.type === 'sort') {
      setTimeout(function () {
        if (a.section === 'second') {
          var sel = document.getElementById('scSortSelect');
          if (sel) { sel.value = a.value; fireInput(sel); }
          else setTimeout(function () { runAction(a); }, 300);
        } else if (a.section === 'videos') clickWhen('[data-video-sort="' + a.value + '"]');
      }, 460);
    } else if (a.type === 'theme') {
      var tb = document.querySelector('[data-theme-choice="' + a.theme + '"]');
      if (tb) tb.click();
      else {
        document.documentElement.setAttribute('data-theme', a.theme);
        try { window.localStorage.setItem('neotech-theme', a.theme); } catch (e) {}
      }
    } else if (a.type === 'font') {
      var fb = document.querySelector('[data-font-choice="' + a.size + '"]');
      if (fb) fb.click();
      else {
        if (a.size === 'normal') document.documentElement.removeAttribute('data-font');
        else document.documentElement.setAttribute('data-font', a.size);
        try {
          if (a.size === 'normal') window.localStorage.removeItem('neotech-font');
          else window.localStorage.setItem('neotech-font', a.size);
        } catch (e) {}
      }
    } else if (a.type === 'scroll') {
      var y = a.where === 'bottom' ? scrollEl.scrollHeight : 0;
      try { scrollEl.scrollTo({ top: y, behavior: 'smooth' }); } catch (e) { scrollEl.scrollTop = y; }
      try { window.scrollTo({ top: a.where === 'bottom' ? document.body.scrollHeight : 0, behavior: 'smooth' }); } catch (e) {}
    } else if (a.type === 'history') {
      if (a.dir === 'forward') window.history.forward(); else window.history.back();
    } else if (a.type === 'copy') {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(a.text).catch(function () {});
      else {
        var ta = document.createElement('textarea');
        ta.value = a.text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        ta.remove();
      }
    } else if (a.type === 'external') {
      if (a.href.indexOf('tel:') === 0) window.location.href = a.href;
      else window.open(a.href, '_blank', 'noopener');
    } else if (a.type === 'download') {
      /* direct official file download, same tab; fallback button stays in chat */
      var da = document.createElement('a');
      da.href = a.href; da.download = ''; da.rel = 'noopener';
      document.body.appendChild(da); da.click(); da.remove();
    } else if (a.type === 'prefill-request') {
      window.location.hash = a.href || '#/tools';
      setTimeout(function () {
        setSearchInput('reqSearch', a.name || '');
        setSearchInput('reqAskName', a.name || '');
        var el = document.getElementById('reqAskName') || document.getElementById('reqSearch');
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 380);
    }
  }
  function executeActions(actions) {
    (actions || []).forEach(function (a, i) {
      setTimeout(function () { runAction(a); }, 650 + i * 750);
    });
  }
  function applyReply(r, viaVoice) {
    if (r.name) store.name = r.name;
    if (r.memory) { session.context.memory = r.memory; saveStore(store); }
    session.context.lastIntent = r.intent || '';
    if (r.lastResults) session.context.lastResults = r.lastResults;
    else if (r.cards && r.cards.length) session.context.lastResults = r.cards;
    if (r.lastImageSubject) session.context.lastImageSubject = r.lastImageSubject;
    if (r.lastImagePrompt) session.context.lastImagePrompt = r.lastImagePrompt;
    if (r.imageRecord) { try { window.localStorage.setItem(CONFIG.imageStorageKey, JSON.stringify(r.imageRecord)); } catch (e) {} }
    pushMsg({ role: 'bot', text: r.text, cards: r.cards || [], buttons: r.buttons || [], chips: r.chips || [], image: r.image || null, retryText: r.retryText || '', stream: true });
    speakReply(r.text, viaVoice);
    renderChips(r.chips && r.chips.length ? r.chips : followUpChips(r.intent, isMy(norm(r.text || '')) ? 'my' : 'en'));
    if (r.actions && r.actions.length) executeActions(r.actions);
    else if (r.openHref) window.location.hash = r.openHref; // hashchange exits AI page cleanly
  }
  var pendingAttach = null;
  var pendingAbort = null;
  function send(text, opts) {
    if (send._busy) return;
    var viaVoice = !!(opts && opts.voice);
    text = String(text || '').trim();
    if (!text && !pendingAttach) return;
    if (!text) text = pendingAttach && pendingAttach.kind === 'image'
      ? 'ဒီပုံကို ကြည့်ပြီး ရှင်းပြပေးပါ' : 'ဒီဖိုင်ကို ဖတ်ပြီး ရှင်းပြပေးပါ';
    send._busy = true;
    stopSpeaking();
    var attach = pendingAttach; pendingAttach = null; renderAttachPreview();
    pushMsg({ role: 'user', text: text + (attach ? '\n📎 ' + attach.name : '') });
    input.value = ''; autoGrow(); renderChips([]);
    var typing = document.createElement('div');
    typing.className = 'ntai-typing';
    var workKind = parseImageRequest(text, session.context) ? 'image'
      : /(ဒေါင်း|download|down\s*pay|down\s*lote)/i.test(text) ? 'download'
      : /(ရှာ|search|find|ရှိလား|ပြပေး|ကြည့်ချင်|watch)/i.test(text) ? 'search' : 'think';
    var workTexts = {
      image: ['ပုံထုတ်နေတယ် 🎨','ပုံဆွဲနေတယ်… ခဏစောင့်ပါနော်'],
      download: ['ဒေါင်းလုပ်လုပ်နေတယ် ⬇️','လုပ်နေတယ်…'],
      search: ['ရှာနေတယ် 🔍','လုပ်နေတယ်…'],
      think: ['စဉ်းစားနေတယ် 💭','လုပ်နေတယ်…','ရိုက်နေတယ်…']
    }[workKind];
    typing.innerHTML = '<img class="ntai-avatar working" src="'+NEOTECH_DOLL+'" alt="NeoTech">' +
      '<span class="ntai-workstatus" role="status" aria-live="polite"><span data-work-text>' + workTexts[0] + '</span>' +
      '<span class="ntai-dots"><i></i><i></i><i></i></span></span>' +
      '<span class="ntai-workbar" aria-hidden="true"><i></i></span>';
    page.classList.add('working');
    var workIdx = 0;
    var workTimer = setInterval(function () {
      workIdx = (workIdx + 1) % workTexts.length;
      var wt = typing.querySelector('[data-work-text]');
      if (wt) wt.textContent = workTexts[workIdx];
    }, 1600);
    var stopBtn = document.createElement('button');
    stopBtn.type = 'button'; stopBtn.className = 'ntai-stopbtn'; stopBtn.textContent = '⏹️ ရပ်ရန်';
    typing.appendChild(stopBtn);
    colEl.appendChild(typing); scrollBottom();
    pendingAbort = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    stopBtn.addEventListener('click', function () {
      if (pendingAbort) pendingAbort.abort();
      var nb = nativeBridge(); if (nb && nb.offlineCancelChat) try { nb.offlineCancelChat(); } catch (e) {}
    });
    function done(r) { send._busy = false; pendingAbort = null; clearInterval(workTimer); page.classList.remove('working'); typing.remove(); applyReply(r, viaVoice); collectTraining(text, r); }
    var history = session.messages.map(function (m) { return { role: m.role, content: m.text }; });
    var persMap = { short: 'Reply very briefly and clearly.',
      detail: 'Reply with full detailed explanation and examples.',
      tech: 'Reply like a computer technician: step-by-step, practical checks first.' };
    var persNow = (window.__ntaiPersonality && window.__ntaiPersonality()) || 'friendly';
    if (persMap[persNow])
      history.unshift({ role: 'user', content: '[Style preference: ' + persMap[persNow] + ']' });
    if (attach && attach.kind === 'text' && history.length)
      history[history.length - 1].content += '\n\n[Attached file: ' + attach.name + ']\n' + attach.text.slice(0, 8000);
    var started = Date.now();
    routeAnswer(text, {
      apps: catalogApps(),
      categories: catalogCategories(),
      name: store.name, lastIntent: session.context.lastIntent,
      lastResults: session.context.lastResults, messages: history,
      lastImageSubject: session.context.lastImageSubject || '',
      lastImagePrompt: session.context.lastImagePrompt || '',
      imageRecord: loadImageRecord(),
      memory: session.context.memory || {},
      image: attach && attach.kind === 'image' ? { mime: attach.mime, data: attach.data } : null,
      online: (typeof navigator === 'undefined' || navigator.onLine !== false),
      offlineMode: !!offlineMode,
      offlineAi: nativeOfflineChat,
      signal: pendingAbort ? pendingAbort.signal : null
    }).then(function (r) {
      var wait = Math.max(0, 450 - (Date.now() - started));
      setTimeout(function () { done(r); }, wait);
    }).catch(function () { done({ intent:'remote-error', text: remoteErrorText(0, isMy(norm(text)) ? 'my' : 'en'), buttons: contactButtons(), chips: CHIPS, retryText: text }); });
  }
  function autoGrow() {
    input.style.height = 'auto';
    input.style.height = Math.max(44, Math.min(input.scrollHeight, 140)) + 'px';
    input.style.overflowY = input.scrollHeight > 140 ? 'auto' : 'hidden';
  }

  function renderImages() {
    var imgs = collectImages(store.sessions);
    colEl.innerHTML = '';
    var head = document.createElement('div'); head.className = 'ntai-welcome';
    head.innerHTML = '<h1>🖼️ ပုံများ</h1><p>' + (imgs.length
      ? 'NeoTech AI ထုတ်ပေးထားတဲ့ ပုံတွေပါနော်။'
      : 'ပုံ မရှိသေးပါဘူးနော် — "ကြောင်ပုံ ထုတ်ပေး" လို့ မေးကြည့်ပါ။') + '</p>';
    colEl.appendChild(head);
    if (imgs.length) {
      var gal = document.createElement('div'); gal.className = 'ntai-gallery';
      imgs.forEach(function (im) {
        var fig = document.createElement('figure');
        fig.innerHTML = (im.src
          ? '<img alt="' + esc(im.subject || 'NeoTech AI image') + '" loading="lazy" src="' + esc(im.src) + '">'
          : '<div class="ntai-img" style="display:grid;place-items:center;min-height:0;aspect-ratio:1;font-size:34px">🎨</div>') +
          '<figcaption>' + esc(im.subject || im.sessionTitle || '') + '</figcaption>';
        gal.appendChild(fig);
      });
      colEl.appendChild(gal);
    }
    renderChips([]);
    page.classList.remove('drawer');
    scrollEl.scrollTop = 0;
  }


  /* ---- v10: offline banner, scroll-down, shortcuts, export, font scale ---- */
  var offlineEl = page.querySelector('.ntai-offline');
  function syncOnline() {
    if (offlineEl) offlineEl.classList.toggle('show', navigator.onLine === false);
  }
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  syncOnline();
  var scrollDownBtn = page.querySelector('.ntai-scrolldown');
  if (scrollDownBtn) {
    scrollEl.addEventListener('scroll', function () {
      var near = scrollEl.scrollHeight - scrollEl.scrollTop - scrollEl.clientHeight < 240;
      scrollDownBtn.classList.toggle('show', !near);
    });
    scrollDownBtn.addEventListener('click', scrollBottom);
  }
  var fontPx = 16.5;
  try { fontPx = parseFloat(window.localStorage.getItem('neotech-ai-fontpx')) || 16.5; } catch (e) {}
  function applyFontPx() {
    fontPx = Math.max(14, Math.min(20, fontPx));
    page.style.setProperty('--ntai-font', fontPx + 'px');
    try { window.localStorage.setItem('neotech-ai-fontpx', String(fontPx)); } catch (e) {}
  }
  applyFontPx();
  page.querySelector('[data-act="font-up"]').addEventListener('click', function () { fontPx += 1; applyFontPx(); });
  page.querySelector('[data-act="font-down"]').addEventListener('click', function () { fontPx -= 1; applyFontPx(); });
  page.querySelector('[data-act="export-chat"]').addEventListener('click', function () {
    var text = exportChatText(session);
    if (navigator.share) { navigator.share({ title: 'NeoTech AI Chat', text: text }).catch(function () {}); return; }
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'neotech-ai-chat.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });
  /* ---- Offline AI (Android app native bridge; website shows note only) ---- */
  var offlineMode = false, offlineModelId = 'e4b', offlinePending = {}, offlineSeq = 0;
  var offlineAuto = false, offlineDataOk = false, offlineAutoStarted = false; // Gemma download ONLY from Settings tap (user 2026-12-25)
  try {
    offlineMode = window.localStorage.getItem('neotech-ai-offline-mode') === '1';
    offlineModelId = window.localStorage.getItem('neotech-ai-offline-model') || 'e4b';
    offlineAuto = window.localStorage.getItem('neotech-ai-offline-auto') !== '0';
    offlineDataOk = window.localStorage.getItem('neotech-ai-offline-dataok') === '1';
  } catch (e) {}
  function saveOfflinePrefs() {
    try {
      window.localStorage.setItem('neotech-ai-offline-auto', offlineAuto ? '1' : '0');
      window.localStorage.setItem('neotech-ai-offline-dataok', offlineDataOk ? '1' : '0');
    } catch (e) {}
  }
  function nativeBridge() {
    return (window.NeoTechNative && typeof window.NeoTechNative.offlineStatus === 'function')
      ? window.NeoTechNative : null;
  }
  function offlineStatus() {
    var nb = nativeBridge(); if (!nb) return null;
    try { return JSON.parse(nb.offlineStatus()); } catch (e) { return null; }
  }
  function syncOfflineUi() {
    var st = offlineStatus();
    var statusEl = page.querySelector('[data-act="offline-status"]');
    var toggle = page.querySelector('[data-act="offline-toggle"]');
    var dlBtn = page.querySelector('[data-act="offline-download"]');
    var cancelBtn = page.querySelector('[data-act="offline-cancel"]');
    var delBtn = page.querySelector('[data-act="offline-delete"]');
    var bar = page.querySelector('.ntai-offlinebar');
    if (toggle) toggle.checked = offlineMode;
    if (!st) { syncModelBanner(null); return; } // website: note only, no banner
    var rec = recommendOfflineModel(st.ramMB);
    ['e2b', 'e4b'].forEach(function (id) {
      var b = page.querySelector('[data-act="offline-model-' + id + '"]');
      if (!b) return;
      b.hidden = false;
      var m = OFFLINE_MODELS.filter(function (x) { return x.id === id; })[0];
      var have = st.models && st.models[id] && st.models[id].downloaded;
      b.textContent = (offlineModelId === id ? '✅ ' : '') +
        (id === 'e2b' ? '⭐ ' : '🏆 ') + m.name + ' (' + m.sizeGB + ' GB)' +
        (have ? ' — Download ပြီးသား' : '') + (rec === id ? ' · ဒီဖုန်းအတွက် အကြံပြုတယ်' : '');
    });
    var cur = (st.models && st.models[offlineModelId]) || {};
    var model = OFFLINE_MODELS.filter(function (x) { return x.id === offlineModelId; })[0] || OFFLINE_MODEL;
    if (dlBtn) {
      dlBtn.hidden = !!cur.downloaded || !!st.downloading;
      dlBtn.textContent = '⬇️ ' + model.name + ' Download (' + model.sizeGB + ' GB)';
    }
    if (cancelBtn) cancelBtn.hidden = !st.downloading;
    if (delBtn) delBtn.hidden = !cur.downloaded;
    if (bar) {
      bar.hidden = !st.downloading;
      var fill = bar.querySelector('i'); if (fill) fill.style.width = (st.progress || 0) + '%';
    }
    syncModelBanner(st);
    if (statusEl) {
      statusEl.textContent = st.downloading
        ? 'Download လုပ်နေပါတယ်… ' + (st.progress || 0) + '% (' + (st.downloadedMB || 0) + ' / ' + (st.totalMB || Math.round(model.sizeGB * 1024)) + ' MB) — App ကို မပိတ်ပါနဲ့နော်'
        : cur.downloaded
          ? '✅ ' + model.name + ' အဆင်သင့်ပါ။ Offline AI ဖွင့်ထားရင် Internet မရှိလည်း ဖုန်းထဲမှာပဲ ဖြေပေးပါမယ်။ (နေရာလွတ် ' + (st.freeMB || 0) + ' MB · RAM ' + Math.round((st.ramMB || 0) / 1024) + ' GB)'
          : model.name + ' (' + model.sizeGB + ' GB, ' + model.tag + ') ကို Wi-Fi နဲ့ Download လုပ်ထားရင် Internet မရှိလည်း ဖြေနိုင်ပါမယ်။ နေရာလွတ် ' + (st.freeMB || 0) + ' MB · RAM ' + Math.round((st.ramMB || 0) / 1024) + ' GB' + (st.wifi ? '' : ' · ⚠️ အခု Wi-Fi မချိတ်ထားပါ');
    }
  }
  /* First-launch instant-ready banner: auto-download, one-tap data OK,
     pause/resume. Chat stays fully usable online while downloading. */
  function syncModelBanner(st) {
    var banner = page.querySelector('.ntai-modelbanner');
    if (!banner) return;
    banner.classList.remove('show'); return; // no forcing banner; Settings only
    if (!st) { banner.classList.remove('show'); return; }
    var model = OFFLINE_MODELS.filter(function (x) { return x.id === offlineModelId; })[0] || OFFLINE_MODEL;
    var plan = autoOfflinePlan(st, offlineModelId, { auto: offlineAuto, dataOk: offlineDataOk });
    var text = banner.querySelector('[data-act="modelbanner-text"]');
    var bar = banner.querySelector('.ntai-modelbar');
    var go = banner.querySelector('[data-act="modelbanner-go"]');
    var pause = banner.querySelector('[data-act="modelbanner-pause"]');
    var pct = st.progress || 0;
    if (bar) { bar.hidden = plan !== 'downloading'; var fill = bar.querySelector('i'); if (fill) fill.style.width = pct + '%'; }
    if (go) go.hidden = !(plan === 'ask-data' || plan === 'paused' || plan === 'no-internet');
    if (pause) pause.hidden = plan !== 'downloading';
    if (plan === 'ready') {
      if (!offlineAutoStarted) { banner.classList.remove('show'); return; }
      text.textContent = '✅ Offline AI အဆင်သင့်ဖြစ်ပြီနော် — Internet မရှိလည်း ' + model.name + ' က ဖုန်းထဲမှာပဲ ဖြေပေးပါမယ်။';
      banner.classList.add('show');
      setTimeout(function () { banner.classList.remove('show'); }, 12000);
      return;
    }
    banner.classList.add('show');
    if (plan === 'downloading')
      text.textContent = '⬇️ Offline AI (' + model.name + ') အလိုလို Download လုပ်နေပါတယ်… ' + pct + '% (' +
        (st.downloadedMB || 0) + ' / ' + (st.totalMB || Math.round(model.sizeGB * 1024)) +
        ' MB) — ပြီးရင် Internet မရှိလည်း တန်းသုံးလို့ရမယ်။ အခုလည်း Chat ဆက်သုံးလို့ရတယ်နော်။';
    else if (plan === 'ask-data')
      text.textContent = '📴 Offline AI (' + model.name + ', ' + model.sizeGB + ' GB) ကို တန်းသုံးလို့ရအောင် Download လုပ်ဖို့ အဆင်သင့်ပါ။ အခု Wi-Fi မဟုတ်ဘဲ Mobile Data ဖြစ်နေလို့ Data ကုန်မှာစိုးလို့ မစသေးတာပါ — တစ်ချက်နှိပ်ရင် စမယ်နော်။ Chat ကတော့ အခုပဲ သုံးလို့ရပါတယ်။';
    else if (plan === 'paused')
      text.textContent = '⏸ Offline AI Download ရပ်ထားပါတယ် — ဆက်ဒေါင်းချင်ရင် တစ်ချက်နှိပ်ပါနော်။ ဒေါင်းပြီးသလောက်ကနေ ဆက်သွားမယ်၊ အစက ပြန်မစဘူး။';
    else if (plan === 'no-storage')
      text.textContent = '⚠️ Offline AI (' + model.name + ', ' + model.sizeGB + ' GB) အတွက် ဖုန်းနေရာလွတ် မလောက်သေးပါ — နေရာရှင်းပြီးရင် အလိုလို စဒေါင်းပေးမယ်နော်။ Chat ကတော့ အခုပဲ သုံးလို့ရပါတယ်။';
    else if (plan === 'no-internet')
      text.textContent = '📶 Internet ပြန်ရတာနဲ့ Offline AI (' + model.name + ') ကို အလိုလို Download စပေးမယ်နော်။';
    else
      text.textContent = '⬇️ Offline AI (' + model.name + ') အဆင်သင့်ဖြစ်အောင် ပြင်နေပါတယ်…';
    if (go) go.textContent = plan === 'ask-data' ? '▶ Mobile Data နဲ့ ဆက်ဒေါင်းရန်' : '▶ ဆက်ဒေါင်းရန်';
  }
  function maybeAutoDownload() { syncOfflineUi(); } // never auto-download; Settings tap only
  window.__ntaiOfflineProgress = function () { syncOfflineUi(); };
  window.__ntaiOfflineDone = function () { offlineAutoStarted = true; syncOfflineUi(); };
  window.__ntaiOfflineError = function (msg) {
    var statusEl = page.querySelector('[data-act="offline-status"]');
    if (statusEl) statusEl.textContent = '⚠️ ' + String(msg || 'Offline AI အဆင်မပြေပါ');
    syncOfflineUi();
  };
  window.__ntaiOfflineResult = function (id, text) {
    var p = offlinePending[id]; if (!p) return;
    delete offlinePending[id]; clearTimeout(p.timer); p.resolve(String(text || ''));
  };
  window.__ntaiOfflineChatError = function (id, msg) {
    var p = offlinePending[id]; if (!p) return;
    delete offlinePending[id]; clearTimeout(p.timer); p.reject(new Error(String(msg || 'offline-error')));
  };
  function nativeOfflineChat(prompt) {
    var nb = nativeBridge();
    if (!nb || typeof nb.offlineChat !== 'function') return Promise.reject(new Error('no-bridge'));
    var st = offlineStatus();
    var cur = st && st.models && st.models[offlineModelId];
    if (!cur || !cur.downloaded) return Promise.reject(new Error('model-not-downloaded'));
    return new Promise(function (resolve, reject) {
      var id = 'off' + (++offlineSeq);
      var timer = setTimeout(function () {
        delete offlinePending[id];
        try { if (nb.offlineCancelChat) nb.offlineCancelChat(); } catch (e) {}
        reject(new Error('offline-timeout'));
      }, 240000);
      offlinePending[id] = { resolve: resolve, reject: reject, timer: timer };
      try { nb.offlineChat(id, offlineModelId, offlineSystemPrompt(), prompt); }
      catch (e) { delete offlinePending[id]; clearTimeout(timer); reject(e); }
    });
  }
  (function wireOfflineUi() {
    var toggle = page.querySelector('[data-act="offline-toggle"]');
    if (toggle) toggle.addEventListener('change', function () {
      offlineMode = !!toggle.checked;
      try { window.localStorage.setItem('neotech-ai-offline-mode', offlineMode ? '1' : '0'); } catch (e) {}
      syncOfflineUi();
    });
    ['e2b', 'e4b'].forEach(function (id) {
      var b = page.querySelector('[data-act="offline-model-' + id + '"]');
      if (b) b.addEventListener('click', function () {
        offlineModelId = id;
        try { window.localStorage.setItem('neotech-ai-offline-model', id); } catch (e) {}
        syncOfflineUi(); // select only; download via Settings button
      });
    });
    var dlBtn = page.querySelector('[data-act="offline-download"]');
    if (dlBtn) dlBtn.addEventListener('click', function () {
      var nb = nativeBridge(); if (!nb) return;
      var st = offlineStatus();
      var model = OFFLINE_MODELS.filter(function (x) { return x.id === offlineModelId; })[0] || OFFLINE_MODEL;
      var needMB = Math.round(model.sizeGB * 1024) + 300;
      if (st && st.freeMB && st.freeMB < needMB) {
        window.__ntaiOfflineError('နေရာလွတ် မလောက်ပါ — ' + needMB + ' MB လိုပါတယ်၊ အခု ' + st.freeMB + ' MB ပဲ ရှိပါတယ်');
        return;
      }
      if (st && !st.wifi && !window.confirm(model.name + ' က ' + model.sizeGB + ' GB ရှိပါတယ်။ Wi-Fi မဟုတ်ဘဲ Mobile Data နဲ့ Download လုပ်မလား?'))
        return;
      offlineAuto = true; offlineDataOk = true; offlineAutoStarted = true; saveOfflinePrefs();
      try { nb.offlineDownload(offlineModelId); } catch (e) { window.__ntaiOfflineError(String(e)); }
      syncOfflineUi();
    });
    var cancelBtn = page.querySelector('[data-act="offline-cancel"]');
    if (cancelBtn) cancelBtn.addEventListener('click', function () {
      offlineAuto = false; saveOfflinePrefs(); // paused: don't auto-restart
      var nb = nativeBridge(); if (nb) try { nb.offlineCancelDownload(); } catch (e) {}
      setTimeout(syncOfflineUi, 600);
    });
    var delBtn = page.querySelector('[data-act="offline-delete"]');
    if (delBtn) delBtn.addEventListener('click', function () {
      var nb = nativeBridge(); if (!nb) return;
      if (!window.confirm('Offline Model ကို ဖျက်မလား? နောက်တစ်ခါ သုံးချင်ရင် ပြန် Download လုပ်ရပါမယ်။')) return;
      offlineAuto = false; saveOfflinePrefs(); // deleted on purpose: no auto re-download
      try { nb.offlineDelete(offlineModelId); } catch (e) {}
      syncOfflineUi();
    });
    var bannerGo = page.querySelector('[data-act="modelbanner-go"]');
    if (bannerGo) bannerGo.addEventListener('click', function () {
      offlineAuto = true; offlineDataOk = true; saveOfflinePrefs();
      maybeAutoDownload();
    });
    var bannerPause = page.querySelector('[data-act="modelbanner-pause"]');
    if (bannerPause) bannerPause.addEventListener('click', function () {
      offlineAuto = false; saveOfflinePrefs();
      var nb = nativeBridge(); if (nb) try { nb.offlineCancelDownload(); } catch (e) {}
      setTimeout(syncOfflineUi, 600);
    });
    /* Instant-ready: first launch auto-starts (Wi-Fi) or shows one-tap
       banner (mobile data). Also retry when connectivity returns. */
    maybeAutoDownload();
    window.addEventListener('online', function () { setTimeout(maybeAutoDownload, 800); });
  })();
  document.addEventListener('keydown', function (e) {
    if (!page.classList.contains('open')) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault(); session = newSession(store); renderSession(); input.focus();
    } else if (e.key === '/' && document.activeElement !== input &&
        !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')) {
      e.preventDefault(); input.focus();
    } else if (e.key === 'Escape') {
      page.classList.remove('drawer');
      var sp = page.querySelector('.ntai-setpage'); if (sp) sp.classList.remove('open');
      if (pendingAbort) pendingAbort.abort();
    }
  });

  /* ---- routing: #/ai full page, anything else = normal site ---- */
  function headerOffset() {
    var h = document.querySelector('header');
    return h ? h.offsetHeight : 0;
  }
  function syncRoute() {
    var onAi = isAiRoute(window.location.hash);
    if (onAi) {
      page.style.setProperty('--ntai-top', headerOffset() + 'px');
      if (!page.classList.contains('open')) {
        prevBodyOverflow = document.body.style.overflow || '';
        page.classList.add('open');
        renderSession();
        setTimeout(function () { autoGrow(); if (window.innerWidth > 860) input.focus(); }, 60);
      }
      document.body.style.overflow = 'hidden';
      fab.classList.add('nt-hide');
    } else {
      stopSpeaking();
      page.classList.remove('open'); page.classList.remove('drawer');
      document.body.style.overflow = prevBodyOverflow;
      fab.classList.remove('nt-hide');
    }
    syncNav();
  }

  fab.addEventListener('click', function () { window.location.hash = '#/ai'; });
  page.querySelectorAll('[data-act="new"]').forEach(function (b) {
    b.addEventListener('click', function () {
      session = newSession(store); page.classList.remove('drawer');
      renderSession(); input.focus();
    });
  });
  page.querySelector('[data-act="drawer"]').addEventListener('click', function () {
    if (window.innerWidth <= 860) page.classList.toggle('drawer');
    else page.classList.toggle('sidehide');
  });
  page.querySelectorAll('[data-act="drawer-close"]').forEach(function (b) {
    b.addEventListener('click', function () { page.classList.remove('drawer'); });
  });
  page.querySelector('[data-act="images"]').addEventListener('click', renderImages);
  /* ---- v21: ChatGPT-style sidebar + full-page Settings ---- */
  var setPage = page.querySelector('.ntai-setpage');
  function syncUsage() {
    var el = page.querySelector('[data-act="usage-text"]'); if (!el) return;
    var msgs = 0;
    store.sessions.forEach(function (x) { msgs += (x.messages || []).length; });
    var rec = loadImageRecord();
    var today = new Date().toDateString();
    var imgsToday = rec && rec.day === today ? (rec.count || 0) : 0;
    el.textContent = 'Chat ' + store.sessions.length + ' ခု · စာတို ' + msgs +
      ' ခု · ဒီနေ့ ထုတ်ထားသောပုံ ' + imgsToday + ' / 10 ပုံ';
  }
  function openSettings(section) {
    if (!setPage) return;
    page.classList.remove('drawer');
    setPage.classList.add('open'); setPage.scrollTop = 0;
    syncUsage(); syncPersonality(); syncOfflineUi();
    var nameIn = page.querySelector('[data-act="name-input"]');
    if (nameIn) nameIn.value = store.name || '';
    if (section) {
      page.querySelectorAll('.ntai-set-panel[data-panel]').forEach(function (pn) {
        if (pn.getAttribute('data-panel') !== 'info')
          pn.classList.toggle('open', pn.getAttribute('data-panel') === section);
      });
      var row = page.querySelector('[data-set="' + section + '"]');
      if (row) setTimeout(function () { row.scrollIntoView({ block: 'start' }); }, 60);
    }
  }
  function closeSettings() { if (setPage) setPage.classList.remove('open'); }
  page.querySelector('[data-act="settings-avatar"]').addEventListener('click', function () { openSettings(); });
  page.querySelector('[data-act="customize"]').addEventListener('click', function () { openSettings('customize'); });
  page.querySelector('[data-act="settings-back"]').addEventListener('click', closeSettings);
  page.querySelector('[data-act="settings-info"]').addEventListener('click', function () {
    var info = page.querySelector('[data-panel="info"]');
    if (info) info.hidden = !info.hidden;
  });
  page.querySelectorAll('[data-set]').forEach(function (row) {
    row.addEventListener('click', function () {
      var pn = page.querySelector('[data-panel="' + row.getAttribute('data-set') + '"]');
      if (pn) pn.classList.toggle('open');
      syncUsage();
    });
  });
  var setSearch = page.querySelector('[data-act="settings-search"]');
  if (setSearch) setSearch.addEventListener('input', function () {
    var q = setSearch.value.trim().toLowerCase();
    page.querySelectorAll('[data-setrow]').forEach(function (row) {
      var hit = !q || (row.getAttribute('data-setrow') + ' ' + row.textContent).toLowerCase().indexOf(q) !== -1;
      row.style.display = hit ? '' : 'none';
      var pn = row.getAttribute('data-set') &&
        page.querySelector('[data-panel="' + row.getAttribute('data-set') + '"]');
      if (pn && q) pn.classList.toggle('open', hit);
      else if (pn && !hit) pn.classList.remove('open');
    });
  });
  page.querySelector('[data-act="switch-account"]').addEventListener('click', function () {
    if (!aiUser) { openSettings('account'); startAiLogin(); return; }
    if (!window.confirm('အကောင့်ပြောင်းမလား? လက်ရှိအကောင့်က ထွက်ပြီး Google အကောင့် ပြန်ရွေးရပါမယ်။')) return;
    ensureAiAuth().then(function (auth) { return auth.signOut(); })
      .then(function () { openSettings('account'); startAiLogin(); })
      .catch(function () { openSettings('account'); });
  });
  /* personality */
  var personality = 'friendly';
  try { personality = window.localStorage.getItem('neotech-ai-personality') || 'friendly'; } catch (e) {}
  function syncPersonality() {
    page.querySelectorAll('[data-personality]').forEach(function (b) {
      b.classList.toggle('sel', b.getAttribute('data-personality') === personality);
    });
  }
  page.querySelectorAll('[data-personality]').forEach(function (b) {
    b.addEventListener('click', function () {
      personality = b.getAttribute('data-personality');
      try { window.localStorage.setItem('neotech-ai-personality', personality); } catch (e) {}
      syncPersonality();
    });
  });
  syncPersonality();
  window.__ntaiPersonality = function () { return personality; };
  var nameSave = page.querySelector('[data-act="name-save"]');
  if (nameSave) nameSave.addEventListener('click', function () {
    var v = page.querySelector('[data-act="name-input"]').value.trim();
    store.name = v; saveStore(store); renderSession();
    nameSave.textContent = '✅ သိမ်းပြီးပြီ';
    setTimeout(function () { nameSave.textContent = '💾 နာမည် သိမ်းရန်'; }, 1600);
  });
  page.querySelectorAll('[data-theme-choice-btn]').forEach(function (b) {
    b.addEventListener('click', function () {
      runAction({ type: 'theme', theme: b.getAttribute('data-theme-choice-btn') });
    });
  });
  /* notifications (honest: stored preference + browser permission) */
  var notifToggle = page.querySelector('[data-act="notif-toggle"]');
  var notifStatus = page.querySelector('[data-act="notif-status"]');
  function syncNotif() {
    var on = false;
    try { on = window.localStorage.getItem('neotech-ai-notifications') === '1'; } catch (e) {}
    if (notifToggle) notifToggle.checked = on;
    if (notifStatus && typeof Notification !== 'undefined')
      notifStatus.textContent = 'Browser ခွင့်ပြုချက်: ' +
        (Notification.permission === 'granted' ? 'ဖွင့်ထားပါတယ် ✅'
          : Notification.permission === 'denied' ? 'ပိတ်ထားပါတယ် — Browser Settings က ပြန်ဖွင့်ပေးပါနော်'
          : 'မတောင်းရသေးပါ') + '။ Spam မပို့ပါ။';
  }
  if (notifToggle) notifToggle.addEventListener('change', function () {
    try { window.localStorage.setItem('neotech-ai-notifications', notifToggle.checked ? '1' : '0'); } catch (e) {}
    syncNotif();
  });
  var notifBtn = page.querySelector('[data-act="notif-permission"]');
  if (notifBtn) notifBtn.addEventListener('click', function () {
    if (typeof Notification === 'undefined') {
      if (notifStatus) notifStatus.textContent = 'ဒီ Browser/App မှာ Notification မရသေးပါနော်။';
      return;
    }
    Notification.requestPermission().then(syncNotif).catch(syncNotif);
  });
  syncNotif();
  /* ---- Library / Projects / Explore views ---- */
  function viewHead(title, sub) {
    colEl.innerHTML = '';
    var head = document.createElement('div'); head.className = 'ntai-welcome';
    head.innerHTML = '<img class="ntai-doll lg" style="width:88px!important;height:88px!important;display:block!important;margin:0 auto!important;border-radius:50%;object-fit:cover" src="' + NEOTECH_DOLL + '" alt="NeoTech">' +
      '<h1 style="font-size:30px">' + esc(title) + '</h1><p>' + esc(sub) + '</p>';
    colEl.appendChild(head);
    renderChips([]); page.classList.remove('drawer'); scrollEl.scrollTop = 0;
    return head;
  }
  function viewRow(icon, title, sub, fn) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ntai-viewrow';
    b.innerHTML = '<span style="font-size:23px">' + icon + '</span><span>' + esc(title) +
      (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>';
    b.addEventListener('click', fn);
    colEl.appendChild(b);
    return b;
  }
  function renderLibrary() {
    var pinned = store.sessions.filter(function (x) { return x.pinned; });
    var imgs = collectImages(store.sessions);
    viewHead('📚 Library', 'သိမ်းထားသော Chat နဲ့ ပုံတွေပါနော်။');
    viewRow('🖼️', 'ပုံများ (' + imgs.length + ')', 'NeoTech AI ထုတ်ပေးထားသော ပုံများ', renderImages);
    if (!pinned.length)
      viewRow('📌', 'Pinned Chat မရှိသေးပါ', 'Sidebar မှာ Chat ဘေးက 📌 ကို နှိပ်ရင် ဒီမှာ သိမ်းထားပေးပါမယ်', function () {
        page.classList.add('drawer');
      });
    pinned.forEach(function (s) {
      viewRow('📌', s.title || 'Chat', new Date(s.updated).toLocaleString(), function () {
        session = s; store.activeId = s.id; saveStore(store); renderSession();
      });
    });
  }
  function loadProjects() {
    try {
      var list = JSON.parse(window.localStorage.getItem('neotech-ai-projects') || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }
  function saveProjects(list) {
    try { window.localStorage.setItem('neotech-ai-projects', JSON.stringify(list)); } catch (e) {}
  }
  function renderProjects() {
    var projects = loadProjects();
    viewHead('📁 Projects', 'Chat တွေကို Project အလိုက် စုထားလို့ရပါတယ်နော်။');
    viewRow('＋', 'Project အသစ် ဆောက်ရန်', 'လက်ရှိ Chat ကိုပါ ထည့်ပေးပါမယ်', function () {
      var name = window.prompt('Project နာမည် ရေးပါနော်');
      if (!name || !name.trim()) return;
      projects.unshift({ id: 'p' + Date.now().toString(36), name: name.trim(),
        chatIds: [session.id], created: Date.now() });
      saveProjects(projects); renderProjects();
    });
    if (!projects.length)
      viewRow('📁', 'Project မရှိသေးပါ', 'အပေါ်က ＋ ကို နှိပ်ပြီး စဆောက်ပါနော်', function () {});
    projects.forEach(function (pr) {
      var chats = store.sessions.filter(function (x) { return pr.chatIds.indexOf(x.id) !== -1; });
      viewRow('📁', pr.name, 'Chat ' + chats.length + ' ခု · နှိပ်ရင် လက်ရှိ Chat ထည့်မယ်', function () {
        if (pr.chatIds.indexOf(session.id) === -1) pr.chatIds.push(session.id);
        saveProjects(projects); renderProjects();
      });
      chats.forEach(function (s) {
        viewRow('💬', s.title || 'Chat', pr.name, function () {
          session = s; store.activeId = s.id; saveStore(store); renderSession();
        });
      });
      viewRow('🗑', pr.name + ' ဖျက်ရန်', 'Project ပဲ ဖျက်မှာပါ — Chat မပျက်ပါ', function () {
        if (!window.confirm('"' + pr.name + '" Project ကို ဖျက်မလား? Chat တွေကတော့ မပျက်ပါ။')) return;
        saveProjects(loadProjects().filter(function (x) { return x.id !== pr.id; }));
        renderProjects();
      });
    });
  }
  function renderExplore() {
    viewHead('🧭 Explore', 'NeoTech AI နဲ့ လုပ်လို့ရတာတွေ စမ်းကြည့်ပါနော်။');
    [['🖥️', 'Software ရှာရန်', 'Software ရှာရန်'],
     ['🎨', 'ပုံထုတ်ရန်', 'ပုံထုတ်ရန်'],
     ['🔧', 'Computer ပြဿနာ ဖြေရှင်းရန်', 'Computer ပြင်ရန်'],
     ['💰', 'NeoTech POS ဈေးနှုန်း', 'POS ဈေးနှုန်း ဘယ်လောက်လဲ'],
     ['🎬', 'Video ကြည့်ရန်', 'Video ရှာပေး'],
     ['📍', 'ဆိုင်လိပ်စာ/ဖုန်း', 'ဆိုင်လိပ်စာ/ဖုန်း'],
     ['🎛️', 'Website မှာ ဘာတွေ ခိုင်းလို့ရလဲ', 'Website မှာ ဘာတွေ ခိုင်းလို့ရလဲ']
    ].forEach(function (it) {
      viewRow(it[0], it[1], '', function () { send(it[2]); });
    });
  }
  page.querySelector('[data-act="library"]').addEventListener('click', renderLibrary);
  page.querySelector('[data-act="projects"]').addEventListener('click', renderProjects);
  page.querySelector('[data-act="explore"]').addEventListener('click', renderExplore);
  page.querySelector('[data-act="clear-name"]').addEventListener('click', function () {
    store.name = ''; saveStore(store); renderSession();
  });
  page.querySelector('[data-act="clear-all"]').addEventListener('click', function () {
    if (!window.confirm('Chat အားလုံး ဖျက်မလား? ပြန်မရတော့ပါနော်။')) return;
    store.sessions = []; session = newSession(store); saveStore(store);
    page.classList.remove('drawer'); closeSettings(); renderSession();
  });
  page.querySelector('[data-act="search"]').addEventListener('click', function () {
    searchInput.hidden = !searchInput.hidden;
    if (!searchInput.hidden) searchInput.focus();
    else { searchInput.value = ''; renderSessions(); }
  });
  searchInput.addEventListener('input', renderSessions);
  page.querySelector('[data-act="plus"]').addEventListener('click', function () {
    if (chipsEl.classList.contains('open') && chipsEl.querySelector('[data-act="attach"]')) {
      chipsEl.classList.remove('open'); return;
    }
    renderChips(CHIPS);
    var ab = document.createElement('button');
    ab.type = 'button'; ab.setAttribute('data-act', 'attach');
    ab.textContent = '📎 ပုံ/ဖိုင် ပူးတွဲရန်';
    ab.setAttribute('aria-label', 'Attach image or text file');
    ab.addEventListener('click', function () {
      chipsEl.classList.remove('open');
      var fi = page.querySelector('.ntai-file'); if (fi) fi.click();
    });
    chipsEl.insertBefore(ab, chipsEl.firstChild);
    chipsEl.classList.add('open');
  });
  /* ---- voice command (my-MM / en-US) + voice reply (TTS) + attach ---- */
  var voiceLangPref = 'my';
  try { voiceLangPref = window.localStorage.getItem('neotech-ai-voice-lang') || 'my'; } catch (e) {}
  var langBtn = page.querySelector('[data-act="voice-lang"]');
  function syncLangBtn() { if (langBtn) langBtn.textContent = voiceLangPref === 'en' ? '🎙️ Voice language: EN' : '🎙️ အသံဘာသာ: မြန်မာ'; }
  syncLangBtn();
  if (langBtn) langBtn.addEventListener('click', function () {
    voiceLangPref = voiceLangPref === 'en' ? 'my' : 'en';
    try { window.localStorage.setItem('neotech-ai-voice-lang', voiceLangPref); } catch (e) {}
    syncLangBtn();
  });
  /* ttsMode: 'auto' = speak only when user spoke by voice (default),
     'on' = always speak, 'off' = mute. Toggle cycles auto -> on -> off. */
  var ttsMode = 'auto';
  try {
    var savedTts = window.localStorage.getItem('neotech-ai-tts');
    if (savedTts === '1' || savedTts === 'on') ttsMode = 'on';
    else if (savedTts === 'off') ttsMode = 'off';
  } catch (e) {}
  var ttsBtn = page.querySelector('[data-act="tts"]');
  function syncTtsBtn() {
    if (!ttsBtn) return;
    ttsBtn.title = ttsMode === 'on' ? 'အသံဖြင့် အမြဲဖြေမယ်' :
      ttsMode === 'off' ? 'အသံပိတ်ထားပါတယ်' : 'အသံနဲ့မေးရင် အသံနဲ့ဖြေမယ်';
    ttsBtn.textContent = (ttsMode === 'on' ? '🔊 ' : ttsMode === 'off' ? '🔇 ' : '🔈 ') + ttsBtn.title;
    ttsBtn.setAttribute('aria-label', ttsBtn.title);
  }
  syncTtsBtn();
  function stopSpeaking() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakReply(text, viaVoice) {
    var shouldSpeak = ttsMode === 'on' || (ttsMode === 'auto' && viaVoice);
    if (!shouldSpeak || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return;
    var clean = ttsText(text);
    if (!clean) return;
    stopSpeaking();
    var u = new SpeechSynthesisUtterance(clean);
    u.lang = voiceLangFor(clean, voiceLangPref);
    try {
      var voices = window.speechSynthesis.getVoices() || [];
      var match = voices.filter(function (v) { return v.lang && v.lang.indexOf(u.lang.slice(0, 2)) === 0; })[0];
      if (match) u.voice = match;
    } catch (e) {}
    window.speechSynthesis.speak(u);
  }
  if (ttsBtn) ttsBtn.addEventListener('click', function () {
    ttsMode = ttsMode === 'auto' ? 'on' : ttsMode === 'on' ? 'off' : 'auto';
    try { window.localStorage.setItem('neotech-ai-tts', ttsMode); } catch (e) {}
    syncTtsBtn();
    if (ttsMode === 'off') stopSpeaking();
    else speakReply(ttsMode === 'on' ? 'အသံဖြင့် အမြဲ ဖြေပေးပါမယ်' : 'အသံနဲ့ မေးရင် အသံနဲ့ ပြန်ဖြေပေးပါမယ်', true);
  });
  var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRec && micBtn) {
    micBtn.hidden = false;
    micBtn.addEventListener('click', function () {
      var rec = new SpeechRec();
      rec.lang = voiceLangFor('', voiceLangPref);
      rec.interimResults = false;
      stopSpeaking();
      micBtn.classList.add('listening');
      micBtn.setAttribute('aria-label', 'Listening… speak now');
      rec.onresult = function (e) {
        var t = e.results && e.results[0] && e.results[0][0] && e.results[0][0].transcript;
        if (t) send(t, { voice: true }); /* voice command auto-sends, executes, reply spoken */
      };
      rec.onend = rec.onerror = function () {
        micBtn.classList.remove('listening');
        micBtn.setAttribute('aria-label', 'Voice input');
      };
      try { rec.start(); } catch (e) { micBtn.classList.remove('listening'); }
    });
  } else if (micBtn) {
    micBtn.hidden = true; /* unsupported: never fake voice */
    if (langBtn) langBtn.hidden = true;
  }
  /* attach image / text document */
  var fileInput = page.querySelector('.ntai-file');
  var attachPreview = page.querySelector('.ntai-attach-preview');
  function renderAttachPreview() {
    if (!attachPreview) return;
    if (!pendingAttach) { attachPreview.className = 'ntai-attach-preview'; attachPreview.innerHTML = ''; return; }
    attachPreview.className = 'ntai-attach-preview open';
    attachPreview.innerHTML = (pendingAttach.kind === 'image'
      ? '<img alt="" src="data:' + pendingAttach.mime + ';base64,' + pendingAttach.data + '">'
      : '📄') + '<span>' + esc(pendingAttach.name) + '</span>' +
      '<button type="button" aria-label="Remove attachment">✕</button>';
    attachPreview.querySelector('button').addEventListener('click', function () {
      pendingAttach = null; renderAttachPreview();
    });
  }
  /* attach button lives in the ＋ quick-actions menu (Gemini-style composer) */
  if (fileInput) fileInput.addEventListener('change', function () {
    var f = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!f) return;
    var v = validateAttach(f);
    if (!v.ok) {
      pushMsg({ role: 'bot', text: v.reason === 'image-too-big'
        ? 'ပုံက 2MB ထက် ကြီးနေလို့ မရပါဘူးနော် 🙏 ပုံအသေးလေး ပြန်ပို့ပေးပါ။'
        : v.reason === 'doc-too-big'
        ? 'ဖိုင်က ကြီးနေလို့ မရပါဘူးနော် 🙏 .txt/.md ဖိုင်အသေးပဲ ရပါတယ်။'
        : 'ဒီဖိုင်အမျိုးအစားကို မဖတ်နိုင်သေးပါဘူးနော် 🙏 ပုံ (JPG/PNG/WebP) နဲ့ .txt/.md ဖိုင်ပဲ ရပါတယ်။ PDF ဆိုရင် စာသားကို ကူးပြီး ပို့ပေးပါနော်။',
        cards: [], buttons: [], chips: CHIPS });
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var result = String(reader.result || '');
      if (v.kind === 'image') {
        var m = result.match(/^data:([^;]+);base64,(.*)$/);
        if (!m) return;
        pendingAttach = { kind: 'image', name: f.name, mime: m[1], data: m[2] };
      } else {
        pendingAttach = { kind: 'text', name: f.name, text: result.slice(0, 8000) };
      }
      renderAttachPreview(); input.focus();
    };
    if (v.kind === 'image') reader.readAsDataURL(f); else reader.readAsText(f);
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });
  input.addEventListener('input', autoGrow);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input.value); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') page.classList.remove('drawer');
  });
  window.addEventListener('hashchange', syncRoute);
  window.addEventListener('resize', function () {
    if (page.classList.contains('open')) {
      page.style.setProperty('--ntai-top', headerOffset() + 'px');
      autoGrow();
    }
  });

  /* ---- optional Google login (guest always works) + chat sync + auto-train ---- */
  var FS_BASE = 'https://firestore.googleapis.com/v1/projects/neotech-computer/databases/(default)/documents';
  var TRAIN_QUEUE_KEY = 'neotech-ai-training-queue-v1';
  var TRAIN_TOGGLE_KEY = 'neotech-ai-training-consent-v1';
  var aiUser = null, syncStatus = '', syncTimer = null, authInitDone = false;
  function trainEnabled() {
    try { return trainToggleState(window.localStorage.getItem(TRAIN_TOGGLE_KEY)); }
    catch (e) { return true; }
  }
  function trainQueue() {
    try { var q = JSON.parse(window.localStorage.getItem(TRAIN_QUEUE_KEY) || '[]');
      return Array.isArray(q) ? q : []; } catch (e) { return []; }
  }
  function setTrainQueue(q) {
    try { window.localStorage.setItem(TRAIN_QUEUE_KEY, JSON.stringify(q.slice(-200))); } catch (e) {}
    var el = page.querySelector('[data-act="train-status"]');
    if (el) el.textContent = q.length
      ? '(ပို့ရန်ကျန် ' + q.length + ' ခု — ဒီစက်ထဲမှာ သိမ်းထားပါတယ်)' : '';
  }
  function postTraining(rec) {
    return fetch(FS_BASE + '/ai_training', { method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: toFsFields(rec) }) })
      .then(function (r) { if (!r.ok) throw new Error('fs_' + r.status); });
  }
  function flushTrainingQueue() {
    var q = trainQueue(); if (!q.length) { setTrainQueue(q); return; }
    postTraining(q[0]).then(function () {
      setTrainQueue(trainQueue().slice(1)); flushTrainingQueue();
    }).catch(function () { setTrainQueue(q); /* rules may block: stay queued, honest status */ });
  }
  function collectTraining(question, r) {
    try {
      if (!trainEnabled() || !r || !r.text) return;
      var rec = trainingRecord(question, r.text, r.intent || '');
      if (!rec) return;
      postTraining(rec).catch(function () {
        var q = trainQueue(); q.push(rec); setTrainQueue(q);
      });
    } catch (e) {}
  }
  var trainToggle = page.querySelector('[data-act="train-toggle"]');
  if (trainToggle) {
    trainToggle.checked = trainEnabled();
    trainToggle.addEventListener('change', function () {
      try { window.localStorage.setItem(TRAIN_TOGGLE_KEY, trainToggle.checked ? '1' : '0'); } catch (e) {}
      if (!trainToggle.checked) setTrainQueue([]);
    });
  }
  setTrainQueue(trainQueue());

  function renderAccount() {
    var box = page.querySelector('.ntai-account'); if (!box) return;
    var st = authUiState(aiUser);
    var face = page.querySelector('[data-avatar-face]');
    var setName = page.querySelector('[data-set-name]');
    var setAva = page.querySelector('[data-set-ava]');
    var initial = st.loggedIn ? (st.label || 'U').trim().charAt(0).toUpperCase() : '👤';
    if (face) {
      if (st.loggedIn && st.photo)
        face.outerHTML = '<img data-avatar-face alt="" src="' + esc(st.photo) + '">';
      else
        face.outerHTML = '<span class="ava" data-avatar-face>' + esc(initial) + '</span>';
    }
    if (setName) setName.textContent = st.loggedIn ? st.label : 'Guest';
    if (setAva) {
      if (st.loggedIn && st.photo) setAva.innerHTML = '<img alt="" src="' + esc(st.photo) + '">';
      else setAva.textContent = initial;
    }
    if (!st.loggedIn) {
      box.innerHTML = '<div class="row"><span class="ava">👤</span><span class="nm">Guest</span>' +
        '<button type="button" data-act="ai-login">Login</button></div>' +
        '<div data-gis-holder></div>' +
        (syncStatus ? '<div class="sync">' + esc(syncStatus) + '</div>' : '');
      box.querySelector('[data-act="ai-login"]').addEventListener('click', startAiLogin);
    } else {
      box.innerHTML = '<div class="row">' + (st.photo
          ? '<img class="ava" alt="" src="' + esc(st.photo) + '">'
          : '<span class="ava">' + esc((st.label || 'U').trim().charAt(0).toUpperCase()) + '</span>') +
        '<span class="who"><span class="nm" title="' + esc(st.label) + '">' + esc(st.label) + '</span></span>' +
        '<button type="button" class="ghost" data-act="ai-logout" title="Logout ထွက်ရန်" aria-label="Logout">↪ Logout</button></div>' +
        '<div class="sync">' + esc(syncStatus || '✅ သိမ်းပြီး') + '</div>';
      box.querySelector('[data-act="ai-logout"]').addEventListener('click', function () {
        ensureAiAuth().then(function (auth) { return auth.signOut(); }).catch(function () {});
      });
    }
  }
  function loadScriptOnce(src) {
    return new Promise(function (resolve, reject) {
      var el = document.createElement('script'); el.src = src; el.async = true;
      el.onload = resolve; el.onerror = reject; document.head.appendChild(el);
    });
  }
  var aiAuthPromise = null;
  function ensureAiAuth() {
    if (window.NeoTechAuth && window.NeoTechAuth.ensure) return window.NeoTechAuth.ensure();
    if (aiAuthPromise) return aiAuthPromise;
    var base = 'assets/' + 'firebase' + '/';
    var cdn = 'https://www.gstatic.com/firebasejs/10.14.1/';
    function loadSdk(name) {
      return loadScriptOnce(base + name).catch(function () { return loadScriptOnce(cdn + name); });
    }
    aiAuthPromise = loadSdk('firebase-app-compat.js')
      .then(function () { return loadSdk('firebase-auth-compat.js'); })
      .then(function () {
        if (!window.firebase) throw new Error('firebase-unavailable');
        if (!firebase.apps.length) firebase.initializeApp({
apiKey: "AIzaSyB5xm2HpRNo_zW-z1t_phfgr2sMrH_sbws",
authDomain: "neotech-computer.firebaseapp.com",
projectId: "neotech-computer",
storageBucket: "neotech-computer.firebasestorage.app",
messagingSenderId: "784833121225",
appId: "1:784833121225:web:7052c0cefc67d09bf1b618"
});
        var auth = firebase.auth();
        auth.onAuthStateChanged(function (u) { onAiUser(u || null); });
        return auth;
      });
    return aiAuthPromise;
  }
  var GIS_CLIENT_ID = '784833121225-tmsoucki9a57vt7pejer066hgaormng9.apps.googleusercontent.com';
  var gisInit = false;
  function gisCredential(response) {
    if (!response || !response.credential) {
      syncStatus = authErrorText('auth/user-cancelled'); renderAccount(); return;
    }
    syncStatus = 'Login ဝင်နေပါတယ်…'; renderAccount();
    ensureAiAuth().then(function (auth) {
      var cred = firebase.auth.GoogleAuthProvider.credential(response.credential);
      return auth.signInWithCredential(cred);
    }).catch(function (err) {
      syncStatus = authErrorText(err && err.code); if (!aiUser) renderAccount();
    });
  }
  function showGisButton() {
    var box = page.querySelector('.ntai-account');
    var holder = box && box.querySelector('[data-gis-holder]');
    if (!holder || !(window.google && google.accounts && google.accounts.id)) return false;
    holder.innerHTML = '';
    try {
      google.accounts.id.renderButton(holder, { type: 'standard', theme: 'outline',
        size: 'large', text: 'signin_with', shape: 'pill', logo_alignment: 'left',
        width: 260, locale: 'my' });
      syncStatus = 'Google အကောင့်ကို ရွေးပေးပါနော် 👇';
      var note = box.querySelector('.note'); if (note) note.textContent = syncStatus;
      return true;
    } catch (e) { return false; }
  }
  function startGisLogin() {
    ensureAiAuth().catch(function () {}); /* warm Firebase in parallel */
    var ready = (window.google && google.accounts && google.accounts.id)
      ? Promise.resolve()
      : loadScriptOnce('https://accounts.google.com/gsi/client');
    ready.then(function () {
      if (!(window.google && google.accounts && google.accounts.id))
        throw new Error('gis-unavailable');
      if (!gisInit) {
        google.accounts.id.initialize({ client_id: GIS_CLIENT_ID,
          callback: gisCredential, auto_select: false,
          cancel_on_tap_outside: true, context: 'signin', itp_support: true });
        gisInit = true;
      }
      var settled = false;
      google.accounts.id.prompt(function (n) {
        if (settled) return;
        if (n.isNotDisplayed() || n.isSkippedMoment()) {
          settled = true;
          if (!showGisButton()) {
            syncStatus = authErrorText(''); renderAccount();
          }
        } else if (n.isDismissedMoment()) {
          settled = true;
          if (n.getDismissedReason() !== 'credential_returned') {
            syncStatus = authErrorText('auth/user-cancelled'); renderAccount();
          }
        }
      });
    }).catch(function () {
      syncStatus = 'Google Login ဖွင့်လို့ မရသေးပါ — Internet စစ်ပြီး ပြန်ကြိုးစားပါနော်။ Guest အနေနဲ့ ဆက်သုံးလို့ရပါတယ်။';
      renderAccount();
    });
  }
  function startAiLogin() {
    var ua = navigator.userAgent || '';
    var route = loginRoute({
      hasSiteAuth: !!(window.NeoTechAuth && window.NeoTechAuth.login),
      hasNative: !!(window.NeoTechAndroid &&
        typeof window.NeoTechAndroid.googleLogin === 'function'),
      isWebView: /;\s*wv\)/.test(ua) || !!window.NeoTechNative
    });
    if (route === 'site') {
      syncStatus = 'Google အကောင့်ကို ရွေးပေးပါနော် 👇'; renderAccount();
      try { window.NeoTechAuth.login(); } catch (e) {
        syncStatus = authErrorText(e && e.code); renderAccount();
      }
      return;
    }
    if (route === 'native') {
      syncStatus = 'Login ဝင်နေပါတယ်…'; renderAccount();
      if (!window.__neotechGoogleLoginResult) {
        window.__neotechGoogleLoginResult = function (idToken, errMsg) {
          if (idToken) gisCredential({ credential: idToken });
          else { syncStatus = authErrorText(''); renderAccount(); }
        };
      }
      try { window.NeoTechAndroid.googleLogin(); } catch (e) {
        syncStatus = authErrorText(''); renderAccount();
      }
      return;
    }
    if (route === 'browser') {
      /* Google blocks OAuth in WebViews: open website login in system browser */
      syncStatus = 'App ထဲမှာ Google Login တိုက်ရိုက် မရသေးပါ — Browser မှာ ဖွင့်ပေးမယ်နော်။ Guest အနေနဲ့လည်း ဆက်သုံးလို့ရပါတယ်။';
      renderAccount();
      try { window.open('https://neotechmm.github.io/#/ai', '_blank'); } catch (e) {}
      return;
    }
    syncStatus = 'Login ဝင်နေပါတယ်…'; renderAccount();
    startGisLogin();
  }
  function idToken() {
    return aiUser && aiUser.getIdToken ? aiUser.getIdToken() : Promise.reject(new Error('no-user'));
  }
  function fsFetch(path, opts) {
    return idToken().then(function (tok) {
      opts = opts || {}; opts.headers = Object.assign(
        { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, opts.headers || {});
      return fetch(FS_BASE + path, opts);
    }).then(function (r) { if (!r.ok) throw new Error('fs_' + r.status); return r.json(); });
  }
  function pushSync() {
    if (!aiUser) return;
    syncStatus = 'Chat မှတ်တမ်း သိမ်းနေပါတယ်…'; renderAccount();
    var jobs = store.sessions.slice(0, 30).map(function (sess) {
      var clean = JSON.parse(JSON.stringify(sess));
      (clean.messages || []).forEach(function (mm) {
        if (mm.image && mm.image.src && mm.image.src.length > 50000) mm.image = { subject: mm.image.subject || '', src: '' };
      });
      return fsFetch('/users/' + encodeURIComponent(aiUser.uid) + '/aiChats/' +
        encodeURIComponent(sess.id), { method: 'PATCH',
        body: JSON.stringify({ fields: toFsFields({
          data: JSON.stringify(clean).slice(0, 800000),
          updated: sess.updated || Date.now() }) }) });
    });
    Promise.all(jobs).then(function () {
      syncStatus = 'Chat မှတ်တမ်း သိမ်းပြီးပါပြီ ✅'; renderAccount();
    }).catch(function () {
      syncStatus = 'ဒီစက်ထဲမှာပဲ သိမ်းထားပါတယ် (အွန်လိုင်း သိမ်းမရသေးပါ)။';
      renderAccount();
    });
  }
  function pullSync() {
    if (!aiUser) return;
    fsFetch('/users/' + encodeURIComponent(aiUser.uid) + '/aiChats?pageSize=30')
      .then(function (data) {
        var docs = (data && data.documents) || [], changed = false;
        docs.forEach(function (d) {
          try {
            var remote = JSON.parse(d.fields.data.stringValue);
            var local = null;
            store.sessions.forEach(function (x) { if (x.id === remote.id) local = x; });
            if (!local) { store.sessions.push(remote); changed = true; }
            else if ((remote.updated || 0) > (local.updated || 0)) {
              store.sessions[store.sessions.indexOf(local)] = remote; changed = true;
              if (session.id === remote.id) session = remote;
            }
          } catch (e) {}
        });
        if (changed) { saveStore(store); renderSession(); }
        pushSync();
      }).catch(function () {
        syncStatus = 'ဒီစက်ထဲမှာပဲ သိမ်းထားပါတယ် (အွန်လိုင်း သိမ်းမရသေးပါ)။';
        renderAccount();
      });
  }
  window.__ntaiOnSave = function () {
    if (!aiUser) return;
    clearTimeout(syncTimer); syncTimer = setTimeout(pushSync, 2500);
  };
  function onAiUser(u) {
    var was = !!aiUser; aiUser = u || null;
    if (aiUser && !was) { syncStatus = 'Login ဝင်ပြီးပါပြီ ✅'; renderAccount(); pullSync(); flushTrainingQueue(); }
    else renderAccount();
  }
  renderAccount();
  if (window.NeoTechAuth && window.NeoTechAuth.onChange) {
    window.NeoTechAuth.onChange(onAiUser);
    if (window.NeoTechAuth.user) onAiUser(window.NeoTechAuth.user());
    /* restore existing site session quietly; guest use never waits for this */
    if (window.NeoTechAuth.ensure) window.NeoTechAuth.ensure().catch(function () {});
  } else {
    ensureAiAuth().catch(function () { /* offline/SDK blocked: guest chat still works */ });
  }
  flushTrainingQueue();
  syncRoute();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
