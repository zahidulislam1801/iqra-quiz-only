# CHANGELOG
Rule: bump APP_VERSION (index.html) as YYYY.MM.DD-N on every release; add a line here; run `bash run_all.sh` first (all PASS, no pageerror).

## 2026.11.30-4
- Backup: if the automatic download is ignored (WebView), a row offers Share / Download again / Copy text.
- New: master-only "Restore from backup file" (choose parts; only-add-missing or overwrite; code confirmation; audit entry; nothing deleted).
- BACKUP_GUIDE.md: daily automatic Firestore backup setup.
- Tests: flow_restore.

## 2026.11.30-3
- Study materials: YouTube video sharing (privacy-enhanced embed, link validated); optional folder per material; student and teacher lists grouped by folder, newest share on top. No Rules change.
- Tests: flow_mat2.

## 2026.11.30-2
- Quiz player fully follows Bangla mode (intro, rules, warnings, buttons, result, levels). Question text itself is unchanged.
- Tests: flow_player (say(), anti-cheat warning, submit error; EN+BN).

## 2026.11.30-1
- Studio: 5 dynamic dialog messages now translate to Bangla; "auto" placeholder, quiz card meta (Code/questions/min) and CSV headers follow language.
- Fixed toast showing literal "\u00B7" after deleting a quiz.
- Audit page: "Master Admin" and timestamps follow language.
- Tests: flow_studio_dlg, flow_quizdel (both delete paths, EN+BN).

## 2026.11.29-1
- Fee hold sweep: full scan once per day per device (was every 10 min); fee edits/bill creation re-check only that student (holdUser).
- Student hitting a permission-denied while held now sees the "Fee payment required" page.
- Quiz certificate signature follows the student's institution (no "Tawhid" on other institutions).
- New audit hooks: inst.edit, inst.delete, user.delete, notice.send (+ labels on the Audit page).
- Tests: flow_step3, flow_audit2 added (88+ checks).
- No Firestore Rules change.

## 2026.11.25-1
- Server-side fee lock, per-institution signature, in-app dialogs in Studio, backup, audit & error logs.

## 2026.12.01-1
- হাজিরা: শিক্ষক/প্রধান/অ্যাডমিন ক্লাস+তারিখ বেছে শুধু অনুপস্থিত/দেরিদের ট্যাপ; মাসিক রিপোর্ট; ছাত্রের "আমার হাজিরা" (নতুন কালেকশন `attendance`)।
- বছর-শেষ উত্তীর্ণকরণ (শুধু মাস্টার): প্রিভিউ, স্বয়ংক্রিয় নতুন রোল (শ্রেণির অঙ্ক+সাল+ক্রম), কনফার্মেশন কোড, লগ (`promotions`), সর্বশেষটি আনডু। দশম শ্রেণি ও ক্যাডেট ব্যাচ বাদ।
- OMR: কম আলোর সতর্কতা; রোল-পরামর্শ (নাম দেখায়, কাছাকাছি রোল বাটন)।
- ছবি: webp (পুরনো ফোনে স্বয়ংক্রিয় JPEG), একই আকারে বেশি স্পষ্ট।
- অফলাইন: Firestore স্থানীয় ক্যাশ; সাইন-আউটে পরের লোডে মুছে যায়।
- আগের: আগাম-অনুমোদিত ইমেইল, WhatsApp যোগাযোগ, Exam Code বক্স, Classic quiz লক, errLog redaction।
- **রুলস বদলাতে হবে:** `rules_additions.txt` দেখুন।

## 2026.12.01-2
- প্রতিষ্ঠান প্রধানও বছর-শেষ প্রমোশন দিতে পারেন (নিজ প্রতিষ্ঠান); আনডু পরীক্ষিত। মাস্টার সুইচে বন্ধ করা যায়।
- ছাত্র: "আমার অগ্রগতি" (পরীক্ষা তুলনা + চার্ট, দুর্বল বিষয় <৬০%, কুইজ ভুল রিভিশন — উত্তরমালা লুকানো থাকলে দেখায় না), "হোমওয়ার্ক" (নতুন `homework` কালেকশন; শিক্ষক/প্রধান/অ্যাডমিন দেন)।
- অ্যাডমিন/প্রধান: "ট্রেন্ড" (৬ মাসের ফি ধার্য বনাম আদায়, হাজিরা %)।
- মাস্টার সেটিংসে নতুন সুইচ: হাজিরা, হোমওয়ার্ক, অগ্রগতি পেজ, WhatsApp, প্রমোশন, আগাম-অনুমোদন।
- রুলস: rules_additions.txt (users create/update শাখা + teacherDir, preapprovals, attendance, promotions, homework)।

## 2026.12.01-3
- পেজিনেশন: শিক্ষার্থী/শিক্ষক তালিকা ৩০টি করে, ফলাফল তালিকা ১৫টি করে, "আরও দেখান" বাটন।

## 2026.12.01-4 / 2026.12.02-1
- সাইডবারে "টিউটরিয়াল (n/N)": ১৯টি প্র্যাকটিস পাঠ (শিক্ষক ৭, ছাত্র ৫, প্রধান ৫, অ্যাডমিন ২)। ডেমো ছাত্র/প্রশ্ন/নম্বর/ফি/প্রমোশনে প্র্যাকটিস — আসল তথ্যে কিছুই লেখে না।
- ভূমিকা-আলাদা: প্রত্যেকে শুধু নিজের টিউটরিয়াল দেখে; অ্যাডমিন ট্যাব বদলে সবার দেখে। অগ্রগতি ব্যবহারকারী-ভিত্তিক (এই ডিভাইসে)।
- স্মার্ট গাইড: হোমে "আপনার পরের ধাপ" কার্ড; হাজিরা/নম্বর/স্টুডিও/হোমওয়ার্ক/প্রমোশন ইত্যাদি পেজে "নতুন? ডেমোতে প্র্যাকটিস করুন" স্ট্রিপ; "পরে" চাপলে ১২ ঘণ্টা চুপ।
- মাস্টার সুইচে "টিউটরিয়াল ও স্মার্ট টিপ" বন্ধ করা যায়। রুলস পরিবর্তন নেই।
- অ্যাপের ভেতরের রেফারেন্স রুলস কপি আপডেট।

## 2026.12.02-2
- Spotlight app tours (all roles) + per-page tours ("Show me"), floating ? help, welcome sheet, premium Tutorial page (level ring).
- Sidebar: every item has its own icon (no duplicates).
- Quiz Studio: quick-setup presets, find-a-setting search, collapsible sections with live summaries (EN/BN).

## 2026.12.02-3
- Quiz Studio editor: Settings | Questions tabs; settings grouped in 4 plain steps (basics, what learners see, marking & fair play, printing).
- Tutorial: "Fill a sample" on every typing exercise; new paste lessons with ready-made copy blocks (Smart paste questions, pre-approve email list); new "Set up a quiz in two taps" lesson.
- English UI scanned on all 4 roles: no stray Bangla (only names, ৳, language label).

## 2026.12.03-1 (final QA)
- Fixed: OMR scanner screen crashed (`mie` not reachable); photo encoder `encImg` and helper `X` unreachable across scripts; Strict-exam preset used a wrong draft function name.
- New tests: cross-script helper check, animation check, Quiz Studio tabs/presets, tutorial paste lessons.
- Full QA: 4 roles × EN/BN × mobile/desktop, every visible button clicked (1363 clicks, 450 pop-ups): 0 JS errors, 0 clipped text, 0 page overflow.

## 2026.12.03-2
- Fixed: copy buttons (tutorial sample, error-log copy, anti-screenshot clipboard clear) threw an unhandled error when clipboard permission was denied.
- Extra checks: stricter static lint (duplicate keys, undefined names), random "monkey" test (≈4,400 random clicks/typing incl. HTML/script strings, huge text, emoji, RTL) on all roles, EN/BN, mobile/desktop: no crash, no blank page, no overflow, no script execution.

## 2026.12.04-1 (premium icons)
- Every emoji/pictograph in the UI is now drawn as a crisp stroke SVG in the same family as the sidebar icons (≈95 icons). Done by a small icon layer that converts emoji at render time; original character is kept as hidden text so copy/search/tests still work. Layout sizes unchanged (A/B measured).
- Placeholders and dropdown options lose the emoji (they cannot hold SVG).
- Chat/WhatsApp share text keeps normal emoji (it is message text, not UI).
- Debug switch: localStorage `iq_noicon=1` turns the icon layer off.

## 2026.12.04-2
- Bangla: students are now addressed as "তুমি" (করো/দেখো/তোমার…); staff keep "আপনি". Prayer/dua lines to Allah are untouched.
- Bangla and English are fully separate: system notices (result published/updated/corrected, payment received) are stored in both languages and shown in the viewer's language; payment methods, Studio aria-labels, counters/digits, "Quiz Studio"/"Smart paste" labels localised.
- Icons restyled: thinner strokes, slightly smaller, inherit text colour; stand-alone icons use the sidebar's soft tinted palette (indigo/teal/amber/maroon/blue) and big ones sit in a round tinted chip. Layout sizes unchanged (A/B check: 0 diffs).

## 2026.12.04-3
- Studio > Smart paste: new "Scan photo or PDF" button (offline OCR) — the scanner had no entry point before.
- OCR: automatic page straightening (deskew), red-pen marks removed, shadow/illumination normalised (already), answer-key column on the page (e.g. "143. গ") is read and the correct answers are pre-ticked.
- OCR/Studio status texts and labels localised in Bangla; sidebar "Quiz Studio" label localised.

## 2026.12.04-4
- Smart read (optional, free): Studio > Smart paste > "Scan photo or PDF". With a free Google Gemini key (from aistudio.google.com, stored only on the teacher's device) the photo/PDF is read the way Claude reads it (uses the app's own scan prompt), including Bangla, answer keys on the page, and ticks the correct answers. No key / quota over / no internet => offline reader (Tesseract) is used automatically.
- Optional org-wide key: config.js `IQ_CONFIG.geminiKey` (visible to anyone who opens the app; use only a free, restricted key).
- Bangla option letters (ক/খ/গ/ঘ) accepted as answers in pasted JSON.

## 2026.12.04-5
- Exams page: search, status chips (draft/published), class groups, "More" menu for secondary actions; ready-made exam templates (weekly test, monthly, etc.) fill subjects and title.
- Teacher home: "আজ কী বাকি / What's left today" card — attendance not taken, exams waiting for marks, fees due — one tap to the page.
- After publishing a result: "Message guardians" sheet with one-tap WhatsApp/SMS.
- Head: "Monthly summary" (attendance %, results published and average, fees collected/billed and who still owes).
- Tutorial progress is now saved to Firestore (collection `tutProgress/{uid}`), so it survives a phone change. **Firestore Rules changed — publish the full rules in firestore.rules.**
- Smart read: doubtful questions (AI "check") shown in yellow in the preview; skewed photos straightened before sending; if a page fails, only that page is retried.

## 2026.12.05-1
- Master settings regrouped into sections (Daily school work · Quizzes & study · Communication · Learning help). New master switches: Trends & monthly summary, Quiz Studio & links, OMR, Study files, Student questions, In-app chat, Birthday wishes (plus the existing Fees, Attendance, Homework, Progress, WhatsApp, Promotion, Pre-approved emails, Tutorial). Off = the feature, its menu item and every button that leads to it disappear for everyone; data is kept.
- Tutorial: master can give it to everyone or only to selected teachers/students (search + tick list).
- In-app chat for institution heads and the master: direct messages and group chats (live), unread badge, WhatsApp button kept; master switch "In-app chat". New collections `chats` (+`msgs`) and `chatDir`.
- Master "View as": two modes. Simulation = view-only. Real mode = what the master does is saved as the person did it (their uid/name on the record) and every write is logged in the Audit log under the master's name ("realmode.*"). Switch any time from the top bar, with a confirmation.
- **Firestore Rules changed** (chats, chatDir; master may create quiz responses/questions/edit requests on behalf of a person) — publish the full rules in firestore.rules.

## 2026.12.05-4
- Auto-demo now uses a built-in "demo school" (students, teachers, quizzes, exams, results, fees, homework, attendance, notices, files, pending approvals) wherever the real list is empty. Real data is never touched or mixed in.
- Quiz Studio chapters are fully performed (link and QR, print options, preview, building a quiz question by question, Smart paste, AI prompts); studio writes are disabled during the demo.
- Student result-card steps (View, Preview, PDF, Image, Share); search steps use demo names; finders tolerate Bangla "করুন/করো" variants.
- Tests: flow_demo_nowrite (demo writes nothing, print restored). No Rules change.

## 2026.12.05-3
- Tutorial: new "Watch the app do it" auto-demo (coded, not a recording): a cursor tours pages, types demo data, clicks every function step by step; 35 chapters for teacher, student, head and master admin; speed/pause/skip/chapters; after each chapter "Practice this lesson / Practice this page". Demo never writes real data.
- In-app pickers for dropdowns, dates and months (no phone system pop-up); fonts now inherit the app font in all controls.
- Tests: flow_demo, flow_pick. No Rules change.

## 2026.12.05-2
- Master settings: every on/off change (all switches, tutorial scope) now asks the master to fill in a captcha code first. Wrong code = refused with a new code; Cancel = nothing is saved and the switch returns to its old position.
- Firestore Rules: complete file re-issued (no further rule changes since 2026.12.05-1).

## 2026.12.05-5
- New: Appearance (sidebar) – Auto/Light/Dark theme and 4 text sizes, saved per device; mobile layout sizes unchanged.
- New: head/admin "Students at risk" page (3+ days absent in a row, falling marks, low latest result, overdue fees) with reasons, profile link and WhatsApp.
- Speed: long lists (60+ rows) show 40 at a time with "Show more".
- New: red "You are offline" bar; Firestore offline cache already keeps data.
- Push: token now stores institution + language; one service worker (sw.js); pwa/ bundle = sw.js (offline shell + push), manifest, GitHub Actions sender (inbox every 10 min, daily reminders for homework and fees). No Rules change.
- Tests: flow_risk, flow_lazy, flow_offline; pwa/scripts/send-push.test.mjs.
