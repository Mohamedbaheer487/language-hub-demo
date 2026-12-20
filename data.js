/* The Language Hub, Downtown Cairo - demo content. English opens first.
   No photos on its Google profile yet: all images and videos are free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'lh', lang: 'en',
 name: { ar: 'ذا لانجويدج هب', en: 'The Language Hub' }, sub: { ar: 'كورسات لغات · وسط البلد', en: 'Language courses · Downtown Cairo' },
 title: { ar: 'ذا لانجويدج هب | كورسات ألماني وفرنساوي وإسباني وإنجليزي في وسط البلد', en: 'The Language Hub | German, French, Spanish & English courses in Downtown Cairo' },
 phone: '01099062050', phoneShow: '010 9906 2050', wa: '201099062050',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=The+Language+Hub+Downtown+Cairo']],
 rating: '4.5', ratingTxt: { ar: '424 تقييمًا على جوجل', en: '424 Google reviews' },
 stats: [{ v: '4', ar: 'لغات', en: 'languages' }, { v: '424', ar: 'تقييم على جوجل', en: 'Google reviews' }, { v: 'A1–C1', ar: 'كل المستويات', en: 'all levels' }, { v: '3 min', ar: 'اختبار تحديد المستوى', en: 'placement test' }],
 marquee: { ar: ['ألماني', 'فرنساوي', 'إسباني', 'إنجليزي', 'محادثة مجانية', 'أونلاين وفي الفصل', 'قدام الجامعة الأمريكية'], en: ['German', 'French', 'Spanish', 'English', 'Free conversation classes', 'Online & in class', 'Across from AUC'] },
 hero: { mode: 'cine', wide: 'class-w', v: ['teach', 'study', 'group'] },
 cats: [{ id: 'lang', ar: 'اللغات', en: 'Languages' }, { id: 'more', ar: 'أكتر', en: 'More' }],
 services: [
  { id: 'german', cat: 'lang', v: 'class', ar: 'ألماني', en: 'German', dAr: 'من A1 لحد C1، للسفر والدراسة والشغل.', dEn: 'From A1 to C1, for travel, study and work.', meta: [{ ar: 'A1–C1', en: 'A1–C1' }], incAr: ['جروبات صغيرة', 'تمارين يومية', 'محادثة'], incEn: ['Small groups', 'Daily tasks', 'Conversation'] },
  { id: 'french', cat: 'lang', v: 'notes', ar: 'فرنساوي', en: 'French', dAr: 'بمنهج المركز الثقافي الفرنسي وتمارين يومية قصيرة.', dEn: 'Following the French cultural centre curriculum, with short daily tasks.', meta: [{ ar: 'منهج معتمد', en: 'Set curriculum' }], incAr: ['منهج', 'تمارين', 'محادثة'], incEn: ['Curriculum', 'Tasks', 'Conversation'] },
  { id: 'spanish', cat: 'lang', v: 'alphabet', ar: 'إسباني', en: 'Spanish', dAr: 'أول خطوة للسفر لإسبانيا وأمريكا اللاتينية.', dEn: 'Your first step to Spain and Latin America.', meta: [{ ar: 'للسفر', en: 'For travel' }], incAr: ['أساسيات', 'نطق', 'محادثة'], incEn: ['Basics', 'Pronunciation', 'Conversation'] },
  { id: 'english', cat: 'lang', v: 'tutor', ar: 'إنجليزي', en: 'English', dAr: 'جنرال وبيزنس ومحادثة.', dEn: 'General, business and conversation.', meta: [{ ar: 'كل المستويات', en: 'All levels' }], incAr: ['جرامر', 'كتابة', 'محادثة'], incEn: ['Grammar', 'Writing', 'Speaking'] },
  { id: 'conv', cat: 'more', v: 'group', ar: 'كورسات محادثة مجانية', en: 'Free conversation classes', dAr: 'جلسات محادثة لطلابنا عشان تتكلم من غير خوف.', dEn: 'Conversation sessions for our students so you speak with confidence.', meta: [{ ar: 'مجاني للطلاب', en: 'Free for students' }], incAr: ['مواضيع يومية', 'جروب', 'مدرس'], incEn: ['Everyday topics', 'Group', 'Teacher'] },
  { id: 'online', cat: 'more', v: 'online', ar: 'أونلاين', en: 'Online classes', dAr: 'نفس الكورس من بيتك.', dEn: 'The same course from home.', meta: [{ ar: 'من أي مكان', en: 'Anywhere' }], incAr: ['لايف', 'تسجيلات', 'واجبات'], incEn: ['Live', 'Recordings', 'Homework'] }
 ],
 works: [
  { v: 'teach', ar: 'في الفصل', en: 'In class', sAr: 'تفاعل', sEn: 'Interactive' },
  { v: 'study', ar: 'مذاكرة', en: 'Study', sAr: 'تمارين يومية', sEn: 'Daily tasks' },
  { v: 'call', ar: 'أونلاين', en: 'Online', sAr: 'من البيت', sEn: 'From home' },
  { v: 'group', ar: 'محادثة', en: 'Conversation', sAr: 'اتكلم', sEn: 'Speak up' },
  { v: 'notes', ar: 'النوت', en: 'Notes', sAr: 'منظمة', sEn: 'Organised' },
  { v: 'stairs', ar: 'وسط البلد', en: 'Downtown', sAr: 'قدام الجامعة', sEn: 'Across from AUC' }
 ],
 wall: [{ img: 'media/v/class.jpg', ar: 'فصل', en: 'Class' }, { img: 'media/v/teach.jpg' }, { img: 'media/v/study.jpg' }, { img: 'media/v/group.jpg', ar: 'محادثة', en: 'Conversation' }, { img: 'media/v/tutor.jpg' }, { img: 'media/v/notes.jpg' }],
 why: [
  { ar: 'تمارين يومية قصيرة', en: 'Short daily tasks', dAr: 'طلابنا بيقولوا: عشرات التمارين القصيرة كل يوم بتخلي اللغة تثبت.', dEn: 'Students say dozens of short daily tasks make the language stick.' },
  { ar: 'محادثة مجانية', en: 'Free conversation', dAr: 'كورسات محادثة مجانية لطلابنا.', dEn: 'Free conversation courses for our students.' },
  { ar: 'مكان مريح للمذاكرة', en: 'A calm place to study', dAr: 'مكان نضيف ومنظم ومناسب للمذاكرة والشغل.', dEn: 'Clean, organised and right for studying or working.' },
  { ar: 'في قلب وسط البلد', en: 'In the heart of Downtown', dAr: 'قدام الجامعة الأمريكية في شارع محمد محمود.', dEn: 'Across from AUC on Mohammed Mahmoud St.' }
 ],
 reviews: [
  { n: 'heba hassan', native: true, en: 'This place is excellent with their teachers, timing and cost of courses. Teachers provide great effort to teach the language effectively through dozens of short daily tasks as well as the offered free conversation courses.', ar: 'المكان ممتاز في المدرسين والمواعيد وتكلفة الكورسات. المدرسين بيبذلوا مجهود كبير عشان يعلموا اللغة بعشرات التمارين اليومية القصيرة، وكمان كورسات المحادثة المجانية.' },
  { n: 'Riri Taki', native: true, en: 'I thought learning German was impossible until I met this place. I really appreciate the effort they did in helping me out and elevating my level in German.', ar: 'كنت فاكرة إن الألماني مستحيل لحد ما عرفت المكان ده. بقدّر جدًا مجهودهم في مساعدتي ورفع مستوايا.' },
  { n: 'day one podcast', native: true, en: 'Was my first step in traveling to Spain, helped me a lot in communication. Really recommend this place.', ar: 'كان أول خطوة ليا في السفر لإسبانيا، وساعدني جدًا في التواصل. أنصح بيه جدًا.' },
  { n: 'Sahimaa Ahmed', native: true, en: 'Really loved this workspace! It is very comfortable, clean, and well-organized. The staff are friendly and helpful.', ar: 'حبيت المكان جدًا! مريح ونضيف ومنظم، والفريق ودود ومساعد.' }
 ],
 visit: { addr: { ar: '31 شارع محمد محمود، أمام الجامعة الأمريكية، عمارة سيلانترو، وسط البلد', en: '31 Mohammed Mahmoud St, across from AUC, Cilantro building, Downtown Cairo' }, hours: { ar: 'كلمنا على واتساب لمواعيد الجروبات', en: 'Message us on WhatsApp for group times' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0434019,31.2369627', q: '30.0434019,31.2369627' },
 form: {
  svcLabel: { ar: 'اللغة', en: 'Language' },
  fields: [
   { k: 'level', type: 'select', ar: 'مستواك', en: 'Your level', opts: [{ v: 'A1', ar: 'مبتدئ (A1)', en: 'Beginner (A1)' }, { v: 'A2', ar: 'A2', en: 'A2' }, { v: 'B1', ar: 'B1', en: 'B1' }, { v: 'B2', ar: 'B2', en: 'B2' }, { v: 'C1', ar: 'C1', en: 'C1' }] },
   { k: 'mode', type: 'select', ar: 'الطريقة', en: 'Format', opts: [{ v: 'class', ar: 'في الفصل', en: 'In class' }, { v: 'online', ar: 'أونلاين', en: 'Online' }] }
  ]
 },
 T: {
  ar: {
   slogan: 'كورسات لغات في وسط البلد', navFeat: 'اعرف مستواك', navBook: 'احجز مكانك',
   heroKick: 'كورسات لغات · وسط البلد', heroTitle: 'لغة جديدة، <em>وباب جديد.</em>', heroSub: 'ألماني وفرنساوي وإسباني وإنجليزي، بتمارين يومية ومحادثة مجانية، قدام الجامعة الأمريكية. اعمل اختبار المستوى في 3 دقايق واحجز جروبك.',
   heroCta: 'اعرف مستواك', heroCta2: 'الكورسات',
   svKick: 'الكورسات', svTitle: '4 لغات، <em>كل المستويات.</em>', svSub: 'الصور والفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'إزاي بنعلّم', wkTitle: 'كل يوم، <em>خطوة.</em>',
   glKick: 'التعلم', glTitle: 'فصل، <em>ومحادثة، ومذاكرة.</em>',
   whyKick: 'ليه لانجويدج هب', whyTitle: 'تمارين يومية <em>ومحادثة مجانية.</em>',
   rvKick: 'آراء الطلاب', rvTitle: 'من <em>طلابنا.</em>',
   bkKick: 'احجز', bkTitle: 'مكانك <em>في الجروب الجاي.</em>', bkSub: 'ابعت الطلب ونبعتلك مواعيد الجروبات على واتساب.',
   st1: 'اختار اللغة والمستوى', st2: 'نبعتلك المواعيد', st3: 'ابدأ',
   fNotesPh: 'هدفك: سفر، دراسة، شغل؟',
   viKick: 'العنوان', viTitle: 'محمد محمود، <em>وسط البلد.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. كل الصور والفيديوهات لقطات مجانية من Pexels للعرض فقط (المكان مالوش صور على جوجل لسه)، والتقييمات من جوجل. اختبار المستوى تقريبي.'
  },
  en: {
   slogan: 'Language courses in Downtown Cairo', navFeat: 'Find your level', navBook: 'Save your seat',
   heroKick: 'Language courses · Downtown Cairo', heroTitle: 'A new language, <em>a new door.</em>', heroSub: 'German, French, Spanish and English, with daily tasks and free conversation classes, across from AUC. Take the 3-minute placement test and book your group.',
   heroCta: 'Find your level', heroCta2: 'Courses',
   svKick: 'Courses', svTitle: '4 languages, <em>every level.</em>', svSub: 'Images and videos are illustrative clips for display.',
   wkKick: 'How we teach', wkTitle: 'Every day, <em>a step.</em>',
   glKick: 'Learning', glTitle: 'Class, <em>talk, study.</em>',
   whyKick: 'Why The Language Hub', whyTitle: 'Daily tasks <em>and free conversation.</em>',
   rvKick: 'Reviews', rvTitle: 'From <em>our students.</em>',
   bkKick: 'Book', bkTitle: 'Your seat <em>in the next group.</em>', bkSub: 'Send your request and we send the group times on WhatsApp.',
   st1: 'Pick language and level', st2: 'We send the times', st3: 'Start',
   fNotesPh: 'Your goal: travel, study, work?',
   viKick: 'Address', viTitle: 'Mohammed Mahmoud St, <em>Downtown.</em>',
   demoNote: 'A demo by Nova Digital Foundry. All images and videos are free Pexels stock clips for display only (the centre has no Google photos yet); reviews are from Google. The placement test is approximate.'
  }
 },
 crm: {
  prefix: 'LH', start: 1500, money: true,
  item: { ar: 'طالب', en: 'student' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'test', ar: 'اختبار مستوى', en: 'Placement' }, { id: 'wait', ar: 'مستني جروب', en: 'Waiting for group' }, { id: 'enrolled', ar: 'في الكورس', en: 'Enrolled' }, { id: 'done', ar: 'خلص المستوى', en: 'Level done' }],
  doneId: 'done', lostId: 'lost', lost: { ar: 'مكملش', en: 'Dropped' },
  kpi: ['new', 'wait', 'enrolled'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'مستنيين جروبات' : 'Waiting for a group', I.filter(j => j.status === 'wait').length]],
  sources: ['website', 'facebook', 'instagram', 'tiktok', 'whatsapp', 'google', 'referral', 'walkin'],
  fields: [
   { k: 'level', type: 'select', ar: 'المستوى', en: 'Level', card: true, opts: [{ v: 'A1', ar: 'A1', en: 'A1' }, { v: 'A2', ar: 'A2', en: 'A2' }, { v: 'B1', ar: 'B1', en: 'B1' }, { v: 'B2', ar: 'B2', en: 'B2' }, { v: 'C1', ar: 'C1', en: 'C1' }] },
   { k: 'mode', type: 'select', ar: 'الطريقة', en: 'Format', card: true, opts: [{ v: 'class', ar: 'فصل', en: 'In class' }, { v: 'online', ar: 'أونلاين', en: 'Online' }] },
   { k: 'group', ar: 'الجروب', en: 'Group' },
   { k: 'score', type: 'number', ar: 'نتيجة الاختبار', en: 'Test score' },
   { k: 'goal', grp: 'cust', ar: 'الهدف (سفر، دراسة، شغل)', en: 'Goal (travel, study, work)' }
  ],
  blank: { level: 'A1', mode: 'class', source: 'facebook' },
  custCol: 'goal',
  line: (j, h) => h.svN(j) + ' · ' + (j.level || ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'مواعيد الجروبات', en: 'Groups', text: `أهلًا ${j.name}، مستواك في ${h.svN(j)} ${j.level || ''}. الجروبات الجاية: ابعتلنا الأيام اللي تناسبك ونحجزلك مكان.` },
   { ar: 'بداية الكورس', en: 'Start', text: `أهلًا ${j.name}، الكورس بيبدأ ${h.fmtD(j.date)}. 31 شارع محمد محمود، قدام الجامعة الأمريكية. بالتوفيق!` }
  ] : [
   { ar: 'الجروبات', en: 'Groups', text: `Hello ${j.name}, your ${h.svN(j)} level is ${j.level || ''}. Send us the days that suit you and we save you a seat in the next group.` },
   { ar: 'البداية', en: 'Start', text: `Hello ${j.name}, your course starts ${h.fmtD(j.date)}. 31 Mohammed Mahmoud St, across from AUC. Good luck!` }
  ],
  follow: { days: 60, ar: 'المستوى الجاي', en: 'Next level', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, well done finishing ${j.level || 'your level'}! Ready for the next one? A new group starts soon.` : `أهلًا ${j.name}، مبروك خلصت ${j.level || 'المستوى'}! جاهز للي بعده؟ فيه جروب جديد قريب.` },
  print: { ar: 'كارت الطالب', en: 'Student card' },
  T: {
   ar: { newItem: '+ طالب جديد', v_board: 'الطلاب', s_board: 'من الاختبار للكورس', v_agenda: 'الجروبات', s_agenda: 'المواعيد', v_cust: 'الطلاب', bySvc: 'اللغات الأكثر طلبًا', d_info: 'الطالب' },
   en: { newItem: '+ New student', v_board: 'Students', s_board: 'From test to course', v_agenda: 'Groups', s_agenda: 'Schedule', v_cust: 'Students', bySvc: 'Most requested languages', d_info: 'Student' }
  },
  seed: [
   { name: 'Ahmed Sayed', phone: '01011223344', services: ['german'], d: 3, status: 'wait', level: 'A2', mode: 'class', score: 9, source: 'facebook', goal: 'Work in Germany' },
   { name: 'Malak Wagdy', phone: '01122334455', services: ['french'], d: -14, status: 'enrolled', level: 'B1', mode: 'class', group: 'FR-B1 Sun/Tue 6 PM', source: 'referral', total: 3200, paid: 3200 },
   { name: 'Omar Tantawy', phone: '01233445566', services: ['spanish'], d: 0, status: 'new', level: 'A1', mode: 'online', source: 'website' },
   { name: 'Nada Ibrahim', phone: '01544556677', services: ['german'], d: -30, status: 'enrolled', level: 'B2', mode: 'online', group: 'DE-B2 Online', source: 'instagram', total: 4500, paid: 2500, goal: 'Master\'s in Germany' },
   { name: 'Youssef Magdy', phone: '01066778899', services: ['english'], d: 1, status: 'test', level: 'B1', source: 'google' },
   { name: 'Farida Kamel', phone: '01277889900', services: ['german'], d: -62, status: 'done', level: 'A1', mode: 'class', source: 'tiktok', total: 3000, paid: 3000 },
   { name: 'Hazem Nabil', phone: '01188990011', services: ['english'], d: -20, status: 'lost', level: 'A2', source: 'facebook' }
  ]
 }
};
