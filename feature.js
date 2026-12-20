/* The Language Hub - 3-minute placement test. Pick German, French, Spanish or English; 8 questions that get harder (A1 to C1);
   a clean result card with the level and what comes next; then save a seat in the right group. */
window.FEATURE = (() => {
 const Q = {
  german: [['Ich ___ aus Ägypten.', ['komme', 'kommst', 'kommt'], 0], ['Wie ___ du?', ['heißt', 'heiße', 'heißen'], 0], ['Ich habe ___ Bruder.', ['einen', 'ein', 'eine'], 0], ['Gestern ___ ich ins Kino gegangen.', ['bin', 'habe', 'war'], 0], ['Ich weiß nicht, ob er morgen ___.', ['kommt', 'kommen', 'komme'], 0], ['Das ist der Mann, ___ ich geholfen habe.', ['dem', 'den', 'der'], 0], ['Wenn ich Zeit ___, würde ich dich besuchen.', ['hätte', 'habe', 'hatte'], 0], ['Der Vertrag ___ gestern unterschrieben worden.', ['ist', 'hat', 'wird'], 0]],
  french: [['Je ___ égyptien.', ['suis', 'es', 'est'], 0], ['Tu ___ quel âge ?', ['as', 'es', 'a'], 0], ['Nous ___ au marché hier.', ['sommes allés', 'avons allé', 'allons'], 0], ['Il faut que tu ___ tes devoirs.', ['fasses', 'fais', 'feras'], 0], ['Si j\'avais le temps, je ___ voyager.', ['pourrais', 'pourrai', 'peux'], 0], ['C\'est le livre ___ je t\'ai parlé.', ['dont', 'que', 'qui'], 0], ['Bien qu\'il ___ fatigué, il travaille.', ['soit', 'est', 'sera'], 0], ['Elle regrette de ne pas ___ venue.', ['être', 'avoir', 'été'], 0]],
  spanish: [['Yo ___ de Egipto.', ['soy', 'estoy', 'es'], 0], ['¿Cómo te ___?', ['llamas', 'llamo', 'llama'], 0], ['Ayer ___ al cine.', ['fui', 'voy', 'iré'], 0], ['Me gusta ___ libros.', ['leer', 'leo', 'leyendo'], 0], ['Espero que tú ___ bien.', ['estés', 'estás', 'estarás'], 0], ['Si tuviera dinero, ___ una casa.', ['compraría', 'compraré', 'compro'], 0], ['Cuando ___ a Madrid, llámame.', ['llegues', 'llegas', 'llegarás'], 0], ['Ojalá lo ___ sabido antes.', ['hubiera', 'habría', 'había'], 0]],
  english: [['She ___ a teacher.', ['is', 'are', 'am'], 0], ['I ___ coffee every morning.', ['drink', 'drinks', 'drinking'], 0], ['We ___ to Alexandria last week.', ['went', 'go', 'have gone'], 0], ['I have lived here ___ 2019.', ['since', 'for', 'from'], 0], ['If it rains, we ___ at home.', ['will stay', 'would stay', 'stayed'], 0], ['The report ___ by Monday.', ['must be finished', 'must finish', 'must finished'], 0], ['Had I known, I ___ earlier.', ['would have come', 'will come', 'would come'], 0], ['Not only ___ late, but he also forgot the file.', ['was he', 'he was', 'he is'], 0]]
 };
 const LG = [{ id: 'german', img: 'media/v/class.jpg', ar: 'ألماني', en: 'German', nat: 'Deutsch' }, { id: 'french', img: 'media/v/notes.jpg', ar: 'فرنساوي', en: 'French', nat: 'Français' }, { id: 'spanish', img: 'media/v/alphabet.jpg', ar: 'إسباني', en: 'Spanish', nat: 'Español' }, { id: 'english', img: 'media/v/tutor.jpg', ar: 'إنجليزي', en: 'English', nat: 'English' }];
 const LV = ['A1', 'A1', 'A2', 'A2', 'B1', 'B1', 'B2', 'B2', 'C1'];
 const st = { lang: null, i: 0, score: 0, order: [] };
 const L = {
  ar: { kick: 'اعرف مستواك', title: 'اختبار المستوى، <em>في 3 دقايق.</em>', sub: 'اختار اللغة وجاوب 8 أسئلة بتصعب واحدة ورا التانية. هتعرف مستواك والجروب المناسب ليك.', pick: 'اختار اللغة', q: 'سؤال', of: 'من', skip: 'مش عارف', res: 'مستواك التقريبي', next: { A1: 'هتبدأ من الأساس، بخطوات صغيرة كل يوم.', A2: 'عندك أساس كويس، نكمل عليه.', B1: 'تقدر تتكلم في مواضيع يومية، وقتك تبني ثقة.', B2: 'مستوى قوي، نجهزك للشغل والدراسة.', C1: 'مستوى متقدم جدًا، نركز على الطلاقة.' }, again: 'إعادة', name: 'الاسم', phone: 'واتساب', mode: 'الطريقة', cls: 'في الفصل', onl: 'أونلاين', book: 'احجز مكانك في الجروب', need: 'اكتب اسمك ورقمك', ok: 'اتحجز! رقم الطلب', wa: 'ابعت المواعيد على واتساب', note: 'نتيجة تقريبية، والمدرس بيأكدها في أول حصة.' },
  en: { kick: 'Find your level', title: 'Placement test, <em>in 3 minutes.</em>', sub: 'Pick a language and answer 8 questions that get harder as you go. You get your level and the right group for you.', pick: 'Pick a language', q: 'Question', of: 'of', skip: 'I don\'t know', res: 'Your approximate level', next: { A1: 'You start from the basics, small steps every day.', A2: 'You have a good base; we build on it.', B1: 'You can handle everyday topics; time to build confidence.', B2: 'A strong level; we get you ready for work and study.', C1: 'A very advanced level; we focus on fluency.' }, again: 'Retake', name: 'Name', phone: 'WhatsApp', mode: 'Format', cls: 'In class', onl: 'Online', book: 'Save my seat in a group', need: 'Add your name and number', ok: 'Saved! Ref.', wa: 'Send me the times on WhatsApp', note: 'An approximate result; your teacher confirms it in the first class.' }
 };
 const shuffle = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
 function step(ctx) {
  const l = L[ctx.lang], box = ctx.$('#ptBox');
  if (!st.lang) {
   box.innerHTML = `<p class="pt-l">${l.pick}</p><div class="pt-lg">${LG.map(g => `<button type="button" data-lg="${g.id}"><img src="${g.img}" alt="" loading="lazy"><span><b>${ctx.nm(g)}</b><small>${g.nat}</small></span></button>`).join('')}</div>`;
   ctx.$$('[data-lg]').forEach(b => b.onclick = () => { st.lang = b.dataset.lg; st.i = 0; st.score = 0; step(ctx); });
   return;
  }
  const qs = Q[st.lang];
  if (st.i < qs.length) {
   const [q, opts] = qs[st.i]; st.order = shuffle(opts.length);
   box.innerHTML = `<div class="pt-top"><span>${ctx.nm(LG.find(g => g.id === st.lang))} · ${l.q} ${st.i + 1} ${l.of} ${qs.length}</span><div class="pt-bar"><i style="width:${st.i / qs.length * 100}%"></i></div></div>
    <p class="pt-q" dir="ltr">${q.replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</p>
    <div class="pt-o" dir="ltr">${st.order.map(k => `<button type="button" data-o="${k}">${opts[k]}</button>`).join('')}</div><button type="button" class="pt-skip" data-o="-1">${l.skip}</button>`;
   ctx.$$('[data-o]').forEach(b => b.onclick = () => {
    const k = +b.dataset.o, ok = k === qs[st.i][2]; if (ok) st.score++;
    if (k >= 0) { b.classList.add(ok ? 'good' : 'bad'); }
    ctx.$$('[data-o]').forEach(x => x.disabled = true);
    setTimeout(() => { st.i++; step(ctx); }, 380);
   });
   return;
  }
  const lv = LV[st.score];
  box.innerHTML = `<div class="pt-res"><small>${l.res}</small><b>${lv}</b><div class="pt-scale">${['A1', 'A2', 'B1', 'B2', 'C1'].map(x => `<i class="${x === lv ? 'on' : ''}">${x}</i>`).join('')}</div><p>${l.next[lv]}</p><p class="mut">${l.note}</p><button type="button" class="btn ghost sm" id="ptAgain">${l.again}</button></div>`;
  ctx.$('#ptAgain').onclick = () => { st.lang = null; step(ctx); ctx.$('#ptForm').hidden = true; };
  ctx.$('#ptForm').hidden = false;
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat pt-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="pt"><div class="pt-box" id="ptBox"></div>
   <div class="pt-form" id="ptForm" hidden><div class="pt-2"><label><span>${l.name}</span><input id="ptN" autocomplete="name"></label><label><span>${l.phone}</span><input id="ptP" dir="ltr" inputmode="tel"></label>
    <label><span>${l.mode}</span><select id="ptM"><option value="class">${l.cls}</option><option value="online">${l.onl}</option></select></label></div>
    <button type="button" class="btn pri wide" id="ptB">${l.book}</button><p class="err" id="ptE" hidden>${l.need}</p><div class="pt-ok" id="ptO" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; st.lang = null; step(ctx);
   $('#ptB').onclick = () => {
    const l = L[ctx.lang], n = $('#ptN').value.trim(), ph = $('#ptP').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#ptE').hidden = false; return; }
    $('#ptE').hidden = true;
    const lv = LV[st.score], g = LG.find(x => x.id === st.lang);
    const it = ctx.DB.add({ name: n, phone: ph, services: [st.lang], date: ctx.DB.off(3), level: lv, mode: $('#ptM').value, score: st.score, status: 'wait', source: 'website', notes: `Placement test: ${st.score}/8` });
    $('#ptO').hidden = false; $('#ptO').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Language Hub ${it.id}: ${g.en}, placement level ${lv} (${st.score}/8), ${$('#ptM').value === 'online' ? 'online' : 'in class'}. Please send me the group times. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
