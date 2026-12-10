/*
 ┌──────────────────────────────────────────────────────────────┐
 │  SETTINGS — satu-satunya file pengaturan bot (gaya global.*) │
 │  ⚠️  Jangan kirim/screenshot file ini: berisi kunci rahasia.  │
 └──────────────────────────────────────────────────────────────┘
*/

//================= IDENTITAS =================\\
// Nomor owner TIDAK dikunci lagi: ganti langsung di sini. Kalau nomor owner diganti, cek juga database/owners.json
// (daftar owner hasil .addowner / .claimowner) dan hapus nomor lama di sana kalau tidak dipakai lagi.
global.botname = 'vanXone'                // nama bot
global.ownername = 'vanXone </>'          // nama owner
global.ownernumber = '6281220822639'      // nomor owner utama (tanpa + / spasi) -> tampil di .owner, dipakai .report, dll
global.owner = []                         // owner TAMBAHAN, mis. ['62812xxxxxxx'] (atau pakai .addowner / .claimowner)
global.prefix = '.'
global.sessionName = 'session'          // nama folder sesi login (jangan diubah kalau bot sudah login)
global.pairingNumber = ''                // nomor WA bot untuk pairing code, contoh '628123456789' (kosong = ditanya di console, cuma kalau belum login)
global.packname = 'vanXone </>'         // nama pack stiker
global.author = 'vanXone Bot'           // author stiker
global.footer = 'By vanXone </>'

//================= MENU & TAMPILAN =================\\
global.thumbnailvid = 'https://raw.githubusercontent.com/ManzzyGacor/Urlmanzzy/main/file_1790604438988_521.mp4'
                                         // .mp4 = tampil seperti GIF, .jpg/.png = gambar
global.music = 'https://c.termai.cc/a194/YMx.mp3'   // voice note setelah menu ('' = nonaktif)
global.channel = '120363424132521336@newsletter'     // jid channel untuk label "Diteruskan" ('' = nonaktif)
global.channeln = 'vanXone Official </>'
global.richMode = true                  // pesan bertombol/carousel. false = teks biasa
global.richHints = true                 // petunjuk "balas pesan ini dengan angka" di kartu bertombol
global.uiMode = 'rich'                  // TAMPILAN: 'text' = balasan teks biasa | 'rich' = UI kartu HTML. Ganti kapan saja lewat chat: .uimode text / .uimode rich
global.uiCopy = 'auto'                  // tombol Salin di mode rich: 'auto' (hasil berisi data) | 'all' (semua balasan) | 'off'
global.uiPlain = []                     // perintah yang tetap teks biasa, mis. ['ai', 'hash']
global.uiBotJid = '867051314767696@bot' // JID bot untuk pesan rich (sama seperti di ytPlayer)
global.uiNavButtons = false             // true = tampilkan lagi tombol native "Tap Here!" di bawah kartu menu
global.uiTapLink = false                // true = tap perintah di kartu membuka chat bot dengan perintah terisi (wa.me)

//================= KONTAK =================\\
global.ig = 'vnzgg85'
global.tele = 'vanXone'
global.saluran = 'https://whatsapp.com/channel/0029Vb7JOvhEwEjnQgO8Ui3d'
global.wagc = 'https://chat.whatsapp.com/BRM3grmmUBY3x9J4qILUpP'
// Auto join Saluran & Grup resmi dikunci (lib/autojoin.js dijaga lib/integrity.js), tidak ada pengaturannya di sini.

//================= GRUP =================\\
global.antilink = { maxWarn: 3 }        // setelah N peringatan pelanggar dikeluarkan (0 = hanya hapus + peringatan)
global.warnLimit = 3                    // batas .warn / antibadword sebelum dikeluarkan (bot harus admin)

//================= DOWNLOADER =================\\
global.downloader = {
  maxMB: 80,            // batas ukuran file
  maxImages: 10,        // batas foto/slide per permintaan
  ytQuality: '720',     // 360 / 480 / 720 / 1080
  cobalt: { url: '', apiKey: '' },   // opsional (instance cobalt milikmu)
  scriptmind: true,     // YouTube lewat scriptmind.co
  ytultra: true,        // YouTube lewat ytultra.com
  cobaltPool: true,     // cobalt komunitas (instances.cobalt.best)
  scrapers: true,       // TikTok (mobile API, snaptik) & Instagram (savefromins, instaloadr)
  ytdlp: {
    path: '',           // kosong = otomatis
    cookies: '',        // path cookies.txt (atau kirim lewat .ytcookies)
    proxy: '',          // contoh 'http://user:pass@host:port' (atau .ytdlp proxy)
    autoInstall: true,
    maxMinutes: 30
  }
}

//================= API KEY OPSIONAL (fitur hasil porting ZeroTwo) =================\\
global.apiKeys = { kyzz: 'kyzz87061175', azbry: '', siputzx: '' }   // kyzz WAJIB untuk: .brat(black/green/pink/gojo/v2/vermeil/vid*) .qc .ssweb .twitstalk. azbry = .spotifydl (jika API-nya minta kunci)
// ---- API key tambahan untuk fitur hasil porting "plugin_baruuu" (kosongkan = fitur terkait menjawab 'butuh apikey') ----
Object.assign(global.apiKeys, {
  neoxr: 'wva249cmayitsulf0nqevf',     // api.neoxr.eu   -> .attp2 .emojimix .smeme-animated .text2img3 (dan .attp/.emojitoimage/.linesticker dll)
  cuki: '',      // opsional (default bawaan 'cuki-x') -> .gita .wormgpt .starboy .watercolortext .caribug .sendngl
  firefly: '',   // firefly.maiku.my.id -> .text2img .npmstalk .ytstalk
  obscura: '',   // api.obscuraworks.org -> .nikparser
  groq: '',      // console.groq.com (gratis) -> .transkrip
  vercel: ''     // token Vercel -> .deploy (owner)
})
global.APIs = {                         // alamat dasar API (dipakai plugin baru). Ganti kalau alamat penyedia API berubah
  kyzz: 'https://api.kyzzz.xyz',
  siputzx: 'https://api.siputzx.my.id',
  azbry: 'https://api.azbry.com',
  deline: 'https://api.deline.web.id'   // .bratcewek
}

//================= PLUGIN BARU (hasil port 'plugin baru') =================\\
global.ghTokens = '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'                    // token GitHub (classic, scope: gist + repo) -> .gist .upgh/.url/.cdn .ubah
global.userGh = 'dkzrikyu181-ux'                      // username GitHub pemilik token (repo CDN: cdn1..cdn5 dibuat otomatis)
global.tgToken = '8496030929:AAE7cy3uAff5E6vD2Ht4yRWP-kTY95Y1iiM'                     // token bot Telegram (dari @BotFather) -> .sticketele
global.thumbnail = 'https://raw.githubusercontent.com/dkzrikyu181-ux/cdn3/main/uploads/4a78c9-1792556505530.jpg'                   // URL gambar thumbnail (diganti lewat .ubah thumb)
global.fotoreply = 'https://raw.githubusercontent.com/dkzrikyu181-ux/cdn3/main/uploads/4a78c9-1792556505530.jpg'                   // URL gambar reply (diganti lewat .ubah reply)
// global.downloader.loaderKey = ''     // opsional: apikey savenow/loader.to untuk .ytmp3/.ytmp4 (kosong = kunci bawaan)

//================= AI (.ai) =================\\
global.ai = {
  provider: 'openai',   // 'openai' (kompatibel OpenAI/OpenRouter/Groq) atau 'anthropic' (Claude resmi)
  url: 'https://api.openai.com/v1/chat/completions',
  apiKey: '',           // ISI DI SINI. Kosong = pakai layanan gratis (Pollinations)
  model: 'gpt-4o-mini', // untuk anthropic mis. 'claude-sonnet-5-5'
  free: { url: 'https://gen.pollinations.ai/v1/chat/completions', model: 'openai' },
  system: 'Kamu adalah vanXone, asisten WhatsApp yang ramah dan membantu. Jawab singkat, jelas, dan dalam bahasa yang dipakai pengguna.'
}

//================= LAIN-LAIN =================\\
global.weather = { name: 'Jakarta, Indonesia', lat: -6.2088, lon: 106.8456 }

//================= PESAN BOT =================\\
global.mess = {
  error: {
    fitur: 'Hah?! Eror?! 💢 Ini pasti gara-gara kamu yang aneh-aneh! Sana laporin ke Vann (6281220822639) biar dia yang urus! 😤'
  },
  only: {
    group: 'Hmph! 😤 Fitur ini cuma bisa dipake di dalam grup ya! Jangan sok asik mau pake di sini!',
    owner: 'Heh! 💢 Kamu pikir kamu siapa? Cuma *Vann* yang boleh perintah-perintah aku pake fitur ini!',
    admin: 'Sadar diri dong! 😤 Fitur ini khusus buat Admin grup aja. Kamu kan bukan siapa-siapa di sini!',
    badmin: 'Gimana aku mau kerja kalau aku nggak dijadiin Admin? 💢 Cepetan jadiin aku Admin dulu, baru aku bantuin!'
  }
}
