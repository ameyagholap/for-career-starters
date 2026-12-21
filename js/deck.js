/*
  The one place that holds the order of the deck.

  To add a lesson: create its HTML page in lessons/, then add one line here.
  The menu, arrow keys, swipes and Previous/Next links all follow this list.

  Example chapter:
  {
    title: 'Chapter title',
    lessons: [
      { title: 'Lesson title', file: 'lessons/lesson-file.html' }
    ]
  }
*/
(function () {
  'use strict';

  // Pages that come before the first chapter.
  var INTRO = [
    { title: 'Welcome', file: 'index.html' },
    { title: 'About Ameya', file: 'about.html' }
  ];
  var CHAPTERS = [
    {
      title: 'How far we have come',
      lessons: [
        { title: 'How Humans Evolved', file: 'lessons/how-humans-evolved.html' },
        { title: 'Role of STEM', file: 'lessons/role-of-stem.html' },
        { title: 'Role of Technology', file: 'lessons/role-of-technology.html' },
        { title: 'Faster Every Decade', file: 'lessons/faster-every-decade.html' },
        { title: 'Key Takeaways', file: 'lessons/key-takeaways-how-far-we-have-come.html' }
      ]
    },
    {
      title: 'Understanding AI',
      lessons: [
        { title: 'What AI Is', file: 'lessons/what-ai-is.html' },
        { title: 'How AI Came to Be', file: 'lessons/how-ai-came-to-be.html' },
        { title: 'How Machines Learn', file: 'lessons/how-machines-learn.html' },
        { title: 'Inside a Neural Network', file: 'lessons/inside-a-neural-network.html' },
        { title: 'How AI Chat Works', file: 'lessons/how-ai-chat-works.html' },
        { title: 'AI Inferencing', file: 'lessons/ai-inferencing.html' },
        { title: 'Why AI Makes Mistakes', file: 'lessons/why-ai-makes-mistakes.html' },
        { title: 'Role of Hardware', file: 'lessons/role-of-hardware.html' },
        { title: 'Where AI Is Used Today', file: 'lessons/where-ai-is-used-today.html' },
        { title: 'Key Takeaways', file: 'lessons/key-takeaways-understanding-ai.html' }
      ]
    },
    {
      title: 'Building Opinions on AI',
      lessons: [
        { title: 'Language', file: 'lessons/language.html' },
        { title: 'Knowledge', file: 'lessons/knowledge.html' },
        { title: 'Media & Entertainment', file: 'lessons/media-and-entertainment.html' },
        { title: 'Programming', file: 'lessons/programming.html' },
        { title: 'Legal', file: 'lessons/legal.html' },
        { title: 'Finance', file: 'lessons/finance.html' },
        { title: 'Investing', file: 'lessons/investing.html' },
        { title: 'Agriculture', file: 'lessons/agriculture.html' },
        { title: 'Pharma', file: 'lessons/pharma.html' },
        { title: 'Key Takeaways', file: 'lessons/key-takeaways-building-opinions-on-ai.html' }
      ]
    },
    {
      title: 'Why Experts Are Losing Hope with AI',
      lessons: [
        { title: 'Increasing Capability of Frontier Models', file: 'lessons/frontier-models.html' },
        { title: 'Lack of Regulation', file: 'lessons/lack-of-regulation.html' },
        { title: 'Encryption at Risk', file: 'lessons/encryption-at-risk.html' },
        { title: 'Lack of Control', file: 'lessons/lack-of-control.html' },
        { title: 'Lack of Privacy', file: 'lessons/lack-of-privacy.html' },
        { title: 'Lack of Impact Analysis', file: 'lessons/lack-of-impact-analysis.html' },
        { title: 'Destruction of Wealth', file: 'lessons/destruction-of-wealth.html' },
        { title: 'Doomsday', file: 'lessons/doomsday.html' },
        { title: 'Key Takeaways', file: 'lessons/key-takeaways-why-experts-are-losing-hope.html' }
      ]
    },
    {
      title: 'So, What Next?',
      lessons: [
        { title: 'Promises', file: 'lessons/promises.html' },
        { title: 'Constraints', file: 'lessons/constraints.html' },
        { title: 'Skills', file: 'lessons/skills.html' },
        { title: 'Judgement', file: 'lessons/judgement.html' },
        { title: 'Learning Quickly', file: 'lessons/learning-quickly.html' },
        { title: 'What to Look Out For', file: 'lessons/what-to-look-out-for.html' },
        { title: 'Humans to Save Humans', file: 'lessons/humans-to-save-humans.html' },
        { title: 'Key Takeaways', file: 'lessons/key-takeaways-so-what-next.html' }
      ]
    }
  ];

  // Pages that come after the last chapter.
  var CLOSING = [
    { title: 'A Self Reflection', file: 'lessons/a-self-reflection.html' },
    { title: 'Hands-On Labs', file: 'lessons/hands-on-labs.html' }
  ];

  // This script lives in js/, so the deck's root is one level up.
  var ROOT = new URL('../', document.currentScript.src);

  function urlOf(page) {
    return new URL(page.file, ROOT).href;
  }

  var pages = CHAPTERS.reduce(function (all, chapter) {
    return all.concat(chapter.lessons);
  }, INTRO).concat(CLOSING);

  // "/" and "/index.html" are the same page.
  var here = (location.origin === 'null' ? 'file://' : location.origin) +
    location.pathname.replace(/\/$/, '/index.html');
  var current = pages.findIndex(function (page) {
    return urlOf(page) === here;
  });

  function go(step) {
    var target = current === -1 ? undefined : pages[current + step];
    if (target) location.href = urlOf(target);
  }

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    if (text) node.textContent = text;
    return node;
  }

  /* ---------- Menu ---------- */

  function menuLink(page) {
    var link = el('a', { href: urlOf(page) }, page.title);
    if (page === pages[current]) link.setAttribute('aria-current', 'page');
    return link;
  }

  var menu = el('nav', { id: 'menu', class: 'menu', 'aria-label': 'Chapters and lessons' });
  menu.appendChild(el('p', { class: 'menu-title' }, 'Future-Proof'));
  INTRO.forEach(function (page) {
    menu.appendChild(menuLink(page));
  });

  // Chapters start collapsed. The ones a reader opens stay open from page to
  // page until the tab is closed. Storage can be blocked, so failing is fine.
  var OPEN_KEY = 'future-proof-open-chapters';
  var openChapters = [];
  try {
    openChapters = JSON.parse(sessionStorage.getItem(OPEN_KEY)) || [];
  } catch (error) { /* Start with every chapter collapsed. */ }

  CHAPTERS.forEach(function (chapter, index) {
    var number = index + 1;
    var isOpen = openChapters.indexOf(number) !== -1;
    var heading = el('h2');
    var button = el('button', {
      type: 'button',
      class: 'chapter-toggle',
      'aria-expanded': String(isOpen),
      'aria-controls': 'chapter-' + number
    }, number + '. ' + chapter.title);
    if (chapter.lessons.indexOf(pages[current]) !== -1) button.classList.add('has-current');
    heading.appendChild(button);
    menu.appendChild(heading);

    var list = el('ol', { id: 'chapter-' + number });
    list.hidden = !isOpen;
    button.addEventListener('click', function () {
      isOpen = !isOpen;
      list.hidden = !isOpen;
      button.setAttribute('aria-expanded', String(isOpen));
      openChapters = openChapters.filter(function (n) { return n !== number; });
      if (isOpen) openChapters.push(number);
      try {
        sessionStorage.setItem(OPEN_KEY, JSON.stringify(openChapters));
      } catch (error) { /* The menu still works without it. */ }
    });

    chapter.lessons.forEach(function (lesson) {
      var item = el('li');
      item.appendChild(menuLink(lesson));
      list.appendChild(item);
    });
    menu.appendChild(list);
  });

  CLOSING.forEach(function (page) {
    menu.appendChild(menuLink(page));
  });

  var toggle = el('button', {
    type: 'button',
    class: 'menu-toggle',
    'aria-controls': 'menu',
    'aria-expanded': 'false'
  }, 'Menu');
  var scrim = el('div', { class: 'scrim' });

  function menuIsOpen() {
    return document.body.classList.contains('menu-open');
  }

  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }

  toggle.addEventListener('click', function () { setMenu(!menuIsOpen()); });
  scrim.addEventListener('click', function () { setMenu(false); });

  document.body.prepend(toggle, menu, scrim);

  // Inside a collapsed chapter the lesson is hidden, so use its chapter instead.
  var active = menu.querySelector('ol:not([hidden]) [aria-current], .menu > [aria-current]') ||
    menu.querySelector('.has-current');
  if (active) {
    menu.scrollTop = active.offsetTop - menu.clientHeight / 2;
  }

  /* ---------- Reading time ---------- */

  // Counted from the page's own words, so it stays right when the text changes.
  // The landing page has no .page-title. It states the time for the whole deck.
  var WORDS_PER_MINUTE = 200;
  var title = document.querySelector('.page-title');
  if (title) {
    var words = document.querySelector('main').textContent.trim().split(/\s+/).length;
    var minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE));
    title.after(el('p', { class: 'reading-time' }, minutes + ' min read'));
  }

  /* ---------- Read out loud ---------- */

  // Uses the browser's own voice. Browsers without one do not get the button.
  function addReadAloud() {
    var speech = window.speechSynthesis;
    var time = document.querySelector('.reading-time');
    if (!speech || !window.SpeechSynthesisUtterance || !time) return;

    var button = el('button', { type: 'button', class: 'read-aloud' }, 'Read out loud');
    var tools = el('div', { class: 'page-tools' });
    time.before(tools);
    tools.appendChild(time);
    tools.appendChild(button);

    var sentences = [];
    var next = 0;
    // The sentence being spoken, or null when muted. Keeping hold of it also
    // stops browsers from discarding it before it reports that it has ended.
    var speaking = null;

    function mute() {
      var wasSpeaking = speaking;
      speaking = null;
      button.textContent = 'Read out loud';
      if (wasSpeaking) speech.cancel();
    }

    function speakNext() {
      if (next >= sentences.length) {
        next = 0;
        mute();
        return;
      }
      var utterance = new SpeechSynthesisUtterance(sentences[next]);
      utterance.lang = 'en-US';
      // A muted sentence can still report back late. Only listen to the current one.
      utterance.onend = function () {
        if (speaking !== utterance) return;
        next += 1;
        speakNext();
      };
      utterance.onerror = function () {
        if (speaking === utterance) mute();
      };
      speaking = utterance;
      speech.speak(utterance);
    }

    button.addEventListener('click', function () {
      if (speaking) {
        mute();
        return;
      }
      if (!sentences.length) sentences = sentencesToRead();
      button.textContent = 'Mute';
      // Clear anything left over, or it would be spoken first.
      if (speech.speaking || speech.pending) speech.cancel();
      speakNext();
    });

    // Speech can outlive its page, so stop it when the reader leaves.
    window.addEventListener('pagehide', mute);
  }

  // One sentence at a time, because Chrome cuts off long passages.
  function sentencesToRead() {
    var all = [];
    document.querySelectorAll(
      'main h1, main h2, main h3, main p, main li, main caption, main tbody tr'
    ).forEach(function (node) {
      if (node.matches('.reading-time, .learn-more')) return;
      // A timeline entry's heading and paragraphs are read on their own.
      if (node.matches('li') && node.querySelector('p')) return;
      // A heading with nothing but links under it would lead to silence.
      if (node.matches('h2, h3') && node.nextElementSibling &&
        node.nextElementSibling.matches('.learn-more')) return;

      // Parts shown on separate lines or in table cells need a pause between them.
      var text = node.matches('h1, h2, tr')
        ? Array.from(node.childNodes).map(function (part) {
          return part.textContent.trim();
        }).filter(Boolean).join(', ')
        : node.textContent;
      text.replace(/\s+/g, ' ').trim()
        .replace(/([.!?]["'”’)]*) /g, '$1\n')
        .split('\n')
        .forEach(function (sentence) { if (sentence) all.push(sentence); });
    });
    return all;
  }

  addReadAloud();

  /* ---------- External links ---------- */

  // Links to other websites open in a new tab, so the deck stays open.
  document.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach(function (link) {
    if (link.host === location.host) return;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  /* ---------- Previous and Next links ---------- */

  function pagerLink(step, label, rel) {
    var page = current === -1 ? undefined : pages[current + step];
    if (!page) return;
    var link = el('a', { href: urlOf(page), rel: rel, class: 'pager-' + rel });
    link.appendChild(el('span', { class: 'pager-label' }, label));
    link.appendChild(el('span', { class: 'pager-title' }, page.title));
    pager.appendChild(link);
  }

  var pager = el('nav', { class: 'pager', 'aria-label': 'Previous and next page' });
  pagerLink(-1, 'Previous', 'prev');
  pagerLink(1, 'Next', 'next');
  document.querySelector('main').appendChild(pager);

  /* ---------- Arrow keys ---------- */

  document.addEventListener('keydown', function (event) {
    // Leave browser shortcuts such as Alt+Left alone.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'Escape' && menuIsOpen()) {
      setMenu(false);
      toggle.focus();
    } else if (event.key === 'ArrowRight') {
      go(1);
    } else if (event.key === 'ArrowLeft') {
      go(-1);
    }
  });

  /* ---------- Swipes ---------- */

  var start = null;

  document.addEventListener('touchstart', function (event) {
    // Two fingers means zooming, not swiping.
    start = event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
      : null;
  }, { passive: true });

  document.addEventListener('touchcancel', function () { start = null; });

  document.addEventListener('touchend', function (event) {
    if (!start) return;
    var dx = event.changedTouches[0].clientX - start.x;
    var dy = event.changedTouches[0].clientY - start.y;
    start = null;

    // A page that is zoomed in needs sideways drags for looking around.
    if (window.visualViewport && window.visualViewport.scale > 1.05) return;
    // Must be long enough, and clearly sideways rather than a scroll.
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

    if (menuIsOpen()) {
      if (dx < 0) setMenu(false);
      return;
    }
    go(dx < 0 ? 1 : -1);
  }, { passive: true });
})();
