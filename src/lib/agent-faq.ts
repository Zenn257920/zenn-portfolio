// Hybrid agent brain, part 1: curated FAQ answers.
//
// The chat widget checks this file FIRST. If a question matches a known
// topic — including any named project — the visitor gets an instant,
// always-correct answer with no API call. Only open-ended questions
// (opinions, comparisons, "which project…") go to /api/chat, where
// Gemini answers using AGENT_FACTS below as its only source of truth.
//
// Everything here is public-safe portfolio information: no private
// details, no credentials, no internal company data.

export type AgentMessage = {
  role: "user" | "assistant";
  content: string;
};

type Project = {
  name: string;
  pattern: RegExp;
  /** Detailed facts given to Gemini for comparisons / follow-ups. */
  facts: string;
  en: string;
  my: string;
};

const PROJECTS: Project[] = [
  {
    name: "Smart Ride",
    pattern: /smart ?ride|shared ?ride|carpool/,
    facts:
      "Smart Ride — shared-ride / carpool app, live at https://shared-ride.kaunghtetzanthar.com. Separate passenger and driver accounts (one account = one role, chosen at signup). Passengers request or join rides, drivers offer and manage rides from a dashboard. Fair-split pricing: the fare is split among riders by route segment; join/create prepay into escrow from a wallet, the driver is paid only when a ride is accepted, later joins recalculate the split and refund members whose share dropped, and there is a full refund if no driver accepts. Wallet with manual top-up and cash rides, 5% app fee on wallet rides, Leaflet maps, push notifications, PWA, English/Myanmar toggle. Tech: Next.js, React, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle, Better Auth, Firebase push, Leaflet — 11 pages and 27 API routes. Highlight: the fair-split + escrow money logic.",
    en: "Smart Ride is Kaung's shared-ride (carpool) app.\n• Separate passenger and driver accounts — passengers request/join rides, drivers offer rides and manage them from a dashboard\n• Fair-split pricing: the fare is split by route segment, prepaid into escrow, and the driver is paid only when a ride is accepted; later joins recalculate the split with refunds\n• Wallet with manual top-up, cash rides, Leaflet maps, push notifications, PWA, English/Myanmar toggle\nTech: Next.js, TypeScript, Neon PostgreSQL, Drizzle, Better Auth, Firebase, Leaflet (11 pages, 27 API routes).\nLive: https://shared-ride.kaunghtetzanthar.com",
    my: "Smart Ride က Kaung ရဲ့ shared-ride (carpool) app ပါ။\n• Passenger နဲ့ driver account သီးသန့်ခွဲထားပြီး passenger က ride တောင်း/ဝင်၊ driver က ride တင်ပြီး dashboard ကနေ စီမံတယ်\n• Fair-split pricing — လမ်းကြောင်းအပိုင်းအလိုက် ဈေးခွဲပြီး escrow ကြိုသွင်းရတယ်၊ driver လက်ခံမှ ငွေရတယ်၊ နောက်လူဝင်ရင် ဈေးပြန်တွက်ပြီး refund ပြန်ပေးတယ်\n• Wallet top-up, cash ride, Leaflet map, push notification, PWA, English/မြန်မာ ပါတယ်\nTech: Next.js, TypeScript, Neon PostgreSQL, Drizzle, Better Auth, Firebase, Leaflet။\nLive: https://shared-ride.kaunghtetzanthar.com",
  },
  {
    name: "Shoppie",
    pattern: /shoppie|clothes shop|online shop|e-?commerce shop/,
    facts:
      "Shoppie — online clothes shop, live at https://shoppie.kaunghtetzanthar.com. Guests browse/search/filter products; product detail with colour/size variants, per-variant stock and photo gallery; cart and checkout require login. Checkout supports COD, KBZPay and WavePay with private payment-proof upload for prepaid orders; flat 5,000 Ks delivery per order with Yangon/other-city ETAs and server-validated delivery zones. My Orders with status tracking, pending-only cancel, reorder, promo codes, approved customer reviews, related products and sharing, English/Myanmar toggle, PWA and Framer Motion animation. Admin dashboard: products/variants/stock, orders and statuses, payment-proof verification queue, low-stock badges, 30-day sales chart. Tech: Next.js, React, TypeScript, Tailwind CSS, Redux Toolkit for client state, TanStack Query for server state, Neon PostgreSQL, Drizzle, Better Auth, Vercel Blob uploads, shadcn/ui, Zod, Framer Motion. Highlight: a complete Myanmar e-commerce flow (COD + KBZPay/WavePay + delivery zones) with a full admin side — the best example of Kaung's e-commerce experience, and the project that uses Redux Toolkit.",
    en: "Shoppie is Kaung's online clothes shop.\n• Browse, search and filter products; colour/size variants with per-variant stock and photo gallery\n• Cart + checkout with COD, KBZPay and WavePay (private payment-proof upload for prepaid orders), flat 5,000 Ks delivery with server-validated zones\n• Order tracking, cancel, reorder, promo codes, customer reviews, English/Myanmar toggle and PWA\n• Full admin dashboard: products/stock, orders, payment-proof verification, low-stock alerts, sales chart\nTech: Next.js, TypeScript, Redux Toolkit, TanStack Query, Neon PostgreSQL, Drizzle, Better Auth, Vercel Blob, Framer Motion.\nLive: https://shoppie.kaunghtetzanthar.com",
    my: "Shoppie က Kaung ရဲ့ online အဝတ်ဆိုင် ပါ။\n• Product ရှာ/စစ်ကြည့်လို့ရပြီး colour/size variant, stock နဲ့ photo gallery ပါတယ်\n• Cart + checkout မှာ COD, KBZPay, WavePay ရပြီး prepaid ဆိုရင် payment proof တင်ရတယ်၊ ပို့ခ တစ်အော်ဒါ 5,000 Ks\n• Order tracking, cancel, reorder, promo code, review, English/မြန်မာ နဲ့ PWA ပါတယ်\n• Admin dashboard အပြည့်အစုံ — product/stock, order, proof စစ်ဆေးမှု, low-stock alert, sales chart\nTech: Next.js, TypeScript, Redux Toolkit, TanStack Query, Neon PostgreSQL, Drizzle, Better Auth, Vercel Blob, Framer Motion။\nLive: https://shoppie.kaunghtetzanthar.com",
  },
  {
    name: "We Talk",
    pattern: /we ?talk|chat app|messaging app/,
    facts:
      "We Talk — real-time chat app for friends, live at https://we-talk.kaunghtetzanthar.com. Friends-only: 1:1 DMs and group chats, no public rooms. Messages, photos and voice messages sync live, with reactions, replies, edits, typing indicators, online presence and push notifications that work when the app is closed. Email + password sign-up with Gmail OTP verification. Also packaged as an Android app with Capacitor from the same codebase. Tech: Next.js, React, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle, Better Auth, Firebase Cloud Messaging, Capacitor. Highlight: real-time sync plus closed-app push notifications.",
    en: "We Talk is Kaung's real-time chat app for friends.\n• Friends-only 1:1 DMs and group chats — no public rooms\n• Text, photo and voice messages sync live, with reactions, replies, edits, typing indicators and online presence\n• Push notifications that work even when the app is closed; email sign-up with Gmail OTP verification\n• Also an Android app via Capacitor\nTech: Next.js, TypeScript, Neon PostgreSQL, Drizzle, Better Auth, Firebase Cloud Messaging, Capacitor.\nLive: https://we-talk.kaunghtetzanthar.com",
    my: "We Talk က Kaung ရဲ့ real-time chat app ပါ။\n• သူငယ်ချင်းတွေကြားပဲ 1:1 နဲ့ group chat ရတယ်၊ public room မရှိဘူး\n• စာ၊ ဓာတ်ပုံ၊ voice message တွေ live sync ဖြစ်ပြီး reaction, reply, edit, typing indicator, online presence ပါတယ်\n• App ပိတ်ထားလည်း push notification ရတယ်၊ email + Gmail OTP နဲ့ sign-up လုပ်ရတယ်\n• Capacitor ဖြင့် Android app လည်း ရှိတယ်\nTech: Next.js, TypeScript, Neon PostgreSQL, Drizzle, Better Auth, Firebase, Capacitor။\nLive: https://we-talk.kaunghtetzanthar.com",
  },
  {
    name: "Notebook",
    pattern: /notebook|notes app|note app/,
    facts:
      "Notebook — personal notes app, live at https://notes.kaunghtetzanthar.com. Email + password accounts with per-user notes; text notes and checklist notes, tags instead of folders, fast search, pinning, 6 note colours, dark mode and English/Myanmar toggle. Draft model: a new note only becomes a database row when Done is pressed, so abandoned drafts never clutter the list. Note detail/read view with checklist toggling. Tech: Next.js, React, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle, Better Auth. Highlight: the clean draft-first editing flow and bilingual UI.",
    en: "Notebook is Kaung's personal notes app.\n• Text and checklist notes with tags, fast search, pinning and 6 note colours\n• Dark mode and English/Myanmar toggle\n• Draft model: a note is only saved when you press Done, so abandoned drafts never clutter your list\n• Per-user accounts with email + password\nTech: Next.js, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle, Better Auth.\nLive: https://notes.kaunghtetzanthar.com",
    my: "Notebook က Kaung ရဲ့ ကိုယ်ပိုင် notes app ပါ။\n• Text note နဲ့ checklist note, tag, search, pin, အရောင် ၆ မျိုး ပါတယ်\n• Dark mode နဲ့ English/မြန်မာ switch ပါတယ်\n• Draft model — Done နှိပ်မှပဲ note သိမ်းတာမို့ မပြီးတဲ့ draft တွေ list ထဲ မရှုပ်ဘူး\n• Email + password account ဖြင့် ကိုယ်ပိုင် note တွေ သီးသန့်ထားတယ်\nTech: Next.js, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle, Better Auth။\nLive: https://notes.kaunghtetzanthar.com",
  },
  {
    name: "HR Attendance",
    pattern: /hr attendance|hr system|attendance|qr check|qr attendance/,
    facts:
      "HR Attendance — QR attendance and HR management system built for real company use (no public demo link; it is a company system with login). Admin and employee roles; employee management, departments and shifts; office QR screen with a rotating code and phone-camera QR scan check-in/check-out with Asia/Yangon shift and late rules; leave requests with approve/reject; attendance dashboard, reports with CSV export, HR corrections with an audit log. Tech: Next.js full-stack (UI + API in one app), React, TypeScript, Tailwind CSS, Neon PostgreSQL, QR scanning in the browser, CI with GitHub Actions. Highlight: an end-to-end business system — auth, roles, QR flow, reporting — built and deployed for actual use.",
    en: "HR Attendance is an HR management system Kaung built for real company use.\n• Admin and employee roles, employee management, departments and shifts\n• Office QR screen with a rotating code; employees check in/out by scanning with their phone camera, with shift and late rules in Yangon time\n• Leave requests with approve/reject, attendance dashboard, reports with CSV export, corrections with audit log\nTech: Next.js full-stack (UI + API in one app), TypeScript, Tailwind CSS, Neon PostgreSQL, GitHub Actions CI.\nIt is a company system behind login, so there is no public demo link.",
    my: "HR Attendance က ကုမ္ပဏီအသုံးပြုဖို့ Kaung ဆောက်ထားတဲ့ HR management system ပါ။\n• Admin/employee role, ဝန်ထမ်းစီမံမှု, department နဲ့ shift ပါတယ်\n• Office QR screen မှာ code အလှည့်ကျ ပြောင်းပြီး ဝန်ထမ်းက ဖုန်း camera ဖြင့် scan လုပ်ပြီး check-in/out လုပ်တယ်၊ Yangon အချိန်နဲ့ late rule ပါတယ်\n• Leave တောင်း/အတည်ပြု, attendance dashboard, CSV report, correction + audit log ပါတယ်\nTech: Next.js full-stack, TypeScript, Tailwind CSS, Neon PostgreSQL, GitHub Actions CI။\nကုမ္ပဏီ system ဖြစ်ပြီး login နောက်ကွယ်မှာမို့ public demo link မရှိပါဘူး။",
  },
  {
    name: "Expense Tracker",
    pattern: /expense|myfinance|finance app|budget app/,
    facts:
      "Expense Tracker (MyFinance) — personal finance app, live at https://expense.kaunghtetzanthar.com. Dashboard with income/expense tracking by category, six-month chart, transaction search and filters, categories, loans and CSV export. Standout feature: Burmese voice entry — speak in Burmese or English and a local parser understands Burmese digits and number words (like five thousand, one lakh), categories and dates, then fills the form for review before saving. Also an Android app via Capacitor with native speech recognition. Tech: Next.js, React, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle, Better Auth, Capacitor. Highlight: Burmese voice transactions with a custom number-word parser.",
    en: "Expense Tracker (MyFinance) is Kaung's personal finance app.\n• Income/expense tracking by category, dashboard with six-month chart, search, filters, loans and CSV export\n• Standout feature: Burmese voice entry — speak in Burmese or English and it understands Burmese digits and number words (five thousand, one lakh), then fills in amount, category and date for you\n• Also an Android app via Capacitor\nTech: Next.js, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle, Better Auth, Capacitor.\nLive: https://expense.kaunghtetzanthar.com",
    my: "Expense Tracker (MyFinance) က Kaung ရဲ့ ကိုယ်ပိုင် ငွေကြေးမှတ်တဲ့ app ပါ။\n• Category အလိုက် ဝင်/ထွက် မှတ်တာ, ၆ လစာ chart, search, filter, loan, CSV export ပါတယ်\n• ထူးခြားချက်က မြန်မာအသံဖြင့် ထည့်လို့ရတာ — မြန်မာဂဏန်းနဲ့ \"ငါးထောင်\" \"တစ်သိန်း\" လို စကားလုံးတွေကို နားလည်ပြီး form ကို အလိုအလျောက် ဖြည့်ပေးတယ်\n• Capacitor ဖြင့် Android app လည်း ရှိတယ်\nTech: Next.js, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle, Better Auth, Capacitor။\nLive: https://expense.kaunghtetzanthar.com",
  },
  {
    name: "Movie Translate",
    pattern: /movie translate|movie|video translate|voiceover|subtitle/,
    facts:
      "Movie Translate — AI video translation app, live at https://movie-translate-app.vercel.app/. Upload a short Chinese video and get a Burmese AI voiceover recap plus downloadable Burmese subtitles (audio and SRT). Speech recognition (Whisper) and translation run in the browser; the Burmese voice (Microsoft Thiha/Nilar neural voices) is generated server-side. It also has an AI Video tab that turns an uploaded image plus a motion prompt into a short generated video using free AI backends. Tech: Next.js, React, TypeScript, Whisper via Transformers.js in the browser, server-side text-to-speech. Highlight: a full AI pipeline — speech-to-text, translation, Burmese neural voice — with no paid API keys.",
    en: "Movie Translate is Kaung's AI video translation app.\n• Upload a short Chinese video and get a Burmese AI voiceover recap plus downloadable Burmese subtitles (audio + SRT)\n• Speech recognition (Whisper) and translation run in the browser; the Burmese voice uses Microsoft Thiha/Nilar neural voices\n• Also an AI Video tab: image + motion prompt becomes a short generated video\nTech: Next.js, TypeScript, Whisper (Transformers.js) in the browser, server-side text-to-speech.\nLive: https://movie-translate-app.vercel.app/",
    my: "Movie Translate က Kaung ရဲ့ AI video ဘာသာပြန် app ပါ။\n• တရုတ် video အတိုတင်ရင် မြန်မာ AI voiceover recap နဲ့ download လုပ်လို့ရတဲ့ မြန်မာ subtitle (audio + SRT) ရတယ်\n• Speech recognition (Whisper) နဲ့ ဘာသာပြန်တာကို browser ထဲမှာ လုပ်ပြီး မြန်မာအသံက Microsoft Thiha/Nilar voice ပါ\n• AI Video tab လည်း ရှိတယ် — ပုံ + motion prompt ကနေ video အတို ထုတ်ပေးတယ်\nTech: Next.js, TypeScript, Whisper (Transformers.js), server-side text-to-speech။\nLive: https://movie-translate-app.vercel.app/",
  },
  {
    name: "Myanglish Keyboard",
    pattern: /myanglish|keyboard/,
    facts:
      "Myanglish Keyboard — a Windows system-wide keyboard utility (v0.2.2). Type Myanglish (Myanmar written in Latin letters) in any app and pressing Space converts it to Myanmar Unicode; the Space is consumed, so phrases join correctly, and pressing Space again gives a real space. Phrase-first converter with a custom dictionary (Add Word), toggled with Ctrl+Shift+M. Tech: .NET 8 WinForms tray app, global keyboard hook, no external packages; GitHub Actions builds the Windows exe and publishes releases. Source: https://github.com/Zenn257920/myanglish-board. Highlight: system-wide conversion in every Windows app, built outside the web stack with .NET.",
    en: "Myanglish Keyboard is Kaung's Windows keyboard utility.\n• Type Myanglish (Myanmar in Latin letters) in any app, press Space, and it converts to Myanmar Unicode — system-wide, not just in one app\n• Phrase-first converter with a custom dictionary (Add Word), toggled with Ctrl+Shift+M\nTech: .NET 8 WinForms tray app with a global keyboard hook, no external packages; GitHub Actions builds the exe.\nSource: https://github.com/Zenn257920/myanglish-board",
    my: "Myanglish Keyboard က Kaung ရဲ့ Windows keyboard utility ပါ။\n• App တိုင်းမှာ Myanglish ရိုက်ပြီး Space နှိပ်ရင် မြန်မာ Unicode အဖြစ် ပြောင်းပေးတယ် — system-wide ပါ\n• Phrase-first converter, Add Word ဖြင့် ကိုယ်ပိုင် dictionary ထည့်လို့ရပြီး Ctrl+Shift+M ဖြင့် ဖွင့်/ပိတ် လုပ်တယ်\nTech: .NET 8 WinForms tray app, global keyboard hook, external package မသုံးဘူး။\nSource: https://github.com/Zenn257920/myanglish-board",
  },
  {
    name: "Portfolio",
    pattern: /this (site|portfolio|website)|portfolio (site|website|itself)|your portfolio|his portfolio/,
    facts:
      "This portfolio — Kaung's own site, live at https://kaunghtetzanthar.com. Built with Next.js, React, TypeScript, Tailwind CSS and Framer Motion; content (profile, skills, experience, projects) lives in a Neon PostgreSQL database and is fetched live on every visit, with a fallback snapshot so the site still builds without a database. Dark mode, CV download served from the database, deployed on Vercel from GitHub. It also includes this assistant: a hybrid FAQ + Gemini AI chat widget with an animated mascot. Source: https://github.com/Zenn257920/zenn-portfolio. Highlight: live database-driven content plus the hybrid AI assistant.",
    en: "This portfolio is Kaung's own site.\n• Content (profile, skills, experience, projects) lives in a Neon PostgreSQL database and is fetched live on every visit\n• Dark mode, CV download, Framer Motion animation — and this assistant, a hybrid FAQ + Gemini AI chat widget\nTech: Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Neon PostgreSQL, deployed on Vercel.\nLive: https://kaunghtetzanthar.com",
    my: "ဒီ portfolio က Kaung ရဲ့ ကိုယ်ပိုင် site ပါ။\n• Profile, skills, experience, projects အချက်အလက်တွေကို Neon PostgreSQL database ထဲမှာ ထားပြီး ဝင်ကြည့်တိုင်း live ဆွဲပြတယ်\n• Dark mode, CV download, Framer Motion animation နဲ့ ဒီ assistant (FAQ + Gemini AI hybrid) ပါတယ်\nTech: Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Neon PostgreSQL, Vercel ပေါ်မှာ deploy လုပ်ထားတယ်။\nLive: https://kaunghtetzanthar.com",
  },
  {
    name: "Innovix insurance systems",
    pattern: /core insurance|customer care|ami|insurance system|admin panel/,
    facts:
      "Innovix Solutions experience — Kaung was a Frontend Developer Intern (3 months) then Junior Frontend Developer (3 months). He worked on the Core Insurance System, an AMI life insurance web app for managing insurance applications and data, and its Customer Care Admin Panel, where support teams look up, update and manage customer information (lists, forms and detail screens, validated forms). He built responsive interfaces with reusable components in React and TypeScript and integrated REST APIs for retrieving, submitting and managing data, including loading and error states. Internal company products, so no public demo or screenshots. Highlight: real production admin/insurance workflows in a team codebase.",
    en: "At Innovix Solutions, Kaung worked on two connected products:\n• Core Insurance System — an AMI life insurance web app for managing insurance applications and data\n• Customer Care Admin Panel — the same system's admin panel, where support teams look up and manage customer information\nHe built responsive interfaces with reusable React + TypeScript components and integrated REST APIs, first as an intern (3 months), then as a Junior Frontend Developer (3 months). They are internal company products, so there is no public demo.",
    my: "Innovix Solutions မှာ Kaung က ဆက်စပ်နေတဲ့ product နှစ်ခု လုပ်ခဲ့ပါတယ်:\n• Core Insurance System — AMI life insurance web app\n• Customer Care Admin Panel — အဲဒီ system ရဲ့ admin panel, support team က customer အချက်အလက် ကြည့်/စီမံတဲ့နေရာ\nIntern (၃ လ) ကနေ Junior Frontend Developer (၃ လ) အထိ React + TypeScript component တွေ ဆောက်ပြီး REST API တွေ ချိတ်ဆက်ခဲ့ပါတယ်။ ကုမ္ပဏီ internal product မို့ public demo မရှိပါဘူး။",
  },
];

const PROJECTS_OVERVIEW_EN = `Kaung's projects — ask about any one for full detail:
• Smart Ride — shared-ride app with fair-split fares and escrow wallet
• Shoppie — online clothes shop (COD/KBZPay/WavePay) with full admin dashboard
• We Talk — friends-only real-time chat with push notifications
• Notebook — notes + checklists with tags, dark mode, EN/မြန်မာ
• HR Attendance — QR check-in HR system built for real company use
• Expense Tracker — personal finance with Burmese voice entry
• Movie Translate — Chinese video to Burmese AI voiceover + subtitles
• Myanglish Keyboard — Windows tool converting Myanglish typing to Myanmar
• This portfolio — Next.js site with live Neon data and this AI assistant
Plus professional experience at Innovix Solutions on the Core Insurance System and Customer Care Admin Panel.`;

const PROJECTS_OVERVIEW_MY = `Kaung ရဲ့ project တွေ — တစ်ခုချင်း အသေးစိတ် မေးနိုင်ပါတယ်:
• Smart Ride — fair-split ဈေးခွဲတဲ့ shared-ride app
• Shoppie — COD/KBZPay/WavePay ရတဲ့ online အဝတ်ဆိုင် + admin dashboard
• We Talk — သူငယ်ချင်းတွေကြား real-time chat + push notification
• Notebook — tag, dark mode, EN/မြန်မာ ပါတဲ့ notes app
• HR Attendance — ကုမ္ပဏီအသုံးပြုဖို့ QR check-in HR system
• Expense Tracker — မြန်မာအသံဖြင့် ထည့်လို့ရတဲ့ ငွေကြေးမှတ် app
• Movie Translate — တရုတ် video ကို မြန်မာ AI voiceover + subtitle ပြောင်းပေးတယ်
• Myanglish Keyboard — Myanglish ရိုက်တာကို မြန်မာပြောင်းပေးတဲ့ Windows tool
• ဒီ portfolio — Neon live data နဲ့ ဒီ AI assistant ပါတဲ့ Next.js site
Innovix Solutions မှာ Core Insurance System နဲ့ Customer Care Admin Panel အတွေ့အကြုံလည်း ရှိပါတယ်။`;

// Public portfolio facts only — safe to ship to the browser, and the same
// text is given to Gemini as its system-prompt knowledge.
export const AGENT_FACTS = `
Kaung Htet Zan Thar (brand name "Zenn") is a Frontend Developer based in
Yangon, Myanmar.
Core skills: React, Next.js, TypeScript, JavaScript, Tailwind CSS,
Redux Toolkit, REST APIs, PostgreSQL. Also HTML5, CSS3, Bootstrap,
Material UI, DaisyUI, Framer Motion, Git/GitHub.
Experience: Frontend Developer Intern (3 months), then Junior Frontend
Developer (3 months) at Innovix Solutions, working on the Core Insurance
System and its Customer Care Admin Panel (detail below).
Education: B.C.Sc. student at the University of Computer Studies, Magway,
expected to graduate in February 2027.
Contact: kkaunghtetzanthar@gmail.com, phone 09-666500045.
GitHub: https://github.com/Zenn257920
CV: downloadable from this portfolio via the Download CV button (/api/cv).

PROJECTS IN DETAIL:
${PROJECTS.map((p) => `- ${p.facts}`).join("\n")}

Use these facts to explain any project completely, compare projects, and
answer feature or tech-stack questions (for example, Shoppie is the
e-commerce example and the Redux Toolkit project; Smart Ride shows
payments/escrow logic; We Talk shows real-time + push; HR Attendance
shows business-system/admin work; Expense Tracker and Movie Translate
show Burmese-language AI/voice work; Myanglish Keyboard shows .NET
desktop work).
`.trim();

const isBurmese = (text: string) => /[\u1000-\u109f]/.test(text);

// Each rule: [pattern, English answer, Burmese answer].
// Order matters — specific topics (CV, salary, a named project) come
// before general ones (projects, who) so they win the match.
const FAQ_RULES: Array<[RegExp, string, string]> = [
  [
    /\bcv\b|resume|စီဗီ/,
    "You can download Kaung's CV with the Download CV button on this portfolio (it links to /api/cv).",
    "Kaung ရဲ့ CV ကို ဒီ portfolio က Download CV ခလုတ်ကနေ ရယူနိုင်ပါတယ် (/api/cv)။",
  ],
  [
    /salary|price|cost|charge|rate|available|availability|freelance|looking for (a )?(job|work)|open to work|လစာ|ဈေး|ဘယ်လောက်|အားလား/,
    "I don't have confirmed information about salary, pricing or availability — please ask Kaung directly at kkaunghtetzanthar@gmail.com or 09-666500045.",
    "လစာ၊ ဈေးနှုန်း၊ availability အကြောင်း အတိအကျ မသိပါဘူး။ Kaung ကို kkaunghtetzanthar@gmail.com သို့မဟုတ် 09-666500045 ကနေ တိုက်ရိုက် မေးပေးပါ။",
  ],
  // Named projects — each gets its own complete answer.
  ...PROJECTS.map(
    (p): [RegExp, string, string] => [p.pattern, p.en, p.my],
  ),
  [
    /hire|contact|email|phone|reach (him|kaung)|work with (him|kaung)|ဆက်သွယ်|အလုပ်အပ်|ဖုန်း/,
    "You can reach Kaung at kkaunghtetzanthar@gmail.com or 09-666500045. He is based in Yangon, Myanmar.",
    "Kaung ကို kkaunghtetzanthar@gmail.com သို့မဟုတ် 09-666500045 ကနေ ဆက်သွယ်နိုင်ပါတယ်။ Yangon မှာ အခြေစိုက်ပါတယ်။",
  ],
  [
    /education|university|degree|graduate|study|student|တက္ကသိုလ်|ဘွဲ့|ကျောင်း/,
    "Kaung is a B.C.Sc. student at the University of Computer Studies, Magway, expected to graduate in February 2027.",
    "Kaung က University of Computer Studies, Magway မှာ B.C.Sc. တက်နေပြီး 2027 February မှာ ဘွဲ့ရဖို့ မျှော်မှန်းထားပါတယ်။",
  ],
  [
    /github|git hub/,
    "Kaung's GitHub is https://github.com/Zenn257920 — his live projects and their source code are there.",
    "Kaung ရဲ့ GitHub က https://github.com/Zenn257920 ပါ — live project တွေနဲ့ source code တွေ အဲဒီမှာ ရှိပါတယ်။",
  ],
  [
    /how old|his age|အသက်/,
    "Kaung doesn't share his age publicly here — ask him directly at kkaunghtetzanthar@gmail.com if you need it.",
    "Kaung က အသက်ကို ဒီမှာ public မပြထားပါဘူး။ လိုအပ်ရင် kkaunghtetzanthar@gmail.com ကနေ တိုက်ရိုက် မေးပေးပါ။",
  ],
  [
    /experience|work history|what did (he|kaung) do at innovix|innovix.*(do|work|role)|အတွေ့အကြုံ/,
    "Kaung started as a Frontend Developer Intern at Innovix Solutions (3 months) and continued as a Junior Frontend Developer (3 months). He built interfaces for the Core Insurance System (an AMI life insurance web app) and its Customer Care Admin Panel with React and TypeScript, integrating REST APIs. Ask about the insurance system for more detail.",
    "Kaung က Innovix Solutions မှာ Frontend Developer Intern (၃ လ) အဖြစ် စပြီး Junior Frontend Developer (၃ လ) အဖြစ် ဆက်လုပ်ခဲ့ပါတယ်။ Core Insurance System နဲ့ Customer Care Admin Panel တွေမှာ React + TypeScript ဖြင့် REST API တွေ ချိတ်ဆက် ဆောက်ခဲ့ပါတယ်။",
  ],
  [
    /skills?|tech stack|does (he|kaung) know|backend|full.?stack|\.net|ကျွမ်းကျင်/,
    "Kaung's core skills are React, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, REST APIs and PostgreSQL. He builds full-stack Next.js apps (API routes + Neon PostgreSQL), and has also built a .NET 8 Windows app (Myanglish Keyboard). He also uses Bootstrap, Material UI, DaisyUI, Framer Motion and Git/GitHub.",
    "Kaung ရဲ့ အဓိက skills တွေက React, Next.js, TypeScript, Tailwind CSS, Redux Toolkit, REST API နဲ့ PostgreSQL ပါ။ Full-stack Next.js app တွေ (API route + Neon PostgreSQL) ဆောက်ပြီး .NET 8 Windows app (Myanglish Keyboard) လည်း ဆောက်ထားပါတယ်။ Bootstrap, Material UI, DaisyUI, Framer Motion လည်း သုံးပါတယ်။",
  ],
  [
    /projects?\b|ပရောဂျက်|project တွေ/,
    PROJECTS_OVERVIEW_EN,
    PROJECTS_OVERVIEW_MY,
  ],
  [
    /where (is|are|does) (kaung|he|you)|where.*(live|based)|location|kaung.*ဘယ်မှာ|ဘယ်မှာ.*နေတာ|နေရပ်/,
    "Kaung is based in Yangon, Myanmar.",
    "Kaung က Yangon, Myanmar မှာ အခြေစိုက်ပါတယ်။",
  ],
  [
    /who (is|are) (kaung|zenn|he|you)|about (kaung|zenn|him|you|yourself)|\bkaung\b|\bzenn\b|kaung.*ဘယ်သူ|မင်း.*ဘယ်သူ/,
    "Kaung Htet Zan Thar (Zenn) is a Frontend Developer based in Yangon, Myanmar, building web apps with React, Next.js and TypeScript. He previously worked at Innovix Solutions on an insurance system and its admin panel, and has live projects including Shoppie, Smart Ride, We Talk and an HR attendance system.",
    "Kaung Htet Zan Thar (Zenn) က Yangon အခြေစိုက် Frontend Developer ပါ။ React, Next.js, TypeScript ဖြင့် web app တွေ ဆောက်ပြီး Innovix Solutions မှာ insurance system နဲ့ admin panel လုပ်ခဲ့ပါတယ်။ Shoppie, Smart Ride, We Talk, HR Attendance စတဲ့ live project တွေ ရှိပါတယ်။",
  ],
  [
    /\bhello\b|\bhi\b|\bhey\b|မင်္ဂလာ/,
    "Hello! Ask me about Kaung's skills, projects or experience — I can explain each project in detail.",
    "မင်္ဂလာပါ။ Kaung ရဲ့ skills, projects, experience အကြောင်း မေးနိုင်ပါတယ် — project တစ်ခုချင်း အသေးစိတ် ရှင်းပြပေးနိုင်ပါတယ်။",
  ],
];

/** Instant curated answer, or null when the question is open-ended. */
export function faqAnswer(question: string): string | null {
  const text = question.toLowerCase();
  // Opinion / comparison / reasoning questions are open-ended: let Gemini
  // handle them with AGENT_FACTS, even if they contain a FAQ keyword
  // like "hire" or a project name.
  if (
    /why|should (we|i)|strength|good fit|recommend|which (project|app|one)\b|compare|comparison|difference between|best (project|app|for)|\bvs\.?\b|ဘာကြောင့်|ဘယ်(project|app|ဟာ)/.test(
      text,
    )
  ) {
    return null;
  }
  const burmese = isBurmese(question);
  // "Who is <someone else>?" is off-topic for a portfolio agent — redirect
  // instead of answering about Kaung.
  const knownTopic =
    /kaung|zenn|innovix|shoppie|smart ?ride|we ?talk|notebook|attendance|expense|movie|myanglish|portfolio/.test(
      text,
    );
  if (
    !knownTopic &&
    (/who (is|are) (?!kaung\b|zenn\b|he\b|you\b)/.test(text) ||
      /where (is|are) (?!kaung\b|he\b|you\b)/.test(text))
  ) {
    return burmese
      ? "ကျွန်တော်က Kaung ရဲ့ portfolio assistant ပါ။ Kaung ရဲ့ skills, projects, experience အကြောင်းပဲ ဖြေပေးနိုင်ပါတယ်။"
      : "I'm Kaung's portfolio assistant, so I can only answer about Kaung — his skills, projects and experience. Try asking about Shoppie or Smart Ride!";
  }
  for (const [pattern, english, burmeseAnswer] of FAQ_RULES) {
    if (pattern.test(text)) return burmese ? burmeseAnswer : english;
  }
  return null;
}

/** Used when Gemini is unavailable (no key, quota, error) — never breaks. */
export function fallbackAnswer(question: string): string {
  return isBurmese(question)
    ? "ကျွန်တော်က Kaung ရဲ့ portfolio assistant ပါ။ Kaung ရဲ့ skills, projects, experience အကြောင်း မေးနိုင်ပါတယ် — project တစ်ခုချင်း (Shoppie, Smart Ride, We Talk စသည်) အသေးစိတ် ရှင်းပြပေးနိုင်ပါတယ်။"
    : "I'm Kaung's portfolio assistant, so I mainly answer about Kaung — his skills, projects and experience. Try asking about a specific project (Shoppie, Smart Ride, We Talk…), or contact him directly at kkaunghtetzanthar@gmail.com.";
}
