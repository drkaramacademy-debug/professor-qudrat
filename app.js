{
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
const uid = () => Math.random().toString(36).slice(2, 9);
const pad = n => String(n).padStart(2, '0');
const localISO = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const daysFromNow = (n, h) => { const d = new Date(); d.setDate(d.getDate() + n); d.setHours(h, 0, 0, 0); return localISO(d); };
const normPhone = p => String(p || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d]/g, '').replace(/^00/, '').replace(/^0(5\d{8})$/, '966$1').replace(/^(5\d{8})$/, '966$1');

/* ---------- contacts (real) ---------- */
const C = {
  wa: '966563033593', waShow: '+966\u200E 56\u200E 303\u200E 3593',
  email: 'drkaram.academy@gmail.com',
  waGroup: 'https://chat.whatsapp.com/CFDRomykWpREkXLCL3O8JS',
  fbPage: 'https://www.facebook.com/share/1CTXsWhdj2/',
  fbGroup: 'https://www.facebook.com/share/g/1J5iaNojoZ/',
  ig: 'https://www.instagram.com/dr.karam.academy',
  tt: 'https://www.tiktok.com/@drkaramacademy',
  yt: 'https://www.youtube.com/@Drkaram.Academy',
  tg: 'https://t.me/ahhataKamozi1970'
};

/* ---------- icons ---------- */
const I = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  play: '<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  task: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  home: '<path d="M3 11l9-8 9 8v10H3z"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  wa: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c.3 2 2.3 4.3 4.6 5l1.2-1.2 1.8.9c-.2 1.1-1.1 1.8-2.2 1.8-3.3-.3-6.4-3.4-6.7-6.7 0-1.1.7-2 1.8-2.2l.9 1.8z" fill="currentColor" stroke="none"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
  tt: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.4 5 4.6"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  tg: '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l8-6"/>',
  fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'
};
const ic = (n, c = 'icon') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

/* ---------- language ---------- */
let L = store.get('pq_lang', 'ar');
const S = {
  brand: ['بروفيسور القدرات', 'Professor Qudrat'],
  dr: ['د. كرم علي', 'Dr. Karam Ali'],
  nHome: ['الرئيسية', 'Home'], nCourses: ['الدورات', 'Courses'], nFree: ['الدورة المجانية', 'Free course'],
  nLib: ['مكتبة الشروحات', 'Free library'], nContact: ['تواصل', 'Contact'], nLogin: ['دخول الطالب', 'Student login'],
  nMy: ['حسابي', 'My account'], nAdmin: ['لوحة التحكم', 'Admin panel'],
  heroA: ['فكّر بذكاء، حلّ أسرع', 'Think smart, solve faster'],
  heroB: ['وحقّق درجة أعلى في القدرات', 'and score higher on the Qudrat test'],
  heroLead: ['دورة «أسرار الحل السريع» مع د. كرم علي <span class="hl">مجانية</span> وعلى Zoom. أنشئ حسابك وسجّل فيها الآن.',
             'The “Fast-Solving Secrets” course with Dr. Karam Ali is <span class="hl">free</span> and live on Zoom. Register with your phone number and join the WhatsApp group.'],
  ctaFree: ['سجّل في الدورة المجانية', 'Join the free course'], ctaWa: ['مجموعة واتساب', 'WhatsApp group'],
  qqTitle: ['جرّب سؤالاً سريعاً', 'Try a quick question'], qqStem: ['قارن بين: القيمة الأولى ٧/٨ و القيمة الثانية ٦/٧', 'Compare: Quantity A is 7/8, Quantity B is 6/7'],
  qqA: ['الأولى أكبر', 'A is greater'], qqB: ['الثانية أكبر', 'B is greater'], qqC: ['متساويتان', 'Equal'], qqD: ['المعطيات غير كافية', 'Cannot be determined'],
  qqRight: ['صح! ', 'Correct! '], qqWrong: ['اقتربت! الإجابة: الأولى أكبر. ', 'Close! The answer is A. '],
  qqSecret: ['السر: <span class="frac"><i>٧</i><i>٨</i></span> = ١ − <span class="frac"><i>١</i><i>٨</i></span> ، و <span class="frac"><i>٦</i><i>٧</i></span> = ١ − <span class="frac"><i>١</i><i>٧</i></span> . الكسر الذي ينقصه أقل هو الأكبر، و <span class="frac"><i>١</i><i>٨</i></span> أصغر من <span class="frac"><i>١</i><i>٧</i></span> . دون أي عملية ضرب.',
             'The secret: <span class="frac"><i>7</i><i>8</i></span> = 1 − <span class="frac"><i>1</i><i>8</i></span> and <span class="frac"><i>6</i><i>7</i></span> = 1 − <span class="frac"><i>1</i><i>7</i></span> . The one missing less is bigger, and <span class="frac"><i>1</i><i>8</i></span> &lt; <span class="frac"><i>1</i><i>7</i></span> . No multiplication needed.'],
  qqMore: ['أسرار مثل هذه في الدورة المجانية', 'More secrets like this in the free course'],
  qqTime: ['انتهى الوقت، لكن جرّب مرة أخرى', 'Time is up, but try anyway'],
  sec: ['ث', 's'],
  pathsT: ['اختر طريقك', 'Choose your path'], pathsP: ['ابدأ بالدورة المجانية، ثم التأسيس إذا كنت تحتاج إلى البناء من الصفر.', 'Start free, then build up with the foundation track if you need to.'],
  free: ['مجانية', 'Free'], soon: ['قريباً', 'Soon'], priceSoon: ['السعر يُعلن قريباً', 'Price announced soon'],
  kfree: ['الدورة المجانية', 'Free course'], kfoundation: ['تأسيس', 'Foundation'], kextra: ['دورة إضافية', 'Extra course'], kenglish: ['GAT', 'In English'],
  details: ['التفاصيل', 'Details'], register: ['سجّل الآن', 'Register now'], book: ['احجز مكانك', 'Reserve'],
  tentative: ['دورة مبدئية، تُؤكَّد تفاصيلها قريباً', 'Tentative course, details to be confirmed'],
  dashT: ['كل شيء في حسابك', 'Everything in one account'],
  dashP: ['الدروس المسجلة بالتقدم، حصص Zoom بمواعيدها، الواجبات بالدرجات والملاحظات، والاختبارات بعدّاد.', 'Recorded lessons with progress, Zoom sessions on schedule, graded homework with notes, and timed quizzes.'],
  demo: ['مثال توضيحي', 'Illustrative example'],
  stepsT: ['كيف تبدأ؟', 'How to start'],
  st1: ['أنشئ حسابك', 'Create your account'], st1p: ['بالاسم والبريد الإلكتروني ورقم الجوال، ويصبح حسابك جاهزاً خلال دقيقة.', 'Name, email and mobile number, and your account is ready in a minute.'],
  st2: ['اختر دورتك', 'Pick your course'], st2p: ['تأسيس، أو GAT، أو مراجعة.. ما يناسب مستواك.', 'Foundation, Qudrat in English or review, whatever fits your level.'],
  st3: ['ذاكر وتابع مستواك', 'Study and track your level'], st3p: ['دروس مسجلة وحصص مباشرة وواجبات واختبارات، وكل المواعيد والروابط داخل صفحة دورتك.', 'Recorded lessons, live sessions, homework and quizzes, with every schedule and link on your course page.'],
  st4: ['نتابع تقدّمك ونطوّرك', 'We track and grow your progress'], st4p: ['نتابع أداءك في الواجبات والاختبارات، ونقترح لك خطة واضحة للتطوير.', 'We follow your homework and quiz results and suggest a clear plan to improve.'],
  aboutT: ['د. كرم علي', 'Dr. Karam Ali'],
  aboutP: ['مؤسس «بروفيسور القدرات». الفكرة بسيطة: أن تفهم السؤال جيداً، ثم تعرف أقصر طريق للحل. لذلك كانت أول دورة مجانية بعنوان «أسرار الحل السريع».',
           'Founder of Professor Qudrat. The idea is simple: understand the question properly, then find the shortest way to the answer. That is why the first course is free: “Fast-Solving Secrets”.'],
  aboutQ: ['القسم الكمي', 'Quantitative section'],
  faqT: ['أسئلة شائعة', 'Questions'],
  contactT: ['تواصل معنا', 'Get in touch'], contactP: ['يسعدنا الرد على أسئلتك واستفساراتك.', 'We are happy to answer your questions.'],
  waDr: ['واتساب د. كرم', 'WhatsApp Dr. Karam'], email: ['البريد', 'Email'], waGrp: ['مجموعة واتساب', 'WhatsApp group'],
  fbP: ['صفحة فيسبوك', 'Facebook page'], fbG: ['مجموعة فيسبوك', 'Facebook group'], ig: ['إنستغرام', 'Instagram'], tt: ['تيك توك', 'TikTok'], yt: ['يوتيوب', 'YouTube'], tg: ['تيليجرام', 'Telegram'],
  rights: ['جميع الحقوق محفوظة', 'All rights reserved'],
  coursesT: ['الدورات', 'Courses'], coursesP: ['الدورة المجانية متاحة الآن، والباقي يُعلن قريباً.', 'The free course is open now; the rest will be announced soon.'],
  freeName: ['أسرار الحل السريع', 'Fast-Solving Secrets'],
  regT: ['سجّل في الدورة', 'Register for the course'], name: ['الاسم', 'Name'], phone: ['رقم الجوال', 'Phone number'], emailOpt: ['البريد (اختياري)', 'Email (optional)'],
  regOk: ['تم تسجيلك! ستجد المواعيد وروابط الحصص في حسابك داخل الدورة.', 'You are registered! Schedules and session links are in your account, inside the course.'],
  joinGrp: ['انضم إلى مجموعة واتساب', 'Join the WhatsApp group'],
  phoneBad: ['أدخل رقم جوال صحيحاً', 'Enter a valid phone number'],
  libT: ['مكتبة الشروحات المجانية', 'Free explanations library'], libP: ['شروحات مجانية دون حساب. تُضاف الفيديوهات قريباً.', 'Free explanations, no account needed. Videos are coming soon.'],
  libSoon: ['تُضاف قريباً', 'Coming soon'], libNames: ['أسماء الأقسام مقترحة وتحتاج إلى تأكيد', 'Section names are proposed and pending confirmation'],
  secs: [['الحساب', 'الجبر', 'الهندسة', 'الإحصاء'], ['Arithmetic', 'Algebra', 'Geometry', 'Statistics']],
  loginT: ['دخول الطالب', 'Student login'], loginP: ['سجّل الدخول برقم جوالك. في النسخة النهائية يصلك رمز تحقق.', 'Sign in with your phone. The final version sends a verification code.'],
  enter: ['دخول', 'Sign in'], logout: ['خروج', 'Sign out'],
  hi: ['أهلاً', 'Hi'],
  tOverview: ['الرئيسية', 'Overview'], tLessons: ['الدروس المسجلة', 'Recorded lessons'], tLive: ['الحصص المباشرة', 'Live sessions'],
  tHw: ['الواجبات', 'Homework'], tQuiz: ['الاختبارات', 'Quizzes'], tRes: ['نقاط الضعف', 'Weak spots'],
  progress: ['التقدم', 'Progress'], min: ['دقيقة', 'min'], markDone: ['أنهيته', 'Mark done'], done: ['تم', 'Done'],
  videoSoon: ['يُرفع الفيديو من لوحة التحكم', 'Video is uploaded from the admin panel'],
  openVideo: ['افتح الفيديو', 'Open video'],
  zoomSoon: ['يظهر رابط Zoom هنا قبل الحصة بـ ١٥ دقيقة', 'The Zoom link appears here 15 minutes before'],
  joinZoom: ['ادخل الحصة على Zoom', 'Join on Zoom'], booked: ['محجوز', 'Reserved'], bookIt: ['احجز', 'Reserve'],
  noLink: ['لم يُضف المعلم الرابط بعد', 'The teacher has not added the link yet'],
  submit: ['سلّم', 'Submit'], yourAns: ['إجابتك (نص)', 'Your answer (text)'], attach: ['أرفق صورة أو ملف', 'Attach an image or file'],
  submitted: ['تم التسليم', 'Submitted'], waitingGrade: ['في انتظار التصحيح', 'Awaiting grading'], grade: ['الدرجة', 'Grade'], note: ['ملاحظة المعلم', 'Teacher note'],
  due: ['التسليم', 'Due'],
  quizStart: ['ابدأ الاختبار', 'Start quiz'], quizRule: ['محاولة واحدة لكل رقم جوال. يبدأ العدّاد عند الضغط، وتُحفظ إجاباتك أثناء الحل.', 'One attempt per phone number. The timer starts when you press start, and your answers are saved as you go.'],
  timeLeft: ['الوقت المتبقي', 'Time left'], finish: ['سلّم الاختبار', 'Submit quiz'], saved: ['تم الحفظ', 'Saved'],
  score: ['نتيجتك', 'Your score'], explain: ['الشرح', 'Explanation'], correctIs: ['الإجابة الصحيحة', 'Correct answer'],
  questions: ['سؤال', 'questions'], minutes: ['دقائق', 'minutes'],
  sampleQuiz: ['اختبار تجريبي', 'Sample quiz'],
  checkoutT: ['إتمام الاشتراك', 'Checkout'], payLocked: ['الدفع الإلكتروني بالريال يُفعّل قريباً', 'Online payment in SAR is coming soon'],
  payLockedP: ['الدفع الإلكتروني متاح قريباً. للحجز تواصل معنا عبر واتساب.', 'Online payment is coming soon. To reserve, contact us on WhatsApp.'],
  payBtn: ['ادفع الآن', 'Pay now'], orderSum: ['ملخص الطلب', 'Order summary'], total: ['الإجمالي', 'Total'],
  reserveWa: ['احجز عبر واتساب', 'Reserve on WhatsApp'],
  adminT: ['لوحة التحكم', 'Admin panel'], adminNote: ['معاينة: تُحفظ التعديلات في هذا المتصفح فقط. في النسخة النهائية تُحفظ على الخادم وتظهر لجميع الطلاب.', 'Preview: changes are saved in this browser only. The final version saves to the server for all students.'],
  save: ['حفظ', 'Save'], add: ['إضافة', 'Add'], del: ['حذف', 'Delete'], edit: ['تعديل', 'Edit'], reset: ['استعادة البيانات الأصلية', 'Reset demo data'],
  aCourses: ['الدورات والأسعار', 'Courses & prices'], aLessons: ['الدروس المسجلة', 'Recorded lessons'], aSessions: ['مواعيد الحصص وروابط Zoom', 'Sessions & Zoom links'],
  aHw: ['الواجبات والتسليمات', 'Homework & submissions'], aVideos: ['مكتبة الشروحات (يوتيوب)', 'Library (YouTube)'], aEditors: ['المحررون والمساعدون', 'Editors & assistants'], aQuiz: ['الاختبارات', 'Quizzes'], aRegs: ['المسجلون', 'Registrations'], aPay: ['الدفع', 'Payments'],
  title: ['العنوان', 'Title'], type: ['النوع', 'Type'], price: ['السعر (ريال)', 'Price (SAR)'], status: ['الحالة', 'Status'],
  sOpen: ['مفتوحة', 'Open'], sSoon: ['قريباً', 'Soon'], sHidden: ['مخفية', 'Hidden'],
  course: ['الدورة', 'Course'], when: ['الموعد', 'Date & time'], zoom: ['رابط Zoom', 'Zoom link'], videoLink: ['رابط الفيديو', 'Video link'],
  desc: ['الوصف', 'Description'], student: ['الطالب', 'Student'], answer: ['الإجابة', 'Answer'], file: ['ملف', 'File'],
  duration: ['المدة بالدقائق', 'Duration (minutes)'], stem: ['نص السؤال', 'Question'], opt: ['اختيار', 'Option'], correct: ['الصحيح', 'Correct'],
  attempts: ['المحاولات', 'Attempts'], allowRetry: ['اسمح بمحاولة ثانية', 'Allow retry'],
  none: ['لا يوجد بعد', 'Nothing yet'], date: ['التاريخ', 'Date'],
  gwT: ['بوابة الدفع', 'Payment gateway'], gwP: ['الواجهة جاهزة ومقفلة حتى تحديد البوابة (مدى، Apple Pay، البطاقات بالريال).', 'The checkout is ready and locked until you choose a gateway (mada, Apple Pay, cards in SAR).'],
  gwNone: ['لم تُحدد بعد', 'Not chosen yet'],
  resetQ: ['هل أنت متأكد؟ ستُحذف جميع التعديلات في المعاينة.', 'Sure? This clears all preview changes.'], yes: ['نعم', 'Yes'], cancel: ['إلغاء', 'Cancel'],
  enterAdmin: ['دخول المعلم (معاينة)', 'Teacher sign-in (preview)'],
  back: ['رجوع', 'Back'], lessonsN: ['درس', 'lessons'],
  freeWhat: ['ماذا ستتعلم؟', 'What you will learn'],
  freeList: [['التجريب: جرّب الخيارات بدلاً من الحل الطويل', 'الاستبعاد: احذف الخيارات الخاطئة بسرعة', 'الرسم: ارسم المسألة لترى الحل', 'وغيرها.. ٨ مهارات للحل السريع في ٩ حصص'],
             ['Plugging in: test the choices instead of long solving', 'Elimination: drop wrong choices fast', 'Drawing: sketch the problem to see the answer', 'And more: 8 fast-solving skills in 9 sessions']],
  freeTopicsNote: ['كل ثلاثاء وسبت، الساعة ٨ مساءً بتوقيت السعودية.', 'Every Tuesday and Saturday, 8 PM Saudi time.'],
  onZoom: ['على Zoom', 'On Zoom'], noAccount: ['دون حساب', 'No account needed'],
  menu: ['القائمة', 'Menu'], theme: ['الوضع الفاتح أو الغامق', 'Light or dark mode'], lang: ['English', 'العربية'],
  resultsNote: ['الأرقام هنا مثال توضيحي لشكل اللوحة، وليست نتائج حقيقية.', 'These numbers illustrate the layout; they are not real results.'],
  avg: ['متوسط الدرجات', 'Average score'], attend: ['الحضور', 'Attendance'], hwDone: ['واجبات مسلّمة', 'Homework submitted'],
  upcoming: ['الحصة القادمة', 'Next session'], continueL: ['أكمل من حيث توقفت', 'Continue where you left off'],
  copied: ['تم النسخ', 'Copied'], savedOk: ['تم الحفظ', 'Saved'],
  needLogin: ['سجّل الدخول أولاً لتتمكن من الحجز', 'Sign in first to reserve']
};
const t = k => (S[k] ? S[k][L === 'ar' ? 0 : 1] : k);
const tr = o => (o && typeof o === 'object' ? (o[L] || o.ar || '') : (o || ''));

/* ---------- data ---------- */
const DB_KEY = 'pq_db_v1';
const defaults = () => ({
  courses: [
    { id: 'secrets', kind: 'free', status: 'open', price: '', group: 'https://chat.whatsapp.com/Er9yckdG18I3xRpFGGsK3l', title: { ar: 'أسرار الحل السريع', en: 'Fast-Solving Secrets' },
      desc: { ar: 'دورة مجانية مباشرة على Zoom مع د. كرم علي في القسم الكمي، تتعلّم فيها طرق الحل السريع مثل التجريب والاستبعاد والرسم وغيرها، لتحل أسرع وتوفّر وقتك في اختبار القدرات.', en: 'A free live Zoom course with Dr. Karam Ali on the quantitative section: fast-solving methods like plugging in, elimination, drawing and more, so you solve faster and save time on the Qudrat test.' } },
    { id: 'found-1', kind: 'foundation', status: 'soon', price: '', title: { ar: 'تأسيس الكمي: المستوى الأول', en: 'Quant Foundation: Level 1' },
      desc: { ar: 'لمن يبدأ من الصفر: الأعداد والكسور والنسبة والعمليات الأساسية.', en: 'For beginners: numbers, fractions, ratios and core operations.' } },
    { id: 'found-2', kind: 'foundation', status: 'soon', price: '', title: { ar: 'تأسيس الكمي: المستوى الثاني', en: 'Quant Foundation: Level 2' },
      desc: { ar: 'استكمال التأسيس: المعادلات والأشكال الهندسية وقراءة الجداول.', en: 'Continuing the foundation: equations, geometry and reading tables.' } },
    { id: 'en-qudrat', kind: 'english', status: 'soon', price: '', title: { ar: 'GAT', en: 'Qudrat in English' },
      desc: { ar: 'شرح القسم الكمي في اختبار GAT.', en: 'The quantitative section taught in English, for students taking the test in English.' } },
    { id: 'review', kind: 'extra', status: 'soon', price: '', title: { ar: 'مراجعة مكثفة قبل الاختبار', en: 'Intensive pre-test review' },
      desc: { ar: 'مراجعة سريعة لأهم الأفكار قبل موعد اختبارك.', en: 'A fast review of the key ideas before your test date.' } },
    { id: 'drill', kind: 'extra', status: 'soon', price: '', title: { ar: 'تدريب على نماذج الاختبار', en: 'Practice on test-style questions' },
      desc: { ar: 'حل نماذج بنفس شكل الاختبار مع شرح كل سؤال.', en: 'Solve test-style sets with every question explained.' } }
  ],
  lessons: [
    { id: 'l1', course: 'secrets', min: 0, video: '', title: { ar: 'الحصة ١: مقدمة الدورة', en: 'Session 1: Course introduction' } },
    { id: 'l2', course: 'secrets', min: 0, video: '', title: { ar: 'الحصة ٢: مهارة التجريب', en: 'Session 2: Plugging in' }, sub: { ar: 'عوّض الاختيارات بدل الحل', en: 'Test the choices instead of solving' },
      files: [{ k: 'map', href: 'img/maps/s2-tajreeb.webp' }, { k: 'pdf', href: 'files/s2-tajreeb.pdf' }, { k: 'hw', href: 'https://script.google.com/macros/s/AKfycbzG5vCzMQkjTfMZDIcINLQ4iJMXDweY_ULNLqG2KYPYqcDtcLUuizs1MW7n9Ew51wX2/exec?p=hw' }, { k: 'exam', href: 'https://script.google.com/macros/s/AKfycbzG5vCzMQkjTfMZDIcINLQ4iJMXDweY_ULNLqG2KYPYqcDtcLUuizs1MW7n9Ew51wX2/exec' }] },
    { id: 'l3', course: 'secrets', min: 0, video: '', title: { ar: 'الحصة ٣: مهارة الاستبعاد', en: 'Session 3: Elimination' }, sub: { ar: 'احذف المستحيل يبقَ الصحيح', en: 'Drop the impossible, the right one remains' },
      files: [{ k: 'map', href: 'img/maps/s3-istibaad.webp' }, { k: 'pdf', href: 'files/s3-istibaad.pdf' }, { k: 'exam', href: 'https://script.google.com/macros/s/AKfycbzG5vCzMQkjTfMZDIcINLQ4iJMXDweY_ULNLqG2KYPYqcDtcLUuizs1MW7n9Ew51wX2/exec?p=q2' }] },
    { id: 'l4', course: 'secrets', min: 0, video: '', title: { ar: 'الحصة ٤: مهارة الرسم', en: 'Session 4: Drawing' }, sub: { ar: 'ارسم قبل أن تحسب', en: 'Draw before you calculate' },
      files: [{ k: 'pdf', href: 'files/s4-rasm.pdf' }] }
  ],
  sessions: [
    { id: 's1', course: 'secrets', when: '2026-12-01T20:00', zoom: '', title: { ar: 'الحصة ١: مقدمة الدورة', en: 'Session 1: Course introduction' } },
    { id: 's2', course: 'secrets', when: '2026-12-05T20:00', zoom: '', title: { ar: 'الحصة ٢: المهارة ١: التجريب', en: 'Session 2: Skill 1: Plugging in' } },
    { id: 's3', course: 'secrets', when: '2026-12-08T20:00', zoom: '', title: { ar: 'الحصة ٣: المهارة ٢: الاستبعاد', en: 'Session 3: Skill 2: Elimination' } },
    { id: 's4', course: 'secrets', when: '2026-12-12T20:00', zoom: '', title: { ar: 'الحصة ٤: المهارة ٣: الرسم', en: 'Session 4: Skill 3: Drawing' } },
    { id: 's5', course: 'secrets', when: '2026-12-15T20:00', zoom: '', title: { ar: 'الحصة ٥: المهارة ٤', en: 'Session 5: Skill 4' } },
    { id: 's6', course: 'secrets', when: '2026-12-19T20:00', zoom: '', title: { ar: 'الحصة ٦: المهارة ٥', en: 'Session 6: Skill 5' } },
    { id: 's7', course: 'secrets', when: '2026-12-22T20:00', zoom: '', title: { ar: 'الحصة ٧: المهارة ٦', en: 'Session 7: Skill 6' } },
    { id: 's8', course: 'secrets', when: '2026-12-26T20:00', zoom: '', title: { ar: 'الحصة ٨: المهارة ٧', en: 'Session 8: Skill 7' } },
    { id: 's9', course: 'secrets', when: '2026-12-29T20:00', zoom: '', title: { ar: 'الحصة ٩: المهارة ٨', en: 'Session 9: Skill 8' } }
  ],
  homework: [
    { id: 'h1', course: 'secrets', due: '2026-12-08T20:00', title: { ar: 'واجب الحصة ٢: التجريب (١٧ سؤالاً)', en: 'Session 2 homework: Plugging in (17 questions)' },
      link: 'https://script.google.com/macros/s/AKfycbzG5vCzMQkjTfMZDIcINLQ4iJMXDweY_ULNLqG2KYPYqcDtcLUuizs1MW7n9Ew51wX2/exec?p=hw', body: { ar: 'واجب تفاعلي من ١٧ سؤالاً على مهارة التجريب.', en: 'Interactive homework: 17 questions on plugging in.' } }
  ],
  exams: [
    { id: 'e1', course: 'secrets', q: 10, min: 10, link: 'https://script.google.com/macros/s/AKfycbzG5vCzMQkjTfMZDIcINLQ4iJMXDweY_ULNLqG2KYPYqcDtcLUuizs1MW7n9Ew51wX2/exec', title: { ar: 'اختبار ١: التجريب', en: 'Quiz 1: Plugging in' } },
    { id: 'e2', course: 'secrets', q: 10, min: 10, link: 'https://script.google.com/macros/s/AKfycbzG5vCzMQkjTfMZDIcINLQ4iJMXDweY_ULNLqG2KYPYqcDtcLUuizs1MW7n9Ew51wX2/exec?p=q2', title: { ar: 'اختبار ٢: الاستبعاد', en: 'Quiz 2: Elimination' } }
  ],
  quiz: {
    id: 'q1', minutes: 10, title: { ar: 'اختبار تجريبي: أسرار الحل السريع', en: 'Sample quiz: Fast-Solving Secrets' },
    questions: [
      { id: 'a', stem: 'إذا كان ٣س + ٥ = ٢٠، فما قيمة س؟', opts: ['٣', '٥', '٦', '١٥'], c: 1, ex: '٣س = ٢٠ − ٥ = ١٥، إذن س = ١٥ ÷ ٣ = ٥. أو جرّب الخيارات: ٣×٥+٥ = ٢٠.' },
      { id: 'b', stem: 'كم يساوي ٢٥٪ من ٢٤٠؟', opts: ['٤٨', '٥٠', '٦٠', '٨٠'], c: 2, ex: '٢٥٪ تعني الربع. ربع ٢٤٠ = ٦٠.' },
      { id: 'c', stem: 'سيارة تقطع ١٨٠ كم في ٣ ساعات. كم تقطع في ٥ ساعات بنفس السرعة؟', opts: ['٢٧٠', '٣٠٠', '٣٢٠', '٣٦٠'], c: 1, ex: 'في الساعة ٦٠ كم، إذن في ٥ ساعات ٣٠٠ كم.' },
      { id: 'd', stem: 'مربع محيطه ٣٦ سم. كم مساحته؟', opts: ['٣٦ سم²', '٧٢ سم²', '٨١ سم²', '١٤٤ سم²'], c: 2, ex: 'الضلع = ٣٦ ÷ ٤ = ٩، والمساحة = ٩ × ٩ = ٨١.' },
      { id: 'e', stem: 'متوسط ٤ أعداد يساوي ١٥. أُضيف عدد خامس فصار المتوسط ١٦. ما العدد المضاف؟', opts: ['١٦', '١٨', '٢٠', '٢٤'], c: 2, ex: 'المجموع الأول ٤×١٥ = ٦٠، والجديد ٥×١٦ = ٨٠، والفرق ٢٠. اختصار: العدد = المتوسط الجديد + ٤×(الزيادة) = ١٦ + ٤ = ٢٠.' }
    ]
  },
  videos: [], editors: [{ name: 'د. كرم علي', phone: '966563033593' }],
  regs: [], subs: [], attempts: {}, progress: {}, bookings: {}, accounts: [],
  pay: { gateway: '', methods: ['mada', 'applepay', 'cards'] }
});
let db = store.get(DB_KEY, null);
const course = id => db.courses.find(c => c.id === id);
if (!db || !db.courses) { db = defaults(); store.set(DB_KEY, db); }
{ const d0 = defaults();
  if (!db.realSecrets4) { db.exams = d0.exams; { const c0 = course('secrets'); if (c0) c0.group = d0.courses[0].group; } ['lessons', 'sessions', 'homework'].forEach(k => { db[k] = db[k].filter(x => x.course !== 'secrets').concat(d0[k]); }); const cs = course('secrets'); if (cs) cs.desc = d0.courses[0].desc; db.realSecrets4 = true; store.set(DB_KEY, db); }
  if (!db.videos) db.videos = []; if (!db.editors) db.editors = d0.editors; if (!db.accounts) db.accounts = [];
  if (!course('en-qudrat')) db.courses.splice(3, 0, d0.courses.find(c => c.id === 'en-qudrat'));
  store.set(DB_KEY, db); }
const CL = { on: false, editor: false, sb: null, last: {}, timer: 0 };
const save = () => { const ok = store.set(DB_KEY, db); if (CL.on) { clearTimeout(CL.timer); CL.timer = setTimeout(cloudPush, 350); } return ok || CL.on; };
let user = store.get('pq_user', null);
const isEditor = () => !!(user && (CL.on ? CL.editor : db.editors.some(e => e.phone === user.phone)));
const TOPIC = { a: ['المعادلات', 'Equations'], b: ['النسبة المئوية', 'Percentages'], c: ['التناسب', 'Proportion'], d: ['الهندسة', 'Geometry'], e: ['المتوسط الحسابي', 'Mean'] };

/* ---------- theme ---------- */
const root = document.documentElement;
const setTheme = th => { if (th) root.dataset.theme = th; else delete root.dataset.theme; store.set('pq_theme', th || ''); };
setTheme(store.get('pq_theme', ''));
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;

/* ---------- formatting ---------- */
const fmtDate = s => {
  const d = new Date(s); if (isNaN(d)) return esc(s);
  return new Intl.DateTimeFormat(L === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true }).format(d);
};
const priceText = c => c.kind === 'free' ? `<span class="pill free">${t('free')}</span>` : (c.price ? `<span class="price">${esc(c.price)} ${L === 'ar' ? 'ريال' : 'SAR'}</span>` : `<span class="pill soon">${t('priceSoon')}</span>`);

/* ---------- toast & dialog ---------- */
let toastT;
const toast = m => { const el = $('#toast'); el.textContent = m; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600); };

/* ---------- header / footer ---------- */
const A = (ar, en) => (L === 'ar' ? ar : en);
const NAV = [['home', 'nHome'], ['courses', 'nCourses'], ['library', 'nLib'], ['contact', 'nContact']];
function renderChrome(route) {
  root.lang = L; root.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.title = t('brand');
  const acct = user ? (isEditor() ? '#admin' : '#student') : '#login', acctT = user ? (isEditor() ? t('nAdmin') : t('nMy')) : A('تسجيل دخول', 'Log in');
  $('#top').innerHTML = `<div class="wrap"><div class="bar">
    <a class="logo" href="#home" aria-label="${t('brand')}"><img class="lt" src="img/logo-h-color.svg" alt="${t('brand')}"><img class="dk" src="img/logo-h-reversed.svg" alt=""></a>
    <nav class="main" id="nav">${NAV.map(([r, k]) => `<a href="#${r}" class="${route === r ? 'on' : ''}">${t(k)}</a>`).join('')}<a class="m-only" href="${acct}">${acctT}</a>${user ? '' : `<a class="m-only" href="#signup">${A('إنشاء حساب', 'Sign up')}</a>`}<a class="m-only" href="${C.yt}" target="_blank" rel="noopener">${A('قناة يوتيوب', 'YouTube channel')}</a></nav>
    <div class="tools">
      <button class="iconbtn menu-btn" id="menuBtn" aria-label="${t('menu')}" aria-expanded="false">${ic('menu')}</button>
      <button class="btn ghost sm" id="langBtn" lang="${L === 'ar' ? 'en' : 'ar'}">${t('lang')}</button>
      <button class="iconbtn" id="themeBtn" aria-label="${t('theme')}">${ic(isDark() ? 'sun' : 'moon')}</button>
      <a class="iconbtn yt-top" href="${C.yt}" target="_blank" rel="noopener" aria-label="YouTube">${ic('yt')}</a>
      ${user ? `<a class="btn sm blue login" href="${acct}">${acctT}</a>` : `<a class="btn sm ghost login" href="#login">${acctT}</a><a class="btn sm login" href="#signup">${A('إنشاء حساب', 'Sign up')}</a>`}
    </div></div></div>`;
  $('#foot').innerHTML = `<div class="wrap"><div class="cols">
    <div><img src="img/logo-h-reversed.svg" alt="${t('brand')}" style="height:58px;margin-bottom:14px"><p>${t('heroA')}${A('، ', ', ')}${t('heroB')}.</p></div>
    <div><h4>${t('nCourses')}</h4><a href="#free">${t('freeName')}</a>${db.courses.filter(c => c.kind === 'foundation' && c.status !== 'hidden').map(c => `<a href="#course-${esc(c.id)}">${esc(tr(c.title))}</a>`).join('')}<a href="#library">${t('nLib')}</a></div>
    <div><h4>${t('nContact')}</h4><a href="https://wa.me/${C.wa}"><span dir="ltr">${C.waShow}</span></a><a class="lat" href="mailto:${C.email}">${C.email}</a><a href="${C.waGroup}">${t('waGrp')}</a><a href="${C.tg}">${t('tg')}</a></div>
    <div><h4>${t('brand')}</h4><a href="#login">${A('تسجيل دخول', 'Log in')}</a><a href="#signup">${A('إنشاء حساب', 'Sign up')}</a><a href="${C.yt}" target="_blank" rel="noopener">${t('yt')}</a><a href="#privacy">${A('سياسة الخصوصية', 'Privacy Policy')}</a><a href="#terms">${A('الشروط والأحكام', 'Terms and Conditions')}</a></div>
  </div><div class="copy">© ${new Date().getFullYear()} ${t('brand')} · ${t('dr')} · ${t('rights')}</div></div>`;
}

/* ---------- views ---------- */
const socials = () => [
  ['wa', 'waDr', `https://wa.me/${C.wa}`, C.waShow, 'g'], ['mail', 'email', `mailto:${C.email}`, C.email, 'b'],
  ['users', 'waGrp', C.waGroup, 'chat.whatsapp.com', 'g'], ['yt', 'yt', C.yt, '@Drkaram.Academy', 'p'], ['tt', 'tt', C.tt, '@drkaramacademy', 'y'],
  ['ig', 'ig', C.ig, '@dr.karam.academy', 'p'], ['tg', 'tg', C.tg, 't.me/ahhataKamozi1970', 'b'], ['fb', 'fbP', C.fbPage, 'facebook.com', 'b'], ['fb', 'fbG', C.fbGroup, 'facebook.com', 'y']
].map(([i, k, h, s, c], n) => `<a class="social rv" style="--d:${n * 60}ms" href="${h}" target="_blank" rel="noopener"><span class="ico ${c}">${ic(i)}</span><span><b>${t(k)}</b><small class="${i === 'wa' ? '' : 'lat'}" dir="ltr">${esc(s)}</small></span></a>`).join('');

const courseCard = (c, n = 0) => `<article class="card rv" style="--d:${n * 90}ms">
  <span class="pill ${c.kind === 'free' ? 'free' : c.kind === 'foundation' ? 'brand' : 'soon'}">${t('k' + c.kind)}</span>
  <h3 style="font-size:22px">${esc(tr(c.title))}</h3><p class="mute" style="margin:0">${esc(tr(c.desc))}</p>
  <div class="foot">${priceText(c)}<a class="btn sm ${c.kind === 'free' ? '' : 'ghost'}" href="#${c.kind === 'free' ? 'free' : 'course-' + esc(c.id)}">${c.kind === 'free' ? t('register') : t('details')}</a></div></article>`;

/* dashboard screens for the scroll showcase (illustrative) */
const ringSvg = (p, sz = 64) => `<svg width="${sz}" height="${sz}" viewBox="0 0 40 40" style="transform:rotate(-90deg)"><circle cx="20" cy="20" r="16" fill="none" stroke="var(--panel2)" stroke-width="4"/><circle cx="20" cy="20" r="16" fill="none" stroke="var(--blue)" stroke-width="4" stroke-linecap="round" stroke-dasharray="100.5" stroke-dashoffset="${100.5 * (1 - p)}"/></svg>`;
const screens = () => [
  `<div class="rowx" style="margin-bottom:14px"><strong>${t('tLessons')}</strong></div>
   <div class="rowx" style="margin-bottom:16px;justify-content:flex-start;gap:16px">${ringSvg(.6)}<div><b style="font-size:26px;font-family:var(--head);font-weight:400;color:var(--blue)">٦٠٪</b><div class="small mute">${A('من الدورة', 'of the course')}</div></div></div>
   <div class="list">${db.lessons.slice(0, 4).map((l, i) => `<div class="item" style="padding:11px 14px">${ic(i < 2 ? 'check' : 'play')}<span class="grow">${esc(tr(l.title))}</span><span class="small mute">${l.min ? l.min + ' ' + t('min') : ''}</span></div>`).join('')}</div>`,
  `<div class="rowx" style="margin-bottom:14px"><strong>${t('tLive')}</strong></div>
   <div class="box" style="background:var(--t-blue);border:0;box-shadow:none"><span class="tag">${ic('video')} Zoom</span><h3 style="margin:12px 0 4px">${A('الحصة ١: أسرار المقارنة', 'Session 1: comparison secrets')}</h3><p class="mute small">${A('الخميس · ٨:٠٠ مساءً', 'Thursday · 8:00 PM')}</p>
   <div class="rowx" style="justify-content:flex-start;gap:10px;font-family:var(--head);font-size:30px;color:var(--blue)">${[['٠٢', A('يوم', 'd')], ['١٤', A('ساعة', 'h')], ['٣٠', A('دقيقة', 'm')]].map(([v, u]) => `<span style="background:var(--panel);border-radius:12px;padding:6px 14px;text-align:center">${v}<small style="display:block;font:700 12px var(--body);color:var(--mute)">${u}</small></span>`).join('')}</div></div>
   <button class="btn blue" style="width:100%;margin-top:14px" tabindex="-1">${t('joinZoom')}</button>`,
  `<div class="rowx" style="margin-bottom:14px"><strong>${t('tHw')}</strong></div>
   <div class="item" style="align-items:flex-start"><span class="ico p" style="display:grid;place-items:center;width:42px;height:42px;border-radius:12px">${ic('task')}</span><span class="grow"><strong>${A('واجب ١: قارن دون حساب', 'Homework 1: compare without calculating')}</strong><br><span class="small mute">${A('سلّمتُ صورة الحل', 'Photo of solution submitted')}</span></span></div>
   <div class="box" style="margin-top:12px;box-shadow:none"><div class="rowx"><span>${t('grade')}</span><b style="font-family:var(--head);font-weight:400;font-size:30px;color:var(--ok)">٩ / ١٠</b></div>
   <div class="expl"><strong>${t('note')}:</strong> ${A('ممتاز في السؤال ٣، راجع فكرة «الكسر الذي ينقصه أقل».', 'Great on Q3. Review the “missing less” idea.')}</div></div>`,
  `<div class="rowx" style="margin-bottom:14px"><strong>${t('sampleQuiz')}</strong></div>
   <div class="rowx" style="margin-bottom:14px"><span class="mute small">${A('السؤال ٣ من ٥', 'Question 3 of 5')}</span><span style="font-family:var(--head);font-size:28px;color:var(--pink)">07:42</span></div>
   <div class="prog" style="margin-bottom:16px"><i style="width:60%"></i></div>
   <strong style="display:block;margin-bottom:12px">${A('سيارة تقطع ١٨٠ كم في ٣ ساعات. كم تقطع في ٥ ساعات؟', 'A car covers 180 km in 3 h. How far in 5 h?')}</strong>
   <div class="grid" style="grid-template-columns:1fr 1fr;gap:8px">${['٢٧٠', '٣٠٠', '٣٢٠', '٣٦٠'].map((o, i) => `<span class="item" style="padding:10px 14px;${i === 1 ? 'border-color:var(--blue);background:var(--t-blue)' : ''}">${o}</span>`).join('')}</div>
   <p class="small mute" style="margin:12px 0 0">✓ ${A('تُحفظ إجاباتك تلقائياً', 'Answers are saved automatically')}</p>`
];

const SYM = () => ['÷', '×', '√', '%', '=', '+', A('٧/٨', '7/8'), 'π', 'Σ', '≥', '½', A('س', 'x'), '∠', A('٢٥٪', '25%'), '△', '∞'];

function vHome() {
  const free = course('secrets'); const others = db.courses.filter(c => c.kind !== 'free' && c.status !== 'hidden');
  const words = (s, cls = '') => s.split(' ').map((w, i) => `<span class="w ${cls}"><span style="--i:${i}">${w}</span></span>`).join(' ');
  const SPOTS = [[7,4],[5,18],[8,32],[5,46],[8,60],[5,74],[7,88],[91,10],[88,24],[91,38],[88,52],[91,66],[88,80],[91,94],[42,2],[58,97]];
  const syms = SYM().map((s, i) => { const [tp, lf] = SPOTS[i % SPOTS.length]; return `<span class="sym" data-depth="${(i % 3) + 1}" style="top:${tp}%;left:${lf}%;font-size:${30 + (i % 3) * 6}px;animation-delay:-${i * .7}s">${s}</span>`; }).join('');
  const faq = L === 'ar' ? [
    ['هل دورة «أسرار الحل السريع» مجانية فعلاً؟', 'نعم، مجانية بالكامل. أنشئ حسابك وسجّل فيها من صفحة الدورات.'],
    ['أين تُقام الحصص؟', 'على Zoom. يظهر رابط كل حصة في حسابك قبل موعدها.'],
    ['ما أسعار الدورات المدفوعة؟', 'الأسعار تُعلن قريباً، ومعاها تفاصيل الدفع والاسترجاع.'],
    ['كيف أدفع؟', 'سيُفعَّل الدفع الإلكتروني بالريال (مدى، Apple Pay، البطاقات) قريباً. حتى ذلك الحين احجز عبر واتساب.'],
    ['هل أحتاج إلى حساب لمشاهدة المكتبة؟', 'لا، مكتبة الشروحات مجانية ودون حساب.']
  ] : [
    ['Is “Fast-Solving Secrets” really free?', 'Yes, completely. Register with your phone and join the WhatsApp group.'],
    ['Where are the sessions held?', 'On Zoom. Each session link appears in your account before it starts.'],
    ['How much are the paid courses?', 'Prices will be announced soon, together with payment and refund details.'],
    ['How do I pay?', 'Online payment in SAR (mada, Apple Pay, cards) opens soon. Until then, reserve on WhatsApp.'],
    ['Do I need an account for the library?', 'No, the explanations library is free and needs no account.']
  ];
  const newsItems = () => {
    const want = ['secrets', 'found-1', 'found-2', 'en-qudrat'];
    return want.map(id => db.courses.find(c => c.id === id)).filter(c => c && c.status !== 'hidden').map(c => c.kind === 'free'
      ? { href: '#free', title: esc(tr(c.title)), cls: 'live', note: A('دورة مجانية — متاحة الآن', 'Free course — open now') }
      : c.id === 'found-1'
        ? { href: '#course-' + esc(c.id), title: esc(tr(c.title)), cls: 'soon', note: A('السعر والتفاصيل تُعلن قريباً', 'Price & details coming soon') }
        : { href: '#course-' + esc(c.id), title: esc(tr(c.title)), cls: 'soon', note: A('قريباً', 'Coming soon') });
  };
  const topics = A('الكسور,النسبة والتناسب,النسبة المئوية,المعادلات,المقارنات,الهندسة,المساحات والمحيط,المتوسط الحسابي,السرعة والمسافة,قراءة الجداول,الأعداد والعمليات', 'Fractions,Ratio & proportion,Percentages,Equations,Comparisons,Geometry,Area & perimeter,Mean,Speed & distance,Reading tables,Numbers & operations').split(',');
  const featsA = [
    ['bolt', 'b', A('طرق حل مختصرة', 'Shortcut methods'), A('أسرار توفّر وقتك في كل سؤال: تقارن دون حساب، وتختصر الخطوات الطويلة.', 'Secrets that save time on every question: compare without calculating and skip long steps.')],
    ['video', 'p', A('حصص مباشرة على Zoom', 'Live Zoom sessions'), A('تسأل وتناقش د. كرم مباشرة، والرابط في حسابك قبل الحصة.', 'Ask and discuss with Dr. Karam live; the link is in your account before each session.')],
    ['task', 'y', A('واجبات تُصحَّح', 'Graded homework'), A('سلّم حلك نصاً أو صورة أو ملفاً، واطّلع على درجتك وملاحظة المعلم.', 'Submit text, a photo or a file, then get your grade and the teacher’s note.')],
    ['clock', 'g', A('اختبارات بعدّاد', 'Timed quizzes'), A('عدّاد مثل الاختبار الحقيقي، والنتيجة مع الشرح فور التسليم.', 'A timer like the real test, with explained results as soon as you submit.')],
    ['users', 'b', A('متابعة مستمرة', 'Ongoing follow-up'), A('لن تذاكر وحدك: نتابع حضورك وواجباتك واختباراتك أولاً بأول، ونتواصل معك إذا توقفت.', 'You never study alone: we follow your attendance, homework and quizzes, and reach out if you stall.')],
    ['chart', 'p', A('نحدد موضع الصعوبة بدقة', 'We find exactly where you struggle'), A('من نتائج الاختبارات والحصص والواجبات معاً، يتضح الجزء الذي يحتاج إلى عمل، ونعمل على علاجه.', 'Quizzes, sessions and homework together reveal the exact part you need to work on, and we fix it.')]
  ];
  return `<section class="hero" id="hero"><div class="grid-bg"></div><div class="glow" id="glow"></div><div class="syms">${syms}</div>
  <div class="wrap">
    <div>
      <span class="tag pink rv">${ic('book')} ${A('مع', 'with')} ${t('dr')}</span>
      <h1>${words(A('حقّق', 'Score'))} <span class="w"><span style="--i:1"><span class="hl pre">${A('الـ١٠٠٪', '100%')}</span></span></span><br>${words(A('في اختبار القدرات!', 'on the Qudrat test!'), 'l2')}</h1>
      <p class="lead rv" style="--d:500ms">${A('منصة «بروفيسور القدرات» مع د. كرم علي: تأسيس شامل، وأسرار للحل السريع، واختبارات تحاكي الاختبار الحقيقي.', 'Professor Qudrat with Dr. Karam Ali: solid foundations, fast-solving secrets, and quizzes that mirror the real test.')}</p>
      <div class="cta rv" style="--d:650ms"><a class="btn" href="#courses">${A('اشترك في الدورات الآن', 'Join the courses now')}</a><a class="btn ghost" href="#home" data-go="challenge">${A('ابدأ اختباراً تجريبياً', 'Start a practice test')}</a></div>
      <a class="freebadge rv" style="--d:800ms" href="#free">${ic('bolt')} ${A('الدورة المجانية متاحة للتجربة', 'The free course is open to try')}</a>
    </div>
    <div class="hstage rv" style="--d:200ms" aria-hidden="true">
      <div class="disc"></div>
      <span class="spk s1">✦</span><span class="spk s2">✦</span><span class="spk s3">✦</span><span class="spk s4">✦</span><span class="dot d1"></span><span class="dot d2"></span>
      <div class="orbit2" id="orbit">
        <div class="oi" data-s="11.0%;top:28.6%"><div class="oin"><img class="brain" src="img/icon-color.svg" alt=""></div></div>
        <div class="oi" data-s="50.0%;top:7.0%"><div class="oin"><div class="gauge"><svg viewBox="0 0 100 64"><path d="M10 56a40 40 0 0 1 80 0" fill="none" stroke="#E3E8EE" stroke-width="10" stroke-linecap="round"/><path d="M10 56a40 40 0 0 1 64-32" fill="none" stroke="url(#gg)" stroke-width="10" stroke-linecap="round"/><defs><linearGradient id="gg"><stop offset="0" stop-color="#7CC6E6"/><stop offset="1" stop-color="#B04E86"/></linearGradient></defs><line class="needle" x1="50" y1="56" x2="74" y2="28" stroke="#22324F" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="56" r="6" fill="#22324F"/></svg></div></div></div>
        <div class="oi" data-s="86.2%;top:24.7%"><div class="oin"><div class="cap"><svg viewBox="0 0 120 90"><path d="M60 8 114 30 60 52 6 30Z" fill="#22324F"/><path d="M28 40v22c0 8 14 14 32 14s32-6 32-14V40L60 52Z" fill="#33466B"/><path d="M104 34v26" stroke="#E2B04A" stroke-width="3"/><circle cx="104" cy="64" r="5" fill="#E2B04A"/></svg></div></div></div>
        <div class="oi" data-s="94.4%;top:64.9%"><div class="oin"><div class="hcard chart"><span class="ln"></span><span class="ln s"></span><div class="bars"><i></i><i></i><i></i><i></i><i></i></div></div></div></div>
        <div class="oi" data-s="23.6%;top:90.7%"><div class="oin"><div class="hcard htimer"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" class="tb"/><circle cx="32" cy="32" r="27" class="tf"/></svg><b id="hTimeN">٢٠</b><small>${A('ثانية', 'sec')}</small></div></div></div>
        <div class="oi" data-s="7.3%;top:70.2%"><div class="oin"><div class="book"><svg viewBox="0 0 120 84"><path d="M60 16C44 6 22 6 8 10v62c14-4 36-4 52 6Z" fill="#fff" stroke="#B04E86" stroke-width="4" stroke-linejoin="round"/><path d="M60 16c16-10 38-10 52-6v62c-14-4-36-4-52 6Z" fill="#F7ECF2" stroke="#B04E86" stroke-width="4" stroke-linejoin="round"/><path d="M20 26h28M20 36h28M20 46h22M72 26h28M72 36h28M72 46h22" stroke="#C9D3E0" stroke-width="3" stroke-linecap="round"/></svg></div></div></div>
        <div class="oi" data-s="65.7%;top:96.2%"><div class="oin"><div class="medal"><svg viewBox="0 0 64 84"><path d="M18 44 10 80l14-8 8 12 6-34M46 44l8 36-14-8-8 12-6-34" fill="#7CC6E6"/><circle cx="32" cy="32" r="24" fill="#F2C14E"/><circle cx="32" cy="32" r="17" fill="#FFE29A"/><path d="m32 21 3.4 7 7.6 1-5.5 5.3 1.3 7.6L32 38.3l-6.8 3.6 1.3-7.6L21 29l7.6-1Z" fill="#E2A23A"/></svg></div></div></div>
        <div class="oi"><div class="oin"><div class="hcard trend"><b>${A('مستواك يرتفع', 'Your level rises')}</b><svg viewBox="0 0 160 84"><path class="area" d="M8 74 L46 58 L84 44 L122 28 L150 10 L150 80 L8 80Z"/><path class="tl" d="M8 74 L46 58 L84 44 L122 28 L150 10"/><path class="ah" d="M138 8 L152 8 L152 22"/>${[[8,74],[46,58],[84,44],[122,28]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5"/>`).join('')}<text x="8" y="66">${A('٧٥','75')}</text><text x="46" y="50">${A('٨٥','85')}</text><text x="84" y="36">${A('٩٥','95')}</text><text class="top" x="118" y="16">${A('١٠٠','100')}</text></svg></div></div></div>
      </div>
      <div class="docwrap"><img class="doc" src="img/karam-half2.webp" alt="${t('dr')}"></div>
    </div>
  </div></section>

  <div class="mq-wrap"><div class="marquee news"><div class="nview"><div class="track">${(() => { const one = newsItems().map(n => `<a class="ni" href="${n.href}"><b>${n.title}</b><em class="${n.cls}">${n.note}</em></a>`).join(''); const half = matchMedia('(max-width:900px)').matches ? one : one + one; const dup = half.replace(/<a class="ni"/g, '<a class="ni" tabindex="-1" aria-hidden="true"'); return half + dup; })()}</div></div></div></div>

  <section><div class="wrap">
    <div class="sec-head rv"><span class="tag">${ic('bolt')} ${A('لماذا بروفيسور القدرات؟', 'Why Professor Qudrat?')}</span><h2>${A('فكّر بذكاء.. ', 'Think smart, ')}<span class="blue">${A('حلّ أسرع', 'solve faster')}</span></h2><p>${A('ليس مجرد شرح، بل طريقة متكاملة ترافقك من أول فكرة حتى يوم الاختبار.', 'Not just lessons. A full method that walks with you from the first idea to test day.')}</p></div>
    <div class="hub">
      <div class="hub-col">${featsA.slice(0, 3).map(([i, c, h, p], n) => `<article class="hf rv" style="--d:${n * 140}ms"><span class="ico ${c}">${ic(i)}</span><div><h3>${h}</h3><p>${p}</p></div><i class="lnk"></i></article>`).join('')}</div>
      <div class="hub-core rv" style="--d:200ms">
        <div class="hc-pic"><img src="img/karam-sit.webp" alt="${t('dr')}" loading="lazy"></div>
        <div class="hc-body"><span class="tag pink">${A('مع «بروفيسور القدرات»', 'with Professor Qudrat')}</span>
          <h3 class="pink hc-name">${t('dr')}</h3>
          <p class="blue hc-role">${A('خبير القدرات العامة – القسم الكمي', 'General Aptitude (Qudrat) expert, quantitative section')}</p>
          <ul class="bio">${(L === 'ar' ? ['دكتوراه من جامعة جلاسكو – بريطانيا', 'خبرة تتجاوز 30 عامًا في تدريس الرياضيات والفيزياء', 'أكثر من 12 عامًا في تدريس واختبارات القدرات', 'باحث في طرق الحل السريع للقدرات وأساليب التعليم الحديثة']
        : ['PhD, University of Glasgow, UK', 'Over 30 years teaching mathematics and physics', 'More than 12 years teaching Qudrat and its tests', 'Researcher in fast-solving methods and modern teaching']).map((x, n) => `<li >${x}</li>`).join('')}</ul>
          <p class="pink hc-tag">${A('سنصل بك إلى الدرجة التي تطمح إليها وأكثر!', 'We will get you to the score you aim for, and beyond!')}</p></div>
      </div>
      <div class="hub-col r">${featsA.slice(3).map(([i, c, h, p], n) => `<article class="hf rv" style="--d:${(n + 3) * 140}ms"><span class="ico ${c}">${ic(i)}</span><div><h3>${h}</h3><p>${p}</p></div><i class="lnk"></i></article>`).join('')}</div>
    </div>
  </div></section>

  <section class="sand" id="challenge"><div class="wrap challenge">
    <div class="rv"><span class="tag pink">${ic('clock')} ${A('تحدي السرعة', 'Speed challenge')}</span><h2 style="margin-top:14px">${A('٣ أسئلة.. ', '3 questions, ')}<span class="pink">${A('ثوانٍ معدودة', 'a few seconds')}</span></h2>
      </div>
    <div class="ch-card rv" style="--d:150ms" id="ch"></div>
  </div></section>

  <section id="courses-sec"><div class="wrap">
    <div class="sec-head rv"><span class="tag">${ic('book')} ${A('دوراتنا', 'Our courses')}</span><h2>${t('nCourses')}</h2></div>
    ${courseTab('free')}
    <div class="grid g3" style="margin-top:22px">${db.courses.filter(c => c.kind !== 'free' && c.status !== 'hidden').slice(0, 3).map((c, n) => courseCard(c, n)).join('')}</div>
    <div style="text-align:center;margin-top:30px" class="rv"><a class="btn blue" href="#courses">${A('كل الدورات', 'All courses')} ${ic('play')}</a></div>
  </div></section>

  <section><div class="wrap">
    <div class="sec-head rv"><span class="tag sand">${ic('users')} ${A('خطوات بسيطة', 'Simple steps')}</span><h2>${t('stepsT')}</h2></div>
    <ol class="tl" id="tl"><span class="line"><i id="tlLine"></i></span>${[1, 2, 3, 4].map(n => `<li class="rv" style="--d:${(n - 1) * 260}ms"><b class="n">${n}</b><h3>${t('st' + n)}</h3><p class="mute" style="margin:0">${t('st' + n + 'p')}</p></li>`).join('')}</ol>
  </div></section>


  <section><div class="wrap">
    <div class="sec-head rv"><span class="tag">${A('أسئلة شائعة', 'FAQ')}</span><h2>${A('لديك سؤال؟', 'Got a question?')}</h2></div>
    <div class="faq">${faq.map(([q, a], n) => `<details class="rv" style="--d:${n * 60}ms"><summary>${esc(q)}</summary><div class="ans">${esc(a)}</div></details>`).join('')}</div>
  </div></section>

  <section style="padding-top:20px"><div class="wrap"><div class="ctaband rv">
    <h2>${A('جاهز ', 'Ready ')}<span class="hl">${A('تبدأ', 'to start')}</span>${A('؟', '?')}</h2>
    <p>${A('أنشئ حسابك واختر الدورة التي تناسبك.', 'Create your account and pick the course that fits you.')}</p>
    <div class="cta"><a class="btn" href="#signup">${A('إنشاء حساب', 'Create account')}</a><a class="btn ghost" href="#courses">${t('nCourses')}</a></div>
  </div></div></section>

  <section id="contact"><div class="wrap">
    <div class="sec-head rv"><span class="tag">${ic('mail')} ${t('nContact')}</span><h2>${t('contactT')}</h2><p>${t('contactP')}</p></div>
    <div class="cx">
      <div class="cx-direct rv">
        <a class="cx-wa" href="https://wa.me/${C.wa}" target="_blank" rel="noopener"><span class="cx-ic">${ic('wa')}</span><span class="cx-t"><b>${t('waDr')}</b><small dir="ltr">${C.waShow}</small></span><span class="cx-go">${A('راسلنا', 'Message us')} <i class="arr">←</i></span></a>
        <a class="cx-mail" href="mailto:${C.email}"><span class="cx-ic">${ic('mail')}</span><span class="cx-t"><b>${t('email')}</b><small class="lat" dir="ltr">${C.email}</small></span></a>
      </div>
      <div class="cx-side rv" style="--d:120ms">
        <h3>${A('انضم إلى مجتمعاتنا', 'Join our communities')}</h3>
        <div class="cx-groups">${[['users', A('واتساب', 'WhatsApp'), C.waGroup, 'g', 'waGrp'], ['tg', A('تيليجرام', 'Telegram'), C.tg, 'b', 'tg'], ['fb', A('فيسبوك', 'Facebook'), C.fbGroup, 'p', 'fbG']].map(([i, k, h, c, full]) => `<a class="cx-g" href="${h}" target="_blank" rel="noopener" aria-label="${t(full)}"><span class="ico ${c}">${ic(i)}</span><b>${k}</b></a>`).join('')}</div>
        <h3>${A('تابعنا', 'Follow us')}</h3>
        <div class="cx-follow">${[['yt', 'yt', C.yt, '#E0475B'], ['tt', 'tt', C.tt, 'var(--ink)'], ['ig', 'ig', C.ig, '#C2187A'], ['fb', 'fbP', C.fbPage, '#1877F2']].map(([i, k, h, col]) => `<a class="cx-f" href="${h}" target="_blank" rel="noopener" style="--c:${col}" title="${t(k)}" aria-label="${t(k)}">${ic(i)}</a>`).join('')}</div>
      </div>
    </div>
  </div></section>`;
}
function courseTab(k) {
  const list = db.courses.filter(c => c.kind === k && c.status !== 'hidden');
  if (k === 'free') { const c = course('secrets'); return `<div class="featured rv in"><div class="txt"><span class="hl">${t('free')}</span> <span class="tag" style="margin-inline-start:8px">${ic('video')} Zoom</span>
    <h3>${esc(tr(c.title))}</h3><p>${esc(tr(c.desc))}</p><ul>${S.freeList[L === 'ar' ? 0 : 1].map(x => `<li>${ic('check')}${x}</li>`).join('')}</ul>
    <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#free">${t('register')}</a></div>
    <p class="small mute" style="margin:14px 0 0">${t('freeTopicsNote')}</p></div><div class="art"><img src="img/icon-color.svg" alt=""></div></div>`; }
  return `<div class="grid g3">${list.map((c, n) => courseCard(c, n)).join('') || `<div class="empty">${t('none')}</div>`}</div>`;
}
const pageHead = (title, p, crumbs = '') => `<div class="pagehead"><div class="wrap">${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<h1>${title}</h1>${p ? `<p>${p}</p>` : ''}</div></div>`;

function vCourses() {
  const list = db.courses.filter(c => c.status !== 'hidden');
  const groups = [[c => c.kind === 'free', A('الدورات المجانية', 'Free courses')], [c => c.kind !== 'free', A('الدورات المدفوعة', 'Paid courses')]];
  return pageHead(t('coursesT'), '') + `<section style="padding-top:40px"><div class="wrap">${groups.map(([f, lbl]) => {
    const cs = list.filter(f); if (!cs.length) return '';
    return `<h2 style="font-size:32px;margin-top:12px">${lbl}</h2><div class="grid g3" style="margin-bottom:40px">${cs.map((c, n) => courseCard(c, n)).join('')}</div>`;
  }).join('')}</div></section>`;
}

function vFree() {
  const c = course('secrets'); const ses = db.sessions.filter(s => s.course === 'secrets');
  const reg = user && db.regs.find(r => r.phone === user.phone);
  return pageHead(esc(tr(c.title)), `${esc(tr(c.desc))}`, `<a href="#courses">${t('nCourses')}</a> / ${t('kfree')}`) + `
  <section style="padding-top:40px"><div class="wrap grid g2" style="align-items:start">
    <div class="grid" style="gap:18px">
      <div class="box"><div class="rowx" style="margin-bottom:10px"><span class="hl">${t('free')}</span><span class="pill">${ic('video')} ${t('onZoom')}</span></div>
        <h3>${t('freeWhat')}</h3><ul>${S.freeList[L === 'ar' ? 0 : 1].map(x => `<li>${x}</li>`).join('')}</ul><p class="small mute" style="margin:0">${t('freeTopicsNote')}</p></div>
      <div class="box"><h3>${t('tLive')}</h3><div class="list">${ses.map(s => `<div class="item">${ic('clock')}<span class="grow"><strong>${esc(tr(s.title))}</strong><br><span class="small mute">${fmtDate(s.when)}</span></span></div>`).join('') || `<p class="mute">${t('none')}</p>`}</div></div>
    </div>
    <div class="box" id="regBox">${reg ? regDone() : user ? (() => { const ac = db.accounts.find(x => x.phone === user.phone) || {}; return `
      <h2 style="font-size:28px">${t('regT')}</h2>
      <div class="regme"><span class="av">${ic('users')}</span><span><b>${esc(user.name)}</b><small dir="ltr">${ac.email ? esc(ac.email) + ' · ' : ''}+${esc(user.phone)}</small></span></div>
      <p class="small mute" id="rErr" role="alert"></p>
      <button class="btn" id="regMe" style="width:100%">${A('سجّل في الدورة', 'Join the course')}</button>`; })() : `
      <h2 style="font-size:28px">${t('regT')}</h2>
      <div style="display:grid;gap:10px"><a class="btn" href="#signup" data-next="free">${A('إنشاء حساب', 'Create account')}</a><a class="btn ghost" href="#login" data-next="free">${A('تسجيل دخول', 'Log in')}</a></div>`}</div>
  </div></section>`;
}
const regDone = () => `<h2 style="font-size:28px">${ic('check')} ${t('done')}</h2><p>${t('regOk')}</p><a class="btn" href="#student">${A('انتقل إلى حسابك', 'Go to your account')}</a>`;

function vCourse(id) {
  const c = course(id); if (!c) return vCourses();
  if (c.kind === 'free') { location.hash = 'free'; return ''; }
  return pageHead(esc(tr(c.title)), esc(tr(c.desc)), `<a href="#courses">${t('nCourses')}</a> / ${t('k' + c.kind)}`) + `
  <section style="padding-top:40px"><div class="wrap grid g2" style="align-items:start">
    <div class="box"><span class="pill brand">${t('k' + c.kind)}</span>
      <div class="rowx">${priceText(c)}<a class="btn" href="#checkout-${esc(c.id)}">${t('book')}</a></div></div>
    <div class="box"><h3>${t('nContact')}</h3><p class="mute">${t('payLockedP')}</p><a class="btn wa" href="https://wa.me/${C.wa}?text=${encodeURIComponent((L === 'ar' ? 'أريد حجز: ' : 'I want to reserve: ') + tr(c.title))}" target="_blank" rel="noopener">${ic('wa')}${t('reserveWa')}</a></div>
  </div></section>`;
}

const ytId = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/); return m ? m[1] : ''; };
function vLibrary() {
  const secs = S.secs[L === 'ar' ? 0 : 1];
  return pageHead(t('libT'), A('شروحات مجانية دون حساب، من قناة د. كرم على يوتيوب.', 'Free explanations, no account needed, from Dr. Karam’s YouTube channel.')) + `<section style="padding-top:40px"><div class="wrap">
    <div class="rowx" style="margin-bottom:22px"><span class="pill free">${t('noAccount')}</span><a class="btn sm" href="${C.yt}" target="_blank" rel="noopener">${ic('yt')}${A('القناة على يوتيوب', 'YouTube channel')}</a></div>
    ${secs.map((sec, si) => { const vs = db.videos.filter(v => +v.sec === si);
      return `<h2 style="font-size:28px;margin-top:10px">${esc(sec)}</h2>${vs.length ? `<div class="grid g3" style="margin-bottom:34px">${vs.map(v => { const id = ytId(v.url);
        return `<a class="vcard" href="${esc(v.url)}" target="_blank" rel="noopener"><span class="thumb">${id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="playb">${ic('play')}</span></span><b>${esc(v.title)}</b></a>`; }).join('')}</div>`
        : `<div class="empty" style="margin-bottom:34px">${ic('yt')}<p style="margin:6px 0 0">${t('libSoon')}</p></div>`}`; }).join('')}
  </div></section>`;
}

function vLogin(mode) {
  const up = mode === 'signup';
  return pageHead(up ? A('إنشاء حساب', 'Create an account') : A('تسجيل دخول', 'Log in'), '') + `<section style="padding-top:40px"><div class="wrap"><div class="box" style="max-width:520px;margin:0 auto">
    <div class="tabs" style="margin-bottom:22px"><a class="btn sm ${up ? 'ghost' : 'blue'}" href="#login">${A('تسجيل دخول', 'Log in')}</a><a class="btn sm ${up ? 'blue' : 'ghost'}" href="#signup">${A('إنشاء حساب', 'Sign up')}</a></div>
    <form class="form" id="loginForm" data-mode="${up ? 'signup' : 'login'}" novalidate>
      ${up ? `<label>${A('الاسم', 'Name')}<input id="lName" required autocomplete="name"></label>
      <label>${A('البريد الإلكتروني', 'Email')}<input id="lEmail" type="email" required dir="ltr" autocomplete="email"></label>
      <label>${A('رقم الجوال', 'Mobile number')}<input id="lPhone" required inputmode="tel" dir="ltr" placeholder="05xxxxxxxx" autocomplete="tel"></label>
      <label>${A('كلمة المرور', 'Password')}<input id="lPass" type="password" required minlength="6" dir="ltr" autocomplete="new-password"></label>
      <label>${A('تأكيد كلمة المرور', 'Confirm password')}<input id="lPass2" type="password" required dir="ltr" autocomplete="new-password"></label>
      <label class="agree"><input type="checkbox" id="lAgree" required><span>${A('قرأت <a href="#terms" target="_blank">الشروط والأحكام</a> و<a href="#privacy" target="_blank">سياسة الخصوصية</a> وأوافق عليهما.', 'I have read and agree to the <a href="#terms" target="_blank">Terms and Conditions</a> and the <a href="#privacy" target="_blank">Privacy Policy</a>.')}</span></label>
      <label class="agree"><input type="checkbox" id="lAgree2" required><span>${A('عمري ١٨ سنة أو أكثر، أو وليّ أمري موافق على تسجيلي.', 'I am 18 or older, or my parent/guardian agrees to my registration.')}</span></label>`
      : `<label>${A('الاسم أو البريد الإلكتروني أو رقم الجوال', 'Name, email or mobile number')}<input id="lId" required autocomplete="username"></label>
      <label>${A('كلمة المرور', 'Password')}<input id="lPass" type="password" required dir="ltr" autocomplete="current-password"></label>`}
      <p class="small mute" id="lErr" role="alert" style="margin:0"></p>
      <button class="btn" type="submit">${up ? A('إنشاء الحساب', 'Create account') : t('enter')}</button>
    </form>
    ${CL.on ? '' : `<div style="margin-top:16px;text-align:center"><button class="btn sm ghost" id="demoEditor">${A('جرّب لوحة المحرر', 'Try the editor panel')}</button></div>`}
  </div></div></section>`;
}

/* student area */
let sTab = 'overview';
function vStudent() {
  if (!user) { location.hash = 'login'; return ''; }
  const tabs = [['overview', 'home', 'tOverview'], ['lessons', 'video', 'tLessons'], ['live', 'clock', 'tLive'], ['hw', 'task', 'tHw'], ['quiz', 'check', 'tQuiz'], ['res', 'chart', 'tRes']];
  return `<div class="wrap app"><aside class="side">${tabs.map(([k, i, l]) => `<button data-tab="${k}" class="${sTab === k ? 'on' : ''}">${ic(i)}${t(l)}</button>`).join('')}
    <button id="logout">${ic('logout')}${t('logout')}</button></aside><div id="pane">${studentPane()}</div></div>`;
}
function studentPane() {
  const ph = user.phone; const prog = db.progress[ph] || {};
  const ls = db.lessons; const doneN = ls.filter(l => prog[l.id]).length; const pct = ls.length ? Math.round(doneN / ls.length * 100) : 0;
  const myB = db.bookings[ph] || [];
  const nextS = db.sessions.filter(s => new Date(s.when) > Date.now() - 2 * 3600e3).sort((a, b) => a.when.localeCompare(b.when))[0];
  if (sTab === 'overview') return `<h2>${t('hi')}${A('، ', ', ')}${esc(user.name)}</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:18px">
      <div class="stat"><span class="mute small">${t('progress')}</span><b>${pct}%</b><div class="prog"><i style="width:${pct}%"></i></div></div>
      <div class="stat"><span class="mute small">${t('upcoming')}</span><b style="font-size:19px">${nextS ? fmtDate(nextS.when) : t('none')}</b></div>
      <div class="stat"><span class="mute small">${t('tQuiz')}</span><b>${db.attempts[ph]?.submitted ? scoreOf(db.attempts[ph]) + ' / ' + db.quiz.questions.length : '—'}</b></div>
    </div>
    ${course('secrets')?.group ? `<a class="grpcard" href="${esc(course('secrets').group)}" target="_blank" rel="noopener"><span class="gi">${ic('wa')}</span><span class="grow"><b>${A('جروب مناقشة الدورة', 'Course discussion group')}</b><small>${A('اسأل وناقش زملاءك في «أسرار الحل السريع» على واتساب.', 'Ask and discuss “Fast-Solving Secrets” with classmates on WhatsApp.')}</small></span><span class="go">${A('انضم', 'Join')} <i class="arr">←</i></span></a>` : ''}
    <div class="box"><h3>${t('continueL')}</h3>${lessonList(ls.filter(l => !prog[l.id]).slice(0, 2))}</div>`;
  if (sTab === 'lessons') return `<div class="rowx"><h2>${t('tLessons')}</h2><span class="pill">${doneN} / ${ls.length}</span></div>
    <div class="prog" style="margin-bottom:18px"><i style="width:${pct}%"></i></div>${lessonList(ls)}`;
  if (sTab === 'live') return `<h2>${t('tLive')}</h2><div class="list">${db.sessions.slice().sort((a, b) => a.when.localeCompare(b.when)).map(s => {
      const b = myB.includes(s.id); const st = new Date(s.when).getTime(); const open = Date.now() > st - 15 * 60e3 && Date.now() < st + 3 * 3600e3;
      return `<div class="item">${ic('video')}<span class="grow"><strong>${esc(tr(s.title))}</strong><br><span class="small mute">${fmtDate(s.when)} · Zoom</span>
        ${b ? `<br><span class="small mute">${s.zoom ? (open ? '' : t('zoomSoon')) : t('noLink')}</span>` : ''}</span>
        ${Date.now() > st + 3 * 3600e3 ? `<span class="pill soon">${A('انتهت', 'Ended')}</span>` : b ? (s.zoom && open ? `<a class="btn sm" href="${esc(s.zoom)}" target="_blank" rel="noopener">${t('joinZoom')}</a>` : `<span class="pill free">${ic('check')}${t('booked')}</span>`) : `<button class="btn sm" data-book="${esc(s.id)}">${t('bookIt')}</button>`}</div>`;
    }).join('') || `<div class="empty">${t('none')}</div>`}</div>`;
  if (sTab === 'hw') return `<h2>${t('tHw')}</h2>${db.homework.map(h => {
      const sub = db.subs.find(x => x.hw === h.id && x.phone === ph);
      return `<div class="box" style="margin-bottom:14px"><div class="rowx"><h3 style="margin:0">${esc(tr(h.title))}</h3><span class="small mute">${t('due')}: ${fmtDate(h.due)}</span></div>
        <p style="margin-top:10px">${esc(tr(h.body))}</p>${h.link ? `<p><a class="btn sm" href="${esc(h.link)}" target="_blank" rel="noopener">${ic('task')} ${A('افتح الواجب', 'Open homework')}</a></p>` : ''}
        ${sub ? `<div class="expl"><strong>${t('submitted')}</strong> · <span class="small mute">${fmtDate(sub.at)}</span>
            ${sub.text ? `<p style="margin:8px 0 0">${esc(sub.text)}</p>` : ''}${sub.img ? `<img src="${esc(sub.img)}" alt="" style="max-height:200px;margin-top:8px;border-radius:8px">` : ''}${sub.fileName ? `<p class="small" style="margin:6px 0 0">${t('file')}: ${esc(sub.fileName)}</p>` : ''}
            <p style="margin:10px 0 0">${sub.grade !== undefined && sub.grade !== '' ? `<strong>${t('grade')}: ${esc(sub.grade)}</strong>${sub.note ? `<br>${t('note')}: ${esc(sub.note)}` : ''}` : `<span class="pill soon">${t('waitingGrade')}</span>`}</p></div>`
        : `<form class="form" data-hw="${esc(h.id)}" style="max-width:none"><label>${t('yourAns')}<textarea name="text"></textarea></label>
            <label class="filepick">${t('attach')}<input type="file" name="file" accept="image/*,.pdf,.doc,.docx"><span class="fp"><b>${A('اختر ملفاً', 'Choose file')}</b><i>${A('لم يُختر ملف', 'No file chosen')}</i></span></label><button class="btn" type="submit" style="width:fit-content">${t('submit')}</button></form>`}</div>`;
    }).join('') || `<div class="empty">${t('none')}</div>`}`;
  if (sTab === 'quiz') return `<h2>${A('اختبارات الحصص', 'Session quizzes')}</h2><div class="list" style="margin-bottom:26px">${(db.exams || []).map(e => `<div class="item">${ic('clock')}<span class="grow"><strong>${esc(tr(e.title))}</strong><br><span class="small mute">${A(`${e.q} أسئلة · ${e.min} دقائق`, `${e.q} questions · ${e.min} minutes`)}</span></span><a class="btn sm" href="${esc(e.link)}" target="_blank" rel="noopener">${A('ابدأ الاختبار', 'Start quiz')}</a></div>`).join('') || `<div class="empty">${t('none')}</div>`}</div>` + quizView();
  if (sTab === 'res' && db.attempts[ph]?.submitted) { const a = db.attempts[ph];
    return `<h2>${A('نقاط قوتك وضعفك', 'Your strengths and weak spots')}</h2><p class="mute">${A('من نتيجة اختبارك. كلما حللت اختبارات وواجبات أكثر، اتضحت الصورة أكثر.', 'From your quiz. The more quizzes and homework you do, the clearer this gets.')}</p>
    <div class="box">${db.quiz.questions.map(q => { const ok = a.answers[q.id] === q.c; const tp = TOPIC[q.id] ? TOPIC[q.id][L === 'ar' ? 0 : 1] : q.stem.slice(0, 30);
      return `<div class="item" style="margin-bottom:8px">${ic(ok ? 'check' : 'chart')}<span class="grow"><strong>${esc(tp)}</strong></span><span class="pill ${ok ? 'free' : 'soon'}">${ok ? A('جيد', 'Solid') : A('يحتاج إلى تدريب', 'Needs work')}</span></div>`; }).join('')}</div>`; }
  if (sTab === 'res') return `<h2>${A('نقاط قوتك وضعفك', 'Your strengths and weak spots')}</h2><div class="empty">${A('حُلّ الاختبار لتظهر نتيجتك هنا.', 'Take the quiz to see your results here.')}</div>`;
  return '';
}
const lessonList = ls => `<div class="list">${ls.map(l => {
  const d = (db.progress[user.phone] || {})[l.id];
  return `<div class="item">${ic(d ? 'check' : 'play')}<span class="grow"><strong>${esc(tr(l.title))}</strong>${l.sub ? `<br><span class="small">${esc(tr(l.sub))}</span>` : ''}<br><span class="small mute">${l.min ? l.min + ' ' + t('min') + ' · ' : ''}${l.video ? '' : A('التسجيل يُضاف قريباً', 'Recording coming soon')}</span>
      ${(l.files || []).length ? `<span class="lfiles">${l.files.map(f => `<a href="${esc(f.href)}" target="_blank" rel="noopener">${ic({ pdf: 'book', map: 'chart', hw: 'task', exam: 'clock' }[f.k])}${{ pdf: A('عرض المحاضرة (PDF)', 'Lecture slides (PDF)'), map: A('خريطة المفاهيم', 'Concept map'), hw: A('الواجب', 'Homework'), exam: A('الاختبار', 'Quiz') }[f.k]}</a>`).join('')}</span>` : ''}</span>
    ${l.video ? `<a class="btn sm ghost" href="${esc(l.video)}" target="_blank" rel="noopener">${t('openVideo')}</a>` : ''}
    <button class="btn sm ${d ? 'ghost' : ''}" data-done="${esc(l.id)}">${d ? t('done') : t('markDone')}</button></div>`;
}).join('') || `<div class="empty">${t('none')}</div>`}</div>`;

/* quiz */
const scoreOf = a => db.quiz.questions.filter(q => a.answers[q.id] === q.c).length;
let qTimer;
function quizView() {
  const q = db.quiz; const a = db.attempts[user.phone];
  if (!a) return `<h2>${esc(tr(q.title))}</h2><div class="box"><p>${q.questions.length} ${t('questions')} · ${q.minutes} ${t('minutes')}</p><p class="mute">${t('quizRule')}</p><button class="btn" id="qStart">${t('quizStart')}</button></div>`;
  if (a.submitted) {
    const sc = scoreOf(a);
    return `<h2>${esc(tr(q.title))}</h2><div class="box" style="margin-bottom:16px"><span class="mute">${t('score')}</span><b style="display:block;font-family:var(--head);font-size:44px;color:var(--blue)">${sc} / ${q.questions.length}</b><div class="prog"><i style="width:${sc / q.questions.length * 100}%"></i></div></div>
      ${q.questions.map((x, i) => { const ok = a.answers[x.id] === x.c; return `<div class="q ${ok ? 'res-ok' : 'res-bad'}"><strong>${i + 1}. ${esc(x.stem)}</strong>
        <p style="margin:8px 0 0">${ok ? ic('check') : ''} ${t('correctIs')}: <strong>${esc(x.opts[x.c])}</strong>${!ok && a.answers[x.id] !== undefined ? ` · <span class="mute">${esc(x.opts[a.answers[x.id]])}</span>` : ''}</p>
        <div class="expl"><strong>${t('explain')}:</strong> ${esc(x.ex)}</div></div>`; }).join('')}`;
  }
  return `<div class="quizbar"><strong>${esc(tr(q.title))}</strong><span><span class="small mute">${t('timeLeft')} </span><span class="timer" id="qTime">--:--</span></span></div>
    <form id="quizForm">${q.questions.map((x, i) => `<fieldset class="q" style="margin-inline:0"><legend style="font-weight:700">${i + 1}. ${esc(x.stem)}</legend>
      <div class="opts">${x.opts.map((o, j) => `<label><input type="radio" name="${esc(x.id)}" value="${j}" ${a.answers[x.id] === j ? 'checked' : ''}>${esc(o)}</label>`).join('')}</div></fieldset>`).join('')}
    <div class="rowx"><span class="small mute" id="qSaved"></span><button class="btn" type="submit">${t('finish')}</button></div></form>`;
}
function startQuizTimer() {
  clearInterval(qTimer);
  const el = $('#qTime'); if (!el) return;
  const a = db.attempts[user.phone]; const end = a.start + db.quiz.minutes * 60e3;
  const tick = () => {
    const left = Math.max(0, end - Date.now()); const m = Math.floor(left / 60e3), s = Math.floor(left % 60e3 / 1000);
    el.textContent = `${pad(m)}:${pad(s)}`; el.classList.toggle('low', left < 60e3);
    if (!left) { clearInterval(qTimer); submitQuiz(); }
  };
  tick(); qTimer = setInterval(tick, 1000);
}
function submitQuiz() { const a = db.attempts[user.phone]; if (!a || a.submitted) return; a.submitted = true; a.end = Date.now(); save(); clearInterval(qTimer); renderPane(); }

/* checkout */
function vCheckout(id) {
  const c = course(id) || db.courses.find(x => x.kind !== 'free');
  if (!c) return vCourses();
  const methods = [['mada', 'مدى', 'mada'], ['applepay', 'Apple Pay', 'Apple Pay'], ['cards', 'فيزا / ماستركارد', 'Visa / Mastercard']];
  return pageHead(t('checkoutT'), '', `<a href="#courses">${t('nCourses')}</a> / ${esc(tr(c.title))}`) + `<section style="padding-top:40px"><div class="wrap grid g2" style="align-items:start">
    <div class="box"><h3>${t('orderSum')}</h3><div class="item" style="margin-bottom:12px"><span class="grow"><strong>${esc(tr(c.title))}</strong><br><span class="small mute">${t('k' + c.kind)}</span></span></div>
      <div class="rowx"><strong>${t('total')}</strong>${priceText(c)}</div></div>
    <div class="locked-wrap"><div class="box" aria-hidden="true">
        <div class="paym">${methods.map(m => `<div>${ic('card')}<br>${L === 'ar' ? m[1] : m[2]}</div>`).join('')}</div>
        <div class="form" style="margin-top:16px;max-width:none"><label>${L === 'ar' ? 'رقم البطاقة' : 'Card number'}<input disabled dir="ltr" placeholder="•••• •••• •••• ••••"></label>
        <label class="agree"><input type="checkbox" disabled><span>${A('قرأت <a href="#terms">سياسة الاسترجاع</a>.', 'I have read the <a href="#terms">refund policy</a>.')}</span></label>
        <button class="btn locked" disabled>${ic('lock')}${t('payBtn')}</button>
        <p class="small mute" style="margin:0">${A('الدورات غير قابلة للاسترجاع، <a href="#terms">راجع الشروط</a>.', 'Courses are non-refundable. <a href="#terms">See the terms</a>.')}</p></div></div>
      <div class="over"><div>${ic('lock', 'icon')}<h3 style="margin-top:8px">${t('payLocked')}</h3><p class="mute">${t('payLockedP')}</p>
        <a class="btn wa" href="https://wa.me/${C.wa}?text=${encodeURIComponent((L === 'ar' ? 'أريد حجز: ' : 'I want to reserve: ') + tr(c.title))}" target="_blank" rel="noopener">${ic('wa')}${t('reserveWa')}</a></div></div></div>
  </div></section>`;
}

/* admin */
let aTab = 'courses';
function vAdmin() {
  if (!isEditor()) return vLogin('login');
  const tabs = [['courses', 'book', 'aCourses'], ['videos', 'yt', 'aVideos'], ['editors', 'users', 'aEditors'], ['lessons', 'video', 'aLessons'], ['sessions', 'clock', 'aSessions'], ['hw', 'task', 'aHw'], ['quiz', 'check', 'aQuiz'], ['regs', 'users', 'aRegs'], ['pay', 'card', 'aPay']];
  return `<div class="wrap app"><aside class="side">${tabs.map(([k, i, l]) => `<button data-atab="${k}" class="${aTab === k ? 'on' : ''}">${ic(i)}${t(l)}</button>`).join('')}
    <button id="logout">${ic('logout')}${t('logout')}</button></aside><div>${CL.on ? '' : `<p class="demo-note" style="margin-bottom:14px">${t('adminNote')}</p>`}<div id="apane">${adminPane()}</div></div></div>`;
}
const courseOpts = sel => db.courses.map(c => `<option value="${esc(c.id)}" ${c.id === sel ? 'selected' : ''}>${esc(tr(c.title))}</option>`).join('');
function adminPane() {
  if (aTab === 'videos') { const secs = S.secs[L === 'ar' ? 0 : 1]; return `<h2>${t('aVideos')}</h2><p class="mute">${A('ضع رابط الفيديو من يوتيوب، وسيظهر في مكتبة الشروحات ضمن القسم الذي تختاره.', 'Paste a YouTube link and it appears in the library section you choose.')}</p>
    <div class="list" style="margin-bottom:16px">${db.videos.map(v => `<div class="item"><span class="grow"><strong>${esc(v.title)}</strong><br><span class="small mute lat" dir="ltr">${esc(v.url)}</span></span><span class="pill">${esc(secs[v.sec] || '')}</span><button class="btn sm ghost" data-delv="${esc(v.id)}">${t('del')}</button></div>`).join('') || `<div class="empty">${t('none')}</div>`}</div>
    <form class="box form wide" id="addVideo"><label class="full">${A('رابط يوتيوب', 'YouTube link')}<input name="url" type="url" dir="ltr" required placeholder="https://www.youtube.com/watch?v=..."></label>
      <label>${t('title')}<input name="title" required></label><label>${A('القسم', 'Section')}<select name="sec">${secs.map((x, i) => `<option value="${i}">${esc(x)}</option>`).join('')}</select></label>
      <div class="full"><button class="btn sm">${t('add')}</button></div></form>`; }
  if (aTab === 'editors') return `<h2>${t('aEditors')}</h2><p class="mute">${A('يستطيع أي رقم هنا دخول لوحة التحكم ورفع الدروس والفيديوهات وتصحيح الواجبات.', 'Any number here can open the admin panel, upload lessons and videos, and grade homework.')}</p>
    <div class="list" style="margin-bottom:16px">${db.editors.map(e => `<div class="item"><span class="grow"><strong>${esc(e.name)}</strong><br><span class="small mute" dir="ltr">+${esc(e.phone)}</span></span>${e.phone === C.wa ? `<span class="pill brand">${A('الدكتور', 'Doctor')}</span>` : `<button class="btn sm ghost" data-dele="${esc(e.phone)}">${t('del')}</button>`}</div>`).join('')}</div>
    <form class="box form wide" id="addEditor"><label>${t('name')}<input name="name" required></label><label>${t('phone')}<input name="phone" required dir="ltr" inputmode="tel" placeholder="05xxxxxxxx"></label><div class="full"><button class="btn sm">${t('add')}</button></div></form>`;
  if (aTab === 'courses') return `<h2>${t('aCourses')}</h2><div class="list">${db.courses.map(c => `<form class="box form wide" data-ac="${esc(c.id)}">
      <label class="full">${t('title')}<input name="title" value="${esc(tr(c.title))}"></label>
      <label class="full">${t('desc')}<textarea name="desc">${esc(tr(c.desc))}</textarea></label>
      <label>${t('type')}<select name="kind">${['free', 'foundation', 'english', 'extra'].map(k => `<option value="${k}" ${c.kind === k ? 'selected' : ''}>${t('k' + k)}</option>`).join('')}</select></label>
      <label>${t('price')}<input name="price" inputmode="decimal" value="${esc(c.price)}" placeholder="${t('priceSoon')}" ${c.kind === 'free' ? 'disabled' : ''}></label>
      <label>${t('status')}<select name="status">${[['open', 'sOpen'], ['soon', 'sSoon'], ['hidden', 'sHidden']].map(([v, k]) => `<option value="${v}" ${c.status === v ? 'selected' : ''}>${t(k)}</option>`).join('')}</select></label>
      <div class="full rowx"><button class="btn sm" type="submit">${t('save')}</button>${c.id !== 'secrets' ? `<button class="btn sm ghost" type="button" data-delc="${esc(c.id)}">${t('del')}</button>` : ''}</div></form>`).join('')}
    <form class="box form wide" id="addCourse"><h3 class="full" style="margin:0">${t('add')}</h3><label class="full">${t('title')}<input name="title" required></label>
      <label>${t('type')}<select name="kind"><option value="foundation">${t('kfoundation')}</option><option value="extra">${t('kextra')}</option></select></label>
      <div class="full"><button class="btn sm">${t('add')}</button></div></form></div>`;
  if (aTab === 'lessons') return `<h2>${t('aLessons')}</h2><div class="scroll"><table class="stack"><thead><tr><th>${t('title')}</th><th>${t('course')}</th><th>${t('min')}</th><th>${t('videoLink')}</th><th></th></tr></thead><tbody>
    ${db.lessons.map(l => `<tr><td>${esc(tr(l.title))}</td><td>${esc(tr(course(l.course)?.title))}</td><td>${l.min || '—'}</td><td><span dir="ltr" style="word-break:break-all">${l.video ? esc(l.video) : '—'}</span></td><td><button class="btn sm ghost" data-dell="${esc(l.id)}">${t('del')}</button></td></tr>`).join('')}</tbody></table></div>
    <form class="box form wide" id="addLesson" style="margin-top:16px"><h3 class="full" style="margin:0">${t('add')}</h3>
      <label class="full">${t('title')}<input name="title" required></label><label>${t('course')}<select name="course">${courseOpts('secrets')}</select></label>
      <label>${t('min')}<input name="min" type="number" min="1" value="20"></label><label class="full">${t('videoLink')}<input name="video" type="url" dir="ltr" placeholder="https://"></label>
      <div class="full"><button class="btn sm">${t('add')}</button></div></form>`;
  if (aTab === 'sessions') return `<h2>${t('aSessions')}</h2><div class="list">${db.sessions.map(s => `<form class="box form wide" data-as="${esc(s.id)}">
      <label class="full">${t('title')}<input name="title" value="${esc(tr(s.title))}"></label><label>${t('course')}<select name="course">${courseOpts(s.course)}</select></label>
      <label>${t('when')}<input name="when" type="datetime-local" value="${esc(s.when)}"></label><label class="full">${t('zoom')}<input name="zoom" type="url" dir="ltr" placeholder="https://zoom.us/j/..." value="${esc(s.zoom)}"></label>
      <div class="full rowx"><span class="small mute">${(Object.values(db.bookings).filter(b => b.includes(s.id)).length)} ${A('محجوز', 'reserved')}</span><span><button class="btn sm">${t('save')}</button> <button class="btn sm ghost" type="button" data-dels="${esc(s.id)}">${t('del')}</button></span></div></form>`).join('')}
    <form class="box form wide" id="addSession"><h3 class="full" style="margin:0">${t('add')}</h3><label class="full">${t('title')}<input name="title" required></label>
      <label>${t('course')}<select name="course">${courseOpts('secrets')}</select></label><label>${t('when')}<input name="when" type="datetime-local" required></label>
      <label class="full">${t('zoom')}<input name="zoom" type="url" dir="ltr" placeholder="https://zoom.us/j/..."></label><div class="full"><button class="btn sm">${t('add')}</button></div></form></div>`;
  if (aTab === 'hw') return `<h2>${t('aHw')}</h2>${db.homework.map(h => { const subs = db.subs.filter(s => s.hw === h.id);
      return `<div class="box" style="margin-bottom:14px"><div class="rowx"><h3 style="margin:0">${esc(tr(h.title))}</h3><button class="btn sm ghost" data-delh="${esc(h.id)}">${t('del')}</button></div><p class="mute">${esc(tr(h.body))}</p>
        ${subs.length ? subs.map(s => `<form class="item" data-grade="${esc(s.id)}"><span class="grow"><strong>${esc(s.name)}</strong> <span class="small mute" dir="ltr">+${esc(s.phone)}</span>${s.text ? `<br>${esc(s.text)}` : ''}${s.fileName ? `<br><span class="small">${t('file')}: ${esc(s.fileName)}</span>` : ''}${s.img ? `<img src="${esc(s.img)}" alt="" style="max-height:120px;border-radius:8px;margin-top:6px">` : ''}</span>
            <label style="width:110px">${t('grade')}<input name="grade" value="${esc(s.grade ?? '')}"></label><label style="flex:1 1 200px">${t('note')}<input name="note" value="${esc(s.note ?? '')}"></label><button class="btn sm">${t('save')}</button></form>`).join('') : `<p class="small mute">${t('none')}</p>`}</div>`; }).join('')}
    <form class="box form wide" id="addHw"><h3 class="full" style="margin:0">${t('add')}</h3><label class="full">${t('title')}<input name="title" required></label>
      <label class="full">${t('desc')}<textarea name="body"></textarea></label><label>${t('course')}<select name="course">${courseOpts('secrets')}</select></label>
      <label>${t('due')}<input name="due" type="datetime-local" required></label><div class="full"><button class="btn sm">${t('add')}</button></div></form>`;
  if (aTab === 'quiz') { const q = db.quiz; return `<h2>${t('aQuiz')}</h2>
    <form class="box form wide" id="quizMeta"><label class="full">${t('title')}<input name="title" value="${esc(tr(q.title))}"></label><label>${t('duration')}<input name="minutes" type="number" min="1" value="${q.minutes}"></label><div class="full"><button class="btn sm">${t('save')}</button></div></form>
    <div class="list" style="margin:16px 0">${q.questions.map((x, i) => `<div class="item"><span class="grow"><strong>${i + 1}. ${esc(x.stem)}</strong><br><span class="small mute">${x.opts.map((o, j) => j === x.c ? `<b>${esc(o)}</b>` : esc(o)).join(' · ')}</span></span><button class="btn sm ghost" data-delq="${esc(x.id)}">${t('del')}</button></div>`).join('')}</div>
    <form class="box form wide" id="addQ"><h3 class="full" style="margin:0">${t('add')}</h3><label class="full">${t('stem')}<input name="stem" required></label>
      ${[0, 1, 2, 3].map(j => `<label>${t('opt')} ${j + 1}<input name="o${j}" required></label>`).join('')}
      <label>${t('correct')}<select name="c">${[1, 2, 3, 4].map(n => `<option value="${n - 1}">${t('opt')} ${n}</option>`).join('')}</select></label>
      <label class="full">${t('explain')}<textarea name="ex"></textarea></label><div class="full"><button class="btn sm">${t('add')}</button></div></form>
    <h3 style="margin-top:24px">${t('attempts')}</h3>${Object.keys(db.attempts).length ? `<div class="scroll"><table class="stack"><thead><tr><th>${t('phone')}</th><th>${t('score')}</th><th></th></tr></thead><tbody>
      ${Object.entries(db.attempts).map(([p, a]) => `<tr><td><span dir="ltr">+${esc(p)}</span></td><td>${a.submitted ? scoreOf(a) + ' / ' + q.questions.length : '…'}</td><td><button class="btn sm ghost" data-retry="${esc(p)}">${t('allowRetry')}</button></td></tr>`).join('')}</tbody></table></div>` : `<p class="mute">${t('none')}</p>`}`; }
  if (aTab === 'regs') return `<h2>${t('aRegs')}</h2>${db.regs.length ? `<div class="scroll"><table class="stack"><thead><tr><th>${t('name')}</th><th>${t('phone')}</th><th>${t('email')}</th><th>${t('date')}</th></tr></thead><tbody>
      ${db.regs.map(r => `<tr><td>${esc(r.name)}</td><td><span dir="ltr">+${esc(r.phone)}</span></td><td><span dir="ltr">${esc(r.email || '—')}</span></td><td>${fmtDate(r.at)}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">${t('none')}</div>`}`;
  if (aTab === 'pay') return `<h2>${t('aPay')}</h2><div class="box"><h3>${t('gwT')}</h3><p class="mute">${t('gwP')}</p>
      <div class="paym" style="margin-bottom:16px">${['mada', 'Apple Pay', L === 'ar' ? 'البطاقات' : 'Cards'].map(m => `<div>${ic('card')}<br>${m}</div>`).join('')}</div>
      <div class="rowx"><span>${t('gwT')}: <strong>${t('gwNone')}</strong></span><span class="pill soon">${ic('lock')} ${t('payLocked')}</span></div></div>
${CL.on ? '' : `      <div class="box" style="margin-top:16px"><button class="btn ghost" id="resetDb">${t('reset')}</button><div id="resetAsk" class="hide" style="margin-top:12px"><p>${t('resetQ')}</p><button class="btn sm" id="resetYes">${t('yes')}</button> <button class="btn sm ghost" id="resetNo">${t('cancel')}</button></div></div>`}`;
  return '';
}


/* ---------- privacy policy & terms ---------- */
const POLICY_VER = '2026-12-15';
const LEGAL = {
  privacy: {
    t: ['سياسة الخصوصية', 'Privacy Policy'],
    s: [
      [['من نحن', 'Who we are'], [['منصة «بروفيسور القدرات» التابعة لأكاديمية د. كرم علي، وتقدّم دورات وشروحات للقسم الكمي في اختبار القدرات العامة. نحن المسؤولون عن بياناتك الشخصية التي تُجمع عبر هذا الموقع. للتواصل في أي أمر يخص بياناتك: ' + 'EMAIL', '“Professor Qudrat” is run by Dr. Karam Ali Academy and offers courses and explanations for the quantitative section of the General Aptitude Test. We are responsible for the personal data collected through this site. For anything about your data, contact: EMAIL']]],
      [['البيانات التي نجمعها', 'Data we collect'], [
        ['بيانات الحساب: الاسم، والبريد الإلكتروني، ورقم الجوال، وكلمة المرور (تُحفظ مشفّرة ولا يطّلع عليها أحد).', 'Account data: name, email, mobile number and password (stored encrypted; nobody can read it).'],
        ['بيانات الدراسة: الدورات التي سجّلت فيها، وتقدّمك في الدروس، وحجز الحصص، والواجبات التي ترفعها، وإجابات الاختبارات ونتائجها، وملاحظات المعلم.', 'Study data: the courses you join, lesson progress, session bookings, homework you upload, quiz answers and results, and teacher notes.'],
        ['بيانات تقنية بسيطة يحفظها متصفحك على جهازك، مثل اللغة والوضع الداكن وبقاء تسجيل الدخول. لا نستخدم أدوات تحليل أو تتبّع إعلانية مثل Google Analytics أو بيكسل الإعلانات.', 'Basic technical data kept by your browser on your device, such as language, dark mode and staying logged in. We use no analytics or advertising trackers such as Google Analytics or ad pixels.']]],
      [['لماذا نستخدمها', 'Why we use it'], [
        ['لإنشاء حسابك وتسجيل دخولك وحماية الحساب.', 'To create your account, log you in and protect it.'],
        ['لتقديم الدورات: الحصص، والروابط، والواجبات، والاختبارات، والنتائج، ومتابعة مستواك.', 'To deliver the courses: sessions, links, homework, quizzes, results and tracking your level.'],
        ['للتواصل معك بشأن دوراتك ومواعيدها وأي تغيير فيها.', 'To contact you about your courses, their schedule and any changes.'],
        ['لا نبيع بياناتك، ولا نستخدمها للإعلانات، ولا نشاركها إلا كما هو موضّح أدناه.', 'We never sell your data, use it for advertising, or share it except as described below.']]],
      [['أساس المعالجة والموافقة', 'Legal basis and consent'], [
        ['نعالج بياناتك بناءً على موافقتك عند إنشاء الحساب، ولتنفيذ الخدمة التي طلبتها، وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.', 'We process your data based on the consent you give when creating your account and to provide the service you asked for, in line with the Saudi Personal Data Protection Law (PDPL).'],
        ['نحفظ تاريخ موافقتك، ونسخة الشروط التي وافقت عليها، وتأكيدك للسن أو لموافقة وليّ الأمر.', 'We record the date of your consent, the version of the terms you accepted, and your age or guardian confirmation.'],
        ['يمكنك سحب موافقتك في أي وقت بمراسلتنا، مع العلم أن ذلك قد يمنع استمرار الخدمة.', 'You may withdraw consent at any time by contacting us; this may stop us from continuing the service.']]],
      [['الطلاب دون ١٨ سنة', 'Students under 18'], [
        ['إذا كان عمر الطالب أقل من ١٨ سنة، فيجب أن يوافق وليّ أمره على التسجيل وعلى هذه السياسة. وبإنشاء الحساب يؤكد الطالب حصوله على هذه الموافقة.', 'If a student is under 18, a parent or guardian must agree to the registration and to this policy. By creating an account, the student confirms this agreement was given.'],
        ['يحق لوليّ الأمر أن يطلب الاطلاع على بيانات الطالب أو تصحيحها أو حذفها.', 'A parent or guardian may ask to see, correct or delete the student’s data.']]],
      [['مع من نشارك البيانات', 'Who we share data with'], [
        ['نخزّن البيانات لدى Supabase على خوادم في ستوكهولم بالسويد (الاتحاد الأوروبي)، وبإنشاء حسابك توافق على نقل بياناتك إلى هذه الخوادم مع تطبيق إجراءات حماية مناسبة.', 'We store data with Supabase on servers in Stockholm, Sweden (EU). By creating an account you agree to your data being transferred to these servers, with suitable safeguards.'],
        ['ملفات الموقع نفسها تُستضاف على GitHub Pages، وتُحمَّل الخطوط من Google Fonts، فيتصل متصفحك بهما لتحميل الصفحة دون أن نرسل إليهما بياناتك.', 'The site files are hosted on GitHub Pages and fonts load from Google Fonts, so your browser connects to them to load the page; we send them none of your data.'],
        ['Zoom للحصص المباشرة، ويوتيوب للشروحات المسجلة. عند استخدامك لهما تسري عليك سياسات الخصوصية الخاصة بهما.', 'Zoom for live sessions and YouTube for recorded explanations; their own privacy policies apply when you use them.'],
        ['مزوّد الدفع عند تفعيل الدفع الإلكتروني. تُدخَل بيانات البطاقة لدى مزوّد الدفع مباشرة، ولا نحفظها نحن.', 'A payment provider once online payment opens. Card details are entered directly with the provider; we never store them.'],
        ['الجهات الرسمية إذا طلب النظام ذلك.', 'Authorities, where required by law.']]],
      [['مدة الحفظ', 'How long we keep it'], [['نحفظ بياناتك ما دام حسابك قائماً. وإذا طلبت حذف حسابك نحذف بياناتك، إلا ما يلزمنا النظام بحفظه.', 'We keep your data while your account is active. If you ask us to delete your account, we delete your data, except what the law requires us to keep.']]],
      [['حقوقك', 'Your rights'], [['لك الحق في معرفة البيانات التي نحفظها عنك، والحصول على نسخة منها، وتصحيحها، وطلب حذفها، وسحب موافقتك. راسلنا على البريد أعلاه وسنرد عليك.', 'You may know what data we hold about you, get a copy, correct it, ask for deletion and withdraw consent. Email us at the address above and we will get back to you.']]],
      [['أمن البيانات', 'Security'], [['نستخدم اتصالاً مشفّراً، وكلمات مرور مشفّرة، وصلاحيات تمنع أي طالب من رؤية بيانات غيره. ونخطرك والجهة المختصة إذا وقع تسريب يمس بياناتك.', 'We use encrypted connections, encrypted passwords, and permissions that stop any student from seeing another’s data. We will notify you and the competent authority if a breach affects your data.']]],
      [['تحديث السياسة', 'Changes'], [['قد نحدّث هذه السياسة، وننشر التاريخ الجديد في هذه الصفحة. وإذا كان التغيير جوهرياً نطلب موافقتك من جديد.', 'We may update this policy and will show the new date on this page. For significant changes we will ask for your consent again.']]]
    ]
  },
  terms: {
    t: ['الشروط والأحكام', 'Terms and Conditions'],
    s: [
      [['القبول', 'Acceptance'], [['باستخدامك موقع «بروفيسور القدرات» وإنشاء حساب فيه، فإنك توافق على هذه الشروط وعلى سياسة الخصوصية. وإذا كان عمرك أقل من ١٨ سنة فيجب أن يوافق وليّ أمرك عليها.', 'By using “Professor Qudrat” and creating an account, you agree to these terms and to the Privacy Policy. If you are under 18, a parent or guardian must agree to them.']]],
      [['حسابك', 'Your account'], [
        ['أدخل بيانات صحيحة، واستخدم رقم جوال وبريداً يخصّانك.', 'Give accurate details and use a mobile number and email that are yours.'],
        ['الحساب شخصي لطالب واحد، ولا يجوز مشاركته أو بيعه.', 'An account is personal to one student and may not be shared or sold.'],
        ['أنت مسؤول عن سرية كلمة المرور وعن كل ما يتم من خلال حسابك.', 'You are responsible for keeping your password safe and for all activity on your account.']]],
      [['المحتوى وحقوق الملكية', 'Content and ownership'], [
        ['جميع الدروس والحصص والملفات والاختبارات والشروحات مملوكة لأكاديمية د. كرم علي.', 'All lessons, sessions, files, quizzes and explanations belong to Dr. Karam Ali Academy.'],
        ['يُسمح لك باستخدامها لدراستك الشخصية فقط، ولا يجوز تسجيل الحصص أو نسخ المحتوى أو إعادة نشره أو بيعه دون إذن مكتوب.', 'You may use them for your own study only. Recording sessions, copying, republishing or selling the content without written permission is not allowed.']]],
      [['السلوك', 'Conduct'], [['يلتزم الطالب بالاحترام في الحصص والمجموعات، ويحق لنا إيقاف أي حساب يخالف هذه الشروط أو يسيء استخدام الخدمة.', 'Students must be respectful in sessions and groups. We may suspend any account that breaks these terms or misuses the service.']]],
      [['الاختبارات والنتائج', 'Quizzes and results'], [
        ['بعض الاختبارات متاحة لمحاولة واحدة فقط لكل رقم جوال.', 'Some quizzes allow one attempt per mobile number.'],
        ['نبذل أقصى جهدنا لرفع مستواك، لكن النتيجة في الاختبار الرسمي تعتمد على اجتهادك ولا يمكن ضمان درجة محددة.', 'We do our best to raise your level, but your official test score depends on your own effort and no specific score can be guaranteed.']]],
      [['الدورات المجانية والمدفوعة', 'Free and paid courses'], [
        ['الدورة المجانية متاحة دون مقابل، ويحق لنا تعديل محتواها أو مواعيدها.', 'The free course costs nothing, and we may change its content or schedule.'],
        ['تُعلن أسعار الدورات المدفوعة وطريقة الدفع قبل فتح الدفع، والأسعار بالريال السعودي.', 'Prices and payment methods for paid courses will be announced before payment opens. Prices are in Saudi riyals.']]],
      [['الاسترجاع', 'Refunds'], [['الدورات المدفوعة غير قابلة للاسترجاع بعد إتمام الدفع. لذلك نوفّر معاينة للمنهج والدورة المجانية «أسرار الحل السريع» لتتعرّف على أسلوب التدريس قبل أن تشترك.', 'Paid courses are non-refundable once payment is completed. That is why we offer a syllabus preview and the free course “Fast-Solving Secrets”, so you can get to know the teaching style before you subscribe.'],
        ['نُعيد المبلغ في الحالتين التاليتين فقط: إذا ألغينا الدورة أو تعذّر علينا تقديمها، أو إذا خُصم المبلغ أكثر من مرة أو خُصم ولم يُفعَّل اشتراكك.', 'We refund only in these two cases: if we cancel the course or cannot deliver it, or if you were charged more than once or charged without your subscription being activated.'],
        ['لطلب ذلك راسلنا على EMAIL برقم جوالك واسم الدورة.', 'To request this, email EMAIL with your mobile number and the course name.']]],
      [['تغيير المواعيد والخدمة', 'Schedule and service changes'], [['قد تتغير مواعيد الحصص لظروف طارئة، ونعلن ذلك داخل صفحة الدورة في حسابك. وقد تتوقف الخدمة مؤقتاً للصيانة.', 'Session times may change for urgent reasons; we announce this on the course page in your account. The service may pause briefly for maintenance.']]],
      [['النظام المعمول به', 'Governing law'], [['تخضع هذه الشروط لأنظمة المملكة العربية السعودية.', 'These terms are governed by the laws of the Kingdom of Saudi Arabia.']]],
      [['التواصل', 'Contact'], [['لأي سؤال عن هذه الشروط راسلنا على: EMAIL', 'For any question about these terms, email: EMAIL']]]
    ]
  }
};
function vLegal(k) {
  const d = LEGAL[k]; const i = L === 'ar' ? 0 : 1;
  const em = `<a class="lat" dir="ltr" href="mailto:${C.email}">${C.email}</a>`;
  const fill0 = x => esc(x).replace('EMAIL', em).replace(/⟦(.+?)⟧/g, '<span class="tbd-i">$1</span>');
  const fill = x => x === 'TBD' ? `<span class="tbd">${A('لم تُحدَّد بعد: تُكتب هنا سياسة الاسترجاع بعد اتفاقنا عليها (مثلاً: استرجاع كامل قبل بدء الدورة، ولا استرجاع بعد حضور أول حصة).', 'Not decided yet: the refund policy goes here once agreed (e.g. full refund before the course starts, none after the first session).')}</span>` : fill0(x);
  return pageHead(d.t[i], '') + `<section style="padding-top:30px"><div class="wrap"><article class="box legal">
    <p class="small mute" style="margin-top:0">${A('آخر تحديث: ', 'Last updated: ')}${new Intl.DateTimeFormat(L === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(POLICY_VER))}</p>
    ${d.s.map(([h, ps]) => `<h2>${h[i]}</h2>${ps.length > 1 ? `<ul>${ps.map(p => `<li>${fill(p[i])}</li>`).join('')}</ul>` : `<p>${fill(ps[0][i])}</p>`}`).join('')}
    <p class="small mute" style="margin-bottom:0"><a href="#${k === 'privacy' ? 'terms' : 'privacy'}">${k === 'privacy' ? A('الشروط والأحكام', 'Terms and Conditions') : A('سياسة الخصوصية', 'Privacy Policy')}</a></p>
  </article></div></section>`;
}

/* ---------- router ---------- */
const routeName = () => (location.hash || '#home').slice(1);
function render() {
  clearInterval(qTimer);
  let r = routeName(); let html = '';
  const navR = r.startsWith('course-') ? 'courses' : r;
  if (r === 'home' || r === 'contact' || !r) html = vHome();
  else if (r === 'courses') html = vCourses();
  else if (r === 'free') html = vFree();
  else if (r.startsWith('course-')) html = vCourse(r.slice(7));
  else if (r === 'library') html = vLibrary();
  else if (r === 'privacy' || r === 'terms') html = vLegal(r);
  else if (r === 'login' || r === 'signup') html = user ? (location.hash = isEditor() ? 'admin' : 'student', '') : vLogin(r);
  else if (r === 'student') html = vStudent();
  else if (r.startsWith('checkout-')) html = vCheckout(r.slice(9));
  else if (r === 'admin') html = vAdmin();
  else html = vHome();
  if (!html) return;
  renderChrome(navR);
  $('#app').innerHTML = html; labelStacks($('#app'));
  if (r === 'contact') toContact(); else window.scrollTo(0, 0);
  afterRender(r);
}
const labelStacks = (el = document) => $$('table.stack', el).forEach(tb => { const hs = $$('thead th', tb).map(h => h.textContent.trim()); $$('tbody tr', tb).forEach(r => [...r.children].forEach((td, i) => { if (!td.dataset.l) td.dataset.l = hs[i] || ''; })); });
const showTab = sel => { const b = $(sel); if (b && b.parentElement.scrollWidth > b.parentElement.clientWidth) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); };
const renderPane = () => { const p = $('#pane'); if (p) { p.innerHTML = studentPane(); $$('.side [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === sTab)); showTab('.side [data-tab].on'); if (sTab === 'quiz' && db.attempts[user.phone] && !db.attempts[user.phone].submitted) startQuizTimer(); } };
const renderAPane = () => { const p = $('#apane'); if (p) { p.innerHTML = adminPane(); labelStacks(p); $$('.side [data-atab]').forEach(b => b.classList.toggle('on', b.dataset.atab === aTab)); showTab('.side [data-atab].on'); } };

/* ---------- motion (no library) ---------- */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let io, scrollFns = [];
function initReveal() {
  io && io.disconnect();
  if (reduced || !('IntersectionObserver' in window)) { $$('.rv').forEach(e => e.classList.add('in')); return; }
  root.classList.add('anim');
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  $$('.rv:not(.in)').forEach(e => io.observe(e));
}
function onScroll() { scrollFns.forEach(f => f()); }
addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
addEventListener('resize', () => requestAnimationFrame(onScroll));

function initHome() {
  // highlight sweep
  setTimeout(() => $$('.hl.pre').forEach(h => h.classList.remove('pre')), 60);
  // hero glow + symbol parallax
  const hero = $('#hero');
  if (hero && !reduced && matchMedia('(pointer:fine)').matches) {
    const glow = $('#glow'), syms = $$('.sym', hero);
    // glow follows the pointer on the GPU (transform only), eased a little so it feels smooth but never lags
    let tx = hero.clientWidth * .6, ty = hero.clientHeight * .4, cx = tx, cy = ty, nx = .5, ny = .5, raf = 0;
    glow.style.left = '0'; glow.style.top = '0';
    const step = () => {
      cx += (tx - cx) * .35; cy += (ty - cy) * .35;
      glow.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) translate(-50%,-50%)`;
      syms.forEach(s => { const d = +s.dataset.depth; s.style.translate = `${((nx - .5) * d * -14).toFixed(1)}px ${((ny - .5) * d * -14).toFixed(1)}px`; });
      raf = (Math.abs(tx - cx) > .5 || Math.abs(ty - cy) > .5) && hero.isConnected ? requestAnimationFrame(step) : 0;
    };
    step();
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      tx = e.clientX - r.left; ty = e.clientY - r.top; nx = tx / r.width; ny = ty / r.height;
      if (!raf) raf = requestAnimationFrame(step);
    });
  }
  try { initChallenge(); } catch (e) { console.error(e); }
  try { initOrbit(); } catch (e) { console.error(e); }
  // timeline: draw the line once it is on screen
  const tl = $('#tl');
  if (tl) { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { tl.classList.add('go'); o.disconnect(); } }, { threshold: .25 }); o.observe(tl); }
  // showcase: auto-advancing steps (click to pick), screen unfolds while scrolling in
  const stage = $('#screen');
  clearInterval(showT); stepN = 0;
  if (stage) showT = setInterval(() => { if (Date.now() < holdUntil) return; pickStep((stepN + 1) % 4, true); }, 3200);
  scrollFns = [() => {
    if (stage && !reduced) { const vh = innerHeight; const r = stage.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (r.top - vh * .25) / (vh * .55))); stage.style.transform = `rotateX(${p * 20}deg) scale(${1 - p * .05})`; }
  }];
  onScroll();
}

let showT, stepN = 0, holdUntil = 0, orbRAF = 0;
// hero: items travel an ellipse around the doctor, passing behind him (top half) and in front (bottom half)
function initOrbit() {
  const box = $('#orbit'); if (!box) return;
  const its = $$('.oi', box), n = its.length, T = 42000, t0 = performance.now();
  let W = box.clientWidth, H = box.clientHeight;
  const ro = new ResizeObserver(() => { W = box.clientWidth; H = box.clientHeight; }); ro.observe(box);
  its.forEach(el => { el.style.left = '0'; el.style.top = '0'; });
  const tN = $('#hTimeN'); let lastV = -1;
  const place = now => {
    if (!box.isConnected) { ro.disconnect(); return; }
    const base = reduced ? 0 : ((now - t0) / T) * Math.PI * 2;
    its.forEach((el, i) => {
      const a = base + (i / n) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
      const depth = (1 - c) / 2; // 0 = far back, 1 = front
      const nar = W < 420, x = W * (0.5 + (nar ? 0.4 : 0.52) * sn), y = H * (0.53 - (nar ? 0.25 : 0.29) * c);
      const z = c < 0 ? '6' : '2';
      if (el.style.zIndex !== z) el.style.zIndex = z;
      el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) translate(-50%,-50%) scale(${(0.72 + 0.34 * depth).toFixed(4)})`;
      el.style.opacity = (0.55 + 0.45 * depth).toFixed(3);
    });
    if (tN) { const v = reduced ? 20 : 20 - Math.floor(((now - t0) / 1000) % 20); if (v !== lastV) { lastV = v; tN.textContent = L === 'ar' ? String(v).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : v; } }
    if (!reduced) orbRAF = requestAnimationFrame(place);
  };
  place(performance.now());
}
function pickStep(n, auto) {
  stepN = n; if (!auto) holdUntil = Date.now() + 9000;
  $$('[data-st]').forEach(s => s.classList.toggle('on', +s.dataset.st === n));
  $$('[data-scr]').forEach(s => s.classList.toggle('on', +s.dataset.scr === n));
}

/* Arabic-Indic digits everywhere in Arabic mode */
const AR_D = '٠١٢٣٤٥٦٧٨٩';
const SKIP = 'SCRIPT,STYLE,TEXTAREA,INPUT,OPTION';
function arabize(node) {
  if (L !== 'ar' || !node) return;
  const fix = tn => { const p = tn.parentElement; if (!p || p.closest('.lat, script, style, textarea')) return; if (/[0-9]/.test(tn.nodeValue)) tn.nodeValue = tn.nodeValue.replace(/[0-9]/g, d => AR_D[d]); };
  if (node.nodeType === 3) return fix(node);
  if (node.nodeType !== 1 || node.matches?.(SKIP)) return;
  const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) fix(n);
}
new MutationObserver(ms => { if (L !== 'ar') return; ms.forEach(m => { if (m.type === 'characterData') arabize(m.target); else m.addedNodes.forEach(arabize); }); })
  .observe(document.body, { childList: true, subtree: true, characterData: true });

/* speed challenge */
const CH = () => [
  { s: A('قارن بين القيمتين:<div class="cmp"><div><small>القيمة الأولى</small><span class="frac"><i>٧</i><i>٨</i></span></div><b>؟</b><div><small>القيمة الثانية</small><span class="frac"><i>٦</i><i>٧</i></span></div></div>', 'Compare the two quantities:<div class="cmp"><div><small>Quantity A</small><span class="frac"><i>7</i><i>8</i></span></div><b>?</b><div><small>Quantity B</small><span class="frac"><i>6</i><i>7</i></span></div></div>'), o: [t('qqA'), t('qqB'), t('qqC'), t('qqD')], c: 0, x: t('qqSecret') },
  { s: A('كم يساوي ٢٥٪ من ٨٤؟', 'What is 25% of 84?'), o: ['١٦', '٢١', '٢٤', '٢٨'], c: 1, x: A('٢٥٪ تعني الربع. ربع ٨٤: نصف ٨٤ = ٤٢، ونصفها = ٢١. دون ضرب أو قسمة طويلة.', '25% is a quarter. Half of 84 is 42, half again is 21. No long multiplication.') },
  { s: A('٩٩ × ٧ = ؟', '99 × 7 = ?'), o: ['٦٨٣', '٦٩٣', '٧٠٣', '٦٩٧'], c: 1, x: A('٩٩ = ١٠٠ − ١، إذن ٧٠٠ − ٧ = ٦٩٣. السر: قرّب إلى أقرب عدد سهل ثم صحّح.', '99 = 100 − 1, so 700 − 7 = 693. The secret: round to an easy number, then correct.') }
];
let chT;
function initChallenge() {
  const box = $('#ch'); if (!box) return;
  const qs = CH(), N = 20, res = [];
  let i = 0, left = N, started = false;
  const draw = () => {
    clearInterval(chT);
    if (i >= qs.length) {
      const ok = res.filter(Boolean).length;
      box.innerHTML = `<div class="ch-top"><div class="dots">${res.map(r => `<i class="${r ? 'ok' : 'bad'}"></i>`).join('')}</div></div>
        <div class="ch-end"><b>${ok} / ${qs.length}</b><p style="color:#d6deea;font-size:18px">${A('هذه الأسرار وأكثر في الدورة المجانية «أسرار الحل السريع».', 'These secrets and more are in the free course “Fast-Solving Secrets”.')}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#free">${t('ctaFree')}</a><button class="btn ghost" id="chAgain">${A('أعد التحدي', 'Try again')}</button></div></div>`;
      return;
    }
    const q = qs[i]; left = N;
    box.innerHTML = `<div class="ch-top"><div class="dots">${qs.map((_, j) => `<i class="${j < i ? (res[j] ? 'ok' : 'bad') : j === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="ringt"><svg viewBox="0 0 80 80"><circle class="bg" cx="40" cy="40" r="34"/><circle class="fg" id="chRing" cx="40" cy="40" r="34" stroke-dasharray="213.6" stroke-dashoffset="0"/></svg><b id="chNum">${N}</b></div></div>
      <div class="ch-stem">${q.s}</div><div class="ch-opts">${q.o.map((o, j) => `<button data-o="${j}">${o}</button>`).join('')}</div><div id="chSec"></div>`;
    if (started) tick();
  };
  const tick = () => { clearInterval(chT); chT = setInterval(() => { left--; const r = $('#chRing'), n = $('#chNum'); if (!r) return clearInterval(chT);
    n.textContent = Math.max(0, left); r.style.strokeDashoffset = 213.6 * (1 - left / N); if (left <= 5) r.style.stroke = '#D985B4';
    if (left <= 0) answer(-1); }, 1000); };
  const answer = j => {
    clearInterval(chT); const q = qs[i]; const ok = j === q.c; res[i] = ok;
    $$('.ch-opts button', box).forEach(b => { b.disabled = true; const k = +b.dataset.o; if (k === q.c) b.classList.add('right'); else if (k === j) b.classList.add('wrong'); });
    $('#chSec').innerHTML = `<div class="ch-secret"><strong>${ok ? A('صح! ', 'Correct! ') : j < 0 ? A('انتهى الوقت. ', 'Time is up. ') : A('اقتربت! ', 'Close! ')}${A('سر الحل: ', 'The secret: ')}</strong>${q.x}
      <div style="margin-top:12px"><button class="btn sm blue" id="chNext">${i < qs.length - 1 ? A('السؤال التالي', 'Next question') : A('اعرض نتيجتك', 'See your result')}</button></div></div>`;
  };
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o !== undefined && !b.disabled) answer(+b.dataset.o);
    else if (b.id === 'chNext') { i++; draw(); }
    else if (b.id === 'chAgain') { i = 0; res.length = 0; draw(); }
  };
  draw();
  const o = new IntersectionObserver(es => { if (es[0].isIntersecting && !started) { started = true; tick(); o.disconnect(); } }, { threshold: .5 }); o.observe(box);
}

function afterRender(r) {
  clearInterval(chT); clearInterval(showT); cancelAnimationFrame(orbRAF); scrollFns = [];
  arabize(document.body);
  initReveal();
  if (r === 'home' || r === 'contact' || !r) { try { initHome(); } catch (e) { console.error(e); } }
  if (r === 'student' && sTab === 'quiz' && user && db.attempts[user.phone] && !db.attempts[user.phone].submitted) startQuizTimer();
}

/* ---------- events (delegated) ---------- */
document.addEventListener('click', e => {
  const st = e.target.closest('[data-st]'); if (st) { pickStep(+st.dataset.st); return; }
  const tg = e.target.closest('button, a'); if (!tg) return;
  if (tg.dataset.next) sessionStorage.setItem('pq_next', tg.dataset.next);
  if (tg.id === 'regMe' && user) { const ac = db.accounts.find(x => x.phone === user.phone) || {}; if (!db.regs.find(r => r.phone === user.phone)) db.regs.push({ name: user.name, phone: user.phone, email: ac.email || '', at: localISO(new Date()), course: 'secrets' }); save(); $('#regBox').innerHTML = regDone(); return; }
  if (tg.dataset.go) { e.preventDefault(); $('#' + tg.dataset.go)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); return; }
  if (tg.tagName === 'A' && tg.getAttribute('href') === (location.hash || '#home') && !tg.target) { e.preventDefault(); render(); return; }
  if (tg.id === 'langBtn') { L = L === 'ar' ? 'en' : 'ar'; store.set('pq_lang', L); render(); return; }
  if (tg.id === 'themeBtn') { setTheme(isDark() ? 'light' : 'dark'); tg.innerHTML = ic(isDark() ? 'sun' : 'moon'); return; }
  if (tg.id === 'menuBtn') { setMenu(!$('#nav').classList.contains('open')); return; }
  if (tg.closest('#nav') && tg.tagName === 'A') $('#nav').classList.remove('open');
  if (tg.dataset.ctab) { $$('[data-ctab]').forEach(b => b.classList.toggle('on', b === tg)); $('#ctabs').innerHTML = courseTab(tg.dataset.ctab); return; }
  if (tg.dataset.tab) { sTab = tg.dataset.tab; renderPane(); return; }
  if (tg.id === 'logout') { user = null; store.set('pq_user', null); if (CL.on) { CL.editor = false; CL.sb.auth.signOut(); } if (location.hash === '#home') render(); else location.hash = 'home'; return; }
  if (tg.dataset.done) { const p = db.progress[user.phone] ||= {}; p[tg.dataset.done] = !p[tg.dataset.done]; save(); renderPane(); return; }
  if (tg.dataset.book) { const b = db.bookings[user.phone] ||= []; if (!b.includes(tg.dataset.book)) b.push(tg.dataset.book); save(); renderPane(); toast(t('booked')); return; }
  if (tg.id === 'qStart') { db.attempts[user.phone] = { start: Date.now(), answers: {}, submitted: false }; save(); renderPane(); return; }
  if (tg.id === 'demoEditor' && !CL.on) { user = { name: 'د. كرم علي', phone: C.wa }; store.set('pq_user', user); location.hash = 'admin'; return; }
  if (tg.dataset.delv) { db.videos = db.videos.filter(v => v.id !== tg.dataset.delv); save(); renderAPane(); return; }
  if (tg.dataset.dele) { db.editors = db.editors.filter(v => v.phone !== tg.dataset.dele); save(); renderAPane(); return; }
  if (tg.dataset.atab) { aTab = tg.dataset.atab; renderAPane(); return; }
  const del = (k, arr) => { if (tg.dataset[k]) { db[arr] = db[arr].filter(x => x.id !== tg.dataset[k]); save(); renderAPane(); return true; } };
  if (del('delc', 'courses') || del('dell', 'lessons') || del('dels', 'sessions') || del('delh', 'homework')) return;
  if (tg.dataset.delq) { db.quiz.questions = db.quiz.questions.filter(x => x.id !== tg.dataset.delq); save(); renderAPane(); return; }
  if (tg.dataset.retry) { delete db.attempts[tg.dataset.retry]; save(); renderAPane(); toast(t('savedOk')); return; }
  if (tg.id === 'resetDb') { $('#resetAsk').classList.remove('hide'); return; }
  if (tg.id === 'resetNo') { $('#resetAsk').classList.add('hide'); return; }
  if (tg.id === 'resetYes' && !CL.on) { db = defaults(); save(); renderAPane(); toast(t('savedOk')); return; }
});

const setTr = (o, v) => { const n = typeof o === 'object' && o ? { ...o } : { ar: o || '', en: o || '' }; n[L] = v; if (!n.ar) n.ar = v; return n; };
const fd = f => Object.fromEntries(new FormData(f));
const readFile = file => new Promise(res => { if (!file || !file.size) return res(null); if (!file.type.startsWith('image/') || file.size > 1.5e6) return res({ name: file.name });
  const fr = new FileReader(); fr.onload = () => { const img = new Image(); img.onload = () => { const s = Math.min(1, 640 / img.width); const c = document.createElement('canvas'); c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res({ name: file.name, img: c.toDataURL('image/jpeg', .7) }); }; img.onerror = () => res({ name: file.name }); img.src = fr.result; }; fr.readAsDataURL(file); });

document.addEventListener('submit', async e => {
  const f = e.target; e.preventDefault();
  if (f.id === 'loginForm') {
    const up = f.dataset.mode === 'signup'; const err = $('#lErr'); err.style.color = '#B04E86';
    const bad = m => { err.innerHTML = m; };
    const hash = async v => { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('pq|' + v)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (_) { return 'p:' + btoa(unescape(encodeURIComponent(v))); } };
    const pass = $('#lPass').value;
    if (up && !($('#lAgree').checked && $('#lAgree2').checked)) return bad(A('للمتابعة، وافق على الشروط وسياسة الخصوصية، وأكّد أن عمرك ١٨ سنة أو أكثر أو أن وليّ أمرك موافق.', 'To continue, agree to the Terms and Privacy Policy, and confirm you are 18 or older or that your parent/guardian agrees.'));
    if (CL.on) return cloudAuth(up, pass, bad);
    if (up) {
      const name = $('#lName').value.trim(), email = $('#lEmail').value.trim().toLowerCase(), phone = normPhone($('#lPhone').value), pass2 = $('#lPass2').value;
      if (!name) return bad(A('اكتب اسمك.', 'Enter your name.'));
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad(A('اكتب بريداً إلكترونياً صحيحاً.', 'Enter a valid email.'));
      if (phone.length < 9) return bad(t('phoneBad'));
      if (pass.length < 6) return bad(A('كلمة المرور ٦ أحرف على الأقل.', 'Password must be at least 6 characters.'));
      if (pass !== pass2) return bad(A('كلمتا المرور غير متطابقتين.', 'Passwords do not match.'));
      const low = name.toLowerCase();
      if (db.accounts.some(x => (x.email || '').toLowerCase() === email)) return bad(A('هذا البريد مسجّل بالفعل. <a href="#login">سجّل دخولك</a>', 'This email is already registered. <a href="#login">Log in</a>'));
      if (db.accounts.some(x => (x.name || '').trim().toLowerCase() === low && x.pass)) return bad(A('هذا الاسم مستخدم. أضف اسم العائلة مثلاً.', 'This name is taken. Try adding your family name.'));
      if (db.accounts.some(x => x.phone === phone && x.pass)) return bad(A('رقم الجوال مسجّل بالفعل. <a href="#login">سجّل دخولك</a>', 'This mobile number is already registered. <a href="#login">Log in</a>'));
      db.accounts = db.accounts.filter(x => !(x.phone === phone && !x.pass));
      const acc = { name, email, phone, pass: await hash(pass), at: localISO(new Date()), consent: { at: new Date().toISOString(), ver: POLICY_VER, age_ok: true } }; db.accounts.push(acc); save();
      const ed = db.editors.find(x => x.phone === phone);
      user = { name, phone }; store.set('pq_user', user); location.hash = ed ? 'admin' : (sessionStorage.getItem('pq_next') || 'student'); sessionStorage.removeItem('pq_next'); return;
    }
    const id = $('#lId').value.trim().toLowerCase();
    if (!id || !pass) return bad(A('اكتب الاسم أو البريد أو رقم الجوال، وكلمة المرور.', 'Enter your name, email or mobile number, and password.'));
    const ph = normPhone(id); const acc = db.accounts.find(x => x.pass && ((x.email || '').toLowerCase() === id || (x.name || '').trim().toLowerCase() === id || (ph.length >= 9 && x.phone === ph)));
    if (!acc || acc.pass !== await hash(pass)) return bad(A('بيانات الدخول أو كلمة المرور غير صحيحة. <a href="#signup">ليس لديك حساب؟</a>', 'Wrong login details or password. <a href="#signup">No account yet?</a>'));
    const ed = db.editors.find(x => x.phone === acc.phone);
    user = { name: acc.name, phone: acc.phone }; store.set('pq_user', user); location.hash = ed ? 'admin' : (sessionStorage.getItem('pq_next') || 'student'); sessionStorage.removeItem('pq_next'); return;
  }
  if (f.id === 'regForm') {
    const isReg = true; const name = $('#rName').value.trim(); const phone = normPhone($('#rPhone').value);
    const err = $('#rErr');
    if (!name || phone.length < 9) { err.textContent = !name ? t('name') + '?' : t('phoneBad'); err.style.color = '#B04E86'; return; }
    user = { name, phone }; store.set('pq_user', user); if (!db.accounts.find(x => x.phone === phone)) db.accounts.push({ name, phone, at: localISO(new Date()) });
    if (isReg) { if (!db.regs.find(r => r.phone === phone)) db.regs.push({ name, phone, email: $('#rEmail').value.trim(), at: localISO(new Date()), course: 'secrets' }); save(); $('#regBox').innerHTML = regDone(); renderChrome('free'); }
    else location.hash = 'student';
    return;
  }
  if (f.dataset.hw) {
    const d = fd(f); const file = f.querySelector('input[type=file]').files[0]; const fi = await readFile(file);
    if (!d.text.trim() && !fi) return;
    db.subs.push({ id: uid(), hw: f.dataset.hw, phone: user.phone, name: user.name, text: d.text.trim(), fileName: fi?.name || '', img: fi?.img || '', at: localISO(new Date()) });
    if (!save()) { const s = db.subs[db.subs.length - 1]; s.img = ''; save(); }
    renderPane(); toast(t('submitted')); return;
  }
  if (f.id === 'quizForm') { submitQuiz(); return; }
  if (!isEditor()) return;
  const d = fd(f);
  if (f.id === 'addVideo') { db.videos.push({ id: uid(), url: d.url.trim(), title: d.title.trim(), sec: +d.sec }); save(); renderAPane(); toast(t('savedOk')); return; }
  if (f.id === 'addEditor') { const ph = normPhone(d.phone); if (ph.length < 9) return toast(t('phoneBad')); if (!db.editors.some(x => x.phone === ph)) db.editors.push({ name: d.name.trim(), phone: ph }); save(); renderAPane(); toast(t('savedOk')); return; }
  if (f.dataset.ac) { const c = course(f.dataset.ac); c.title = setTr(c.title, d.title); c.desc = setTr(c.desc, d.desc); c.kind = d.kind; c.price = d.price ?? c.price; c.status = d.status; }
  else if (f.id === 'addCourse') db.courses.push({ id: 'c-' + uid(), kind: d.kind, status: 'soon', price: '', title: { ar: d.title, en: d.title }, desc: { ar: '', en: '' } });
  else if (f.id === 'addLesson') db.lessons.push({ id: uid(), course: d.course, min: +d.min || 0, video: d.video, title: { ar: d.title, en: d.title } });
  else if (f.dataset.as) { const s = db.sessions.find(x => x.id === f.dataset.as); s.title = setTr(s.title, d.title); s.course = d.course; s.when = d.when; s.zoom = d.zoom; }
  else if (f.id === 'addSession') db.sessions.push({ id: uid(), course: d.course, when: d.when, zoom: d.zoom, title: { ar: d.title, en: d.title } });
  else if (f.id === 'addHw') db.homework.push({ id: uid(), course: d.course, due: d.due, title: { ar: d.title, en: d.title }, body: { ar: d.body, en: d.body } });
  else if (f.dataset.grade) { const s = db.subs.find(x => x.id === f.dataset.grade); s.grade = d.grade; s.note = d.note; }
  else if (f.id === 'quizMeta') { db.quiz.title = setTr(db.quiz.title, d.title); db.quiz.minutes = Math.max(1, +d.minutes || 10); }
  else if (f.id === 'addQ') db.quiz.questions.push({ id: uid(), stem: d.stem, opts: [d.o0, d.o1, d.o2, d.o3], c: +d.c, ex: d.ex });
  else return;
  save(); renderAPane(); toast(t('savedOk'));
});

document.addEventListener('change', e => {
  const i = e.target; const f = i.closest('#quizForm'); if (!f || i.type !== 'radio') return;
  const a = db.attempts[user.phone]; if (!a || a.submitted) return;
  a.answers[i.name] = +i.value; save(); const s = $('#qSaved'); if (s) { s.textContent = '✓ ' + t('saved'); }
});

/* ---------- cloud (Supabase): active only when config.js sets window.PQ_CLOUD ---------- */
const SITE_KEYS = ['courses', 'lessons', 'sessions', 'homework', 'exams', 'quiz', 'videos', 'pay'];
const J = v => JSON.stringify(v ?? null);
const cloudSnap = () => {
  const ph = user && user.phone;
  CL.last = {
    site: J(Object.fromEntries(SITE_KEYS.map(k => [k, db[k]]))),
    editors: J(db.editors), subs: Object.fromEntries(db.subs.map(x => [x.id, J([x.grade, x.note])])),
    regs: new Set(db.regs.map(r => r.phone + '|' + r.course)),
    me: ph ? J([db.progress[ph] || {}, db.bookings[ph] || [], db.attempts[ph] || null]) : '',
    attempts: Object.keys(db.attempts)
  };
};
const cloudErr = e => { if (e) { console.warn('[cloud]', e); toast(A('تعذّر الحفظ على الخادم. تحقّق من الاتصال وحاول مجدداً.', 'Could not save to the server. Check your connection and try again.')); } return e; };

async function cloudLoad() {
  const sb = CL.sb;
  const { data: site } = await sb.from('site').select('content').eq('id', 1).maybeSingle();
  const c = site && site.content || {};
  if (c.courses) SITE_KEYS.forEach(k => { if (c[k] !== undefined) db[k] = c[k]; });
  const { data: { session } } = await sb.auth.getSession();
  CL.editor = false; db.regs = []; db.subs = []; db.accounts = []; db.progress = {}; db.bookings = {}; db.attempts = {};
  if (!session) { user = null; store.set('pq_user', null); return; }
  const uidv = session.user.id;
  const { data: me } = await sb.from('profiles').select('*').eq('id', uidv).maybeSingle();
  if (!me) { user = null; store.set('pq_user', null); return; }
  user = { name: me.name, phone: me.phone }; store.set('pq_user', user);
  db.accounts = [{ name: me.name, email: me.email, phone: me.phone, at: me.created_at }];
  const { data: ed } = await sb.rpc('is_editor'); CL.editor = !!ed;
  const [regs, subs, sd] = await Promise.all([sb.from('regs').select('*'), sb.from('subs').select('*').order('created_at'), sb.from('student_data').select('*')]);
  db.regs = (regs.data || []).map(r => ({ name: r.name, phone: r.phone, email: r.email, at: r.at, course: r.course }));
  db.subs = (subs.data || []).map(x => ({ id: x.id, hw: x.hw, phone: x.phone, name: x.name, text: x.text || '', fileName: x.file_name || '', img: x.img || '', at: x.at, grade: x.grade ?? undefined, note: x.note ?? undefined }));
  (sd.data || []).forEach(r => { db.progress[r.phone] = r.progress || {}; db.bookings[r.phone] = r.bookings || []; if (r.attempt) db.attempts[r.phone] = r.attempt; });
  if (CL.editor) {
    const [eds, profs] = await Promise.all([sb.from('editors').select('*'), sb.from('profiles').select('*').order('created_at')]);
    if (eds.data) db.editors = eds.data.map(e => ({ name: e.name, phone: e.phone, email: e.email || '' }));
    if (profs.data) db.accounts = profs.data.map(p => ({ name: p.name, email: p.email, phone: p.phone, at: p.created_at }));
    if (!c.courses) { CL.last = {}; await sb.from('site').update({ content: Object.fromEntries(SITE_KEYS.map(k => [k, db[k]])), updated_at: new Date().toISOString() }).eq('id', 1); }
  }
}

async function cloudBoot() {
  CL.sb = window.supabase.createClient(window.PQ_CLOUD.url, window.PQ_CLOUD.key);
  CL.on = true; render();
  try { await cloudLoad(); } catch (e) { console.warn('[cloud] load', e); }
  store.set(DB_KEY, db); cloudSnap(); render();
}

async function cloudPush() {
  const sb = CL.sb, L0 = CL.last; if (!sb) return;
  const jobs = [];
  if (CL.editor) {
    const site = Object.fromEntries(SITE_KEYS.map(k => [k, db[k]]));
    if (J(site) !== L0.site) jobs.push(sb.from('site').update({ content: site, updated_at: new Date().toISOString() }).eq('id', 1));
    if (J(db.editors) !== L0.editors) {
      const old = JSON.parse(L0.editors || '[]'), now = db.editors;
      const gone = old.filter(o => !now.some(n => n.phone === o.phone)).map(o => o.phone);
      const added = now.filter(n => !old.some(o => o.phone === n.phone)).map(n => ({ phone: n.phone, name: n.name }));
      if (gone.length) jobs.push(sb.from('editors').delete().in('phone', gone));
      if (added.length) jobs.push(sb.from('editors').insert(added));
    }
    db.subs.forEach(x => { const k = J([x.grade, x.note]); if (L0.subs[x.id] && L0.subs[x.id] !== k) jobs.push(sb.from('subs').update({ grade: x.grade ?? null, note: x.note ?? null }).eq('id', x.id)); });
    (L0.attempts || []).filter(p => !db.attempts[p] && p !== user.phone).forEach(p => jobs.push(sb.from('student_data').update({ attempt: null }).eq('phone', p)));
  }
  if (user) {
    const ph = user.phone, ac = db.accounts.find(x => x.phone === ph) || {};
    db.regs.filter(r => r.phone === ph && !L0.regs.has(r.phone + '|' + r.course)).forEach(r => jobs.push(sb.from('regs').insert({ course: r.course, name: user.name, phone: ph, email: ac.email || r.email || '', at: r.at })));
    db.subs.filter(x => x.phone === ph && !L0.subs[x.id]).forEach(x => jobs.push(sb.from('subs').insert({ id: x.id, hw: x.hw, name: user.name, phone: ph, text: x.text, file_name: x.fileName, img: x.img, at: x.at })));
    const me = J([db.progress[ph] || {}, db.bookings[ph] || [], db.attempts[ph] || null]);
    if (me !== L0.me) { const { data: s } = await sb.auth.getSession(); if (s.session) jobs.push(sb.from('student_data').upsert({ user_id: s.session.user.id, phone: ph, progress: db.progress[ph] || {}, bookings: db.bookings[ph] || [], attempt: db.attempts[ph] || null, updated_at: new Date().toISOString() })); }
  }
  cloudSnap();
  const res = await Promise.all(jobs); const bad = res.find(r => r && r.error); if (bad) cloudErr(bad.error);
}

async function cloudAuth(up, pass, bad) {
  const sb = CL.sb; const btn = $('#loginForm button[type=submit]'); if (btn) btn.disabled = true;
  const done = () => { if (btn) btn.disabled = false; };
  try {
    if (up) {
      const name = $('#lName').value.trim(), email = $('#lEmail').value.trim().toLowerCase(), phone = normPhone($('#lPhone').value), pass2 = $('#lPass2').value;
      if (!name) return bad(A('اكتب اسمك.', 'Enter your name.'));
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad(A('اكتب بريداً إلكترونياً صحيحاً.', 'Enter a valid email.'));
      if (phone.length < 9) return bad(t('phoneBad'));
      if (pass.length < 6) return bad(A('كلمة المرور ٦ أحرف على الأقل.', 'Password must be at least 6 characters.'));
      if (pass !== pass2) return bad(A('كلمتا المرور غير متطابقتين.', 'Passwords do not match.'));
      const { data: taken } = await sb.rpc('signup_taken', { p_name: name, p_email: email, p_phone: phone });
      if (taken && taken.includes('email')) return bad(A('هذا البريد مسجّل بالفعل. <a href="#login">سجّل دخولك</a>', 'This email is already registered. <a href="#login">Log in</a>'));
      if (taken && taken.includes('phone')) return bad(A('رقم الجوال مسجّل بالفعل. <a href="#login">سجّل دخولك</a>', 'This mobile number is already registered. <a href="#login">Log in</a>'));
      if (taken && taken.includes('name')) return bad(A('هذا الاسم مستخدم. أضف اسم العائلة مثلاً.', 'This name is taken. Try adding your family name.'));
      const { data, error } = await sb.auth.signUp({ email, password: pass, options: { data: { name, phone, consent_ver: POLICY_VER, age_ok: true } } });
      if (error && /consent_required/.test(error.message || '')) return bad(A('للمتابعة، وافق على الشروط وسياسة الخصوصية، وأكّد أن عمرك ١٨ سنة أو أكثر أو أن وليّ أمرك موافق.', 'To continue, agree to the Terms and Privacy Policy, and confirm you are 18 or older or that your parent/guardian agrees.'));
      if (error) return bad(A('تعذّر إنشاء الحساب: ', 'Could not create the account: ') + esc(error.message));
      if (!data.session) return bad(A('أرسلنا رابط تفعيل إلى بريدك. افتحه ثم سجّل دخولك.', 'We sent an activation link to your email. Open it, then log in.'));
    } else {
      const id = $('#lId').value.trim();
      if (!id || !pass) return bad(A('اكتب الاسم أو البريد أو رقم الجوال، وكلمة المرور.', 'Enter your name, email or mobile number, and password.'));
      const { data: email } = await sb.rpc('login_email', { p_id: id, p_phone: normPhone(id) });
      const { error } = email ? await sb.auth.signInWithPassword({ email, password: pass }) : { error: 1 };
      if (error) return bad(A('بيانات الدخول أو كلمة المرور غير صحيحة. <a href="#signup">ليس لديك حساب؟</a>', 'Wrong login details or password. <a href="#signup">No account yet?</a>'));
    }
    await cloudLoad(); store.set(DB_KEY, db); cloudSnap();
    location.hash = isEditor() ? 'admin' : (sessionStorage.getItem('pq_next') || 'student'); sessionStorage.removeItem('pq_next'); render();
  } catch (e) { console.warn(e); bad(A('تعذّر الاتصال بالخادم. حاول مجدداً.', 'Could not reach the server. Try again.')); }
  finally { done(); }
}

// mobile menu: toggle with an X icon; tapping outside or scrolling closes it; tapping the current page goes to its top
function setMenu(open) { const n = $('#nav'), b = $('#menuBtn'); if (!n || !b) return; n.classList.toggle('open', open); b.setAttribute('aria-expanded', open); b.innerHTML = ic(open ? 'close' : 'menu'); b.blur(); }
document.addEventListener('click', e => { if ($('#nav.open') && !e.target.closest('#nav, #menuBtn')) setMenu(false); }, true);
addEventListener('scroll', () => { if ($('#nav.open') && Math.abs(scrollY - (window.__menuY ?? scrollY)) > 40) setMenu(false); }, { passive: true });
document.addEventListener('click', e => { const a = e.target.closest('#nav a, a.logo'); if (!a) return; window.__menuY = scrollY; setTimeout(() => setMenu(false), 0); const h = a.getAttribute('href'); if (h && h !== '#contact' && h === location.hash) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); } });
document.addEventListener('click', e => { const b = e.target.closest('#menuBtn'); if (b) window.__menuY = scrollY; }, true);
// contact: scroll after layout settles (images, hero and reveal animations change heights on mobile)
function toContact() { const go = () => { const el = $('#contact .sec-head') || $('#contact'); if (!el || location.hash !== '#contact') return; const hh = ($('#top')?.offsetHeight || 70) + 10; window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - hh), behavior: 'auto' }); }; go(); requestAnimationFrame(go); [250, 700, 1400].forEach(ms => setTimeout(go, ms)); }
document.addEventListener('click', e => { const a = e.target.closest('a[href="#contact"]'); if (a && location.hash === '#contact') { e.preventDefault(); $('#nav.open') && $('#nav').classList.remove('open'); toContact(); } });
addEventListener('load', () => { if (location.hash === '#contact') toContact(); });
addEventListener('hashchange', render);
if (window.PQ_CLOUD && window.supabase) cloudBoot(); else render();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!root.dataset.theme) renderChrome(routeName()); });
// header behaviour (all pages): clear over the hero, hides on scroll down, returns on scroll up
(() => {
  let lastY = scrollY, acc = 0, ticking = false, hidden = false, clear = null;
  const upd = () => {
    ticking = false;
    const h = $('#top'); if (!h) return;
    const y = Math.max(0, scrollY), d = y - lastY; lastY = y;
    const c = y < 12; // transparent only at the very top of the page
    if (c !== clear) { clear = c; h.classList.toggle('clear', c); }
    if ((d > 0) !== (acc > 0)) acc = 0; // direction changed: restart the count
    acc += d;
    let want = hidden;
    if (y < 90 || $('#nav.open')) want = false;
    else if (acc > 24) want = true;
    else if (acc < -10) want = false;
    if (want !== hidden) { hidden = want; h.classList.toggle('up', want); }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('hashchange', () => setTimeout(() => { lastY = scrollY; acc = 0; upd(); }, 60));
  setTimeout(upd, 60);
})();
}

document.addEventListener('change', e => { const i = e.target; if (i.matches && i.matches('.filepick input')) { const f = i.files && i.files[0]; i.nextElementSibling.querySelector('i').textContent = f ? f.name : A('لم يُختر ملف', 'No file chosen'); } });
