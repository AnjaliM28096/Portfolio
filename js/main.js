'use strict';
{
  const $ = (id) => document.getElementById(id);
  const el = (tag, className = '', text = '') => { const n = document.createElement(tag); n.className = className; n.textContent = text; return n; };

  // A group of buttons where exactly one is selected.
  const choices = (box, items, build, onPick) => {
    const buttons = items.map((item) => {
      const b = build(item);
      b.type = 'button';
      b.addEventListener('click', () => pick(item));
      box.append(b);
      return b;
    });
    const pick = (item) => {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(items[i] === item)));
      onPick(item);
    };
    pick(items[0]);
  };

  /* JellyFab: choosing a fabric sample opens its product */
  const FABRICS = [{ id: 'p0', name: 'Navy pinstripe', code: 'JF-204' }, { id: 'p1', name: 'Clay leaf print', code: 'JF-311' }, { id: 'p2', name: 'Blue check', code: 'JF-128' }];
  choices($('samples'), FABRICS, (f) => {
    const b = el('button', `sample ${f.id}`);
    b.setAttribute('aria-label', `${f.name}, code ${f.code}`);
    b.append(el('span', '', f.code));
    return b;
  }, (f) => {
    $('garment').setAttribute('fill', `url(#${f.id})`);
    $('item').textContent = `${f.name} kurta`;
    $('code').textContent = `Opened with code ${f.code}`;
  });

  /* My Pustak: the three publishing steps */
  const STEPS = [
    { name: 'Write', title: 'Chapter one', build: () => [100, 94, 98, 88, 96, 52].map((w) => { const i = el('i', 'text'); i.style.width = `${w}%`; return i; }), foot: 'Draft saved' },
    { name: 'Upload', title: 'my-first-book.pdf', build: () => { const bar = el('div', 'progress'); bar.append(el('i')); return [el('div', 'file'), bar]; }, foot: 'Upload complete' },
    { name: 'Publish', title: 'My First Book', build: () => [el('div', 'cover', 'My First Book')], foot: 'Live in the store, ready to download' }
  ];
  choices($('steps'), STEPS, (s) => el('button', '', s.name), (s) => {
    $('step-view').replaceChildren(el('b', '', s.title), ...s.build(), el('span', 'foot', s.foot));
  });

  $('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('anjalimaurya28096@gmail.com');
      $('status').textContent = 'Email address copied.';
    } catch {
      $('status').textContent = 'Copying was blocked. Please select the address above.';
    }
  });

  /* Contact form: opens the visitor's email app with the message filled in */
  const note = $('note'), noteStatus = $('note-status'), nameField = $('n-name'), textField = $('n-text');
  const DRAFT = 'anjali-note';
  const topic = () => note.elements.topic.value;
  try {
    const saved = JSON.parse(sessionStorage.getItem(DRAFT));
    if (saved) { nameField.value = saved.name || ''; textField.value = saved.text || ''; note.elements.topic.value = saved.topic || 'Job role'; }
  } catch { /* No readable draft: start with an empty form. */ }
  note.addEventListener('input', (e) => {
    e.target.removeAttribute('aria-invalid');
    try {
      sessionStorage.setItem(DRAFT, JSON.stringify({ name: nameField.value, text: textField.value, topic: topic() }));
    } catch { /* Storage can be blocked; the form still works without a saved draft. */ }
  });
  note.addEventListener('submit', (e) => {
    e.preventDefault();
    const missing = [[nameField, 'Please add your name.'], [textField, 'Please write a short message.']].find(([f]) => !f.value.trim());
    if (missing) {
      missing[0].setAttribute('aria-invalid', 'true');
      missing[0].focus();
      noteStatus.textContent = missing[1];
      return;
    }
    const subject = encodeURIComponent(`${topic()}: message from ${nameField.value.trim()}`);
    location.href = `mailto:anjalimaurya28096@gmail.com?subject=${subject}&body=${encodeURIComponent(textField.value.trim())}`;
    noteStatus.textContent = 'Your email app should open with the message, ready to send. If nothing opens, copy the email address instead.';
  });
}
