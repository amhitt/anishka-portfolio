const body = document.body;
const html = document.documentElement;
const languageButtons = document.querySelectorAll('[data-language]');
const viewButtons = document.querySelectorAll('[data-view-button]');
const viewPanels = document.querySelectorAll('[data-view-panel]');
const viewTitles = document.querySelectorAll('[data-view-title]');
const viewKickers = document.querySelectorAll('[data-view-kicker]');

let clickAudio;

// Short, damped noise impulses model the rocker, spring and contact bounce.
function playLampSwitch(context, lightingUp) {
  const impacts = lightingUp
    ? [[0, 620, .012, .12], [.019, 3300, .006, .28], [.022, 1150, .018, .22], [.029, 2400, .003, .07]]
    : [[0, 1400, .009, .14], [.027, 2200, .005, .21], [.028, 680, .024, .32]];
  const start = context.currentTime;
  for (const [delay, resonance, duration, level] of impacts) {
    const buffer = context.createBuffer(1, Math.ceil(duration * context.sampleRate), context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
      samples[i] = (Math.random() * 2 - 1) * Math.exp(-5 * i / samples.length) * level;
    }
    const source = context.createBufferSource();
    const body = context.createBiquadFilter();
    body.type = 'bandpass';
    body.frequency.value = resonance;
    body.Q.value = 0.65;
    source.buffer = buffer;
    source.connect(body).connect(context.destination);
    source.onended = () => { source.disconnect(); body.disconnect(); };
    source.start(start + delay);
  }
}

async function playSwitchClick(button, lamp = false) {
  if (!lamp && button.getAttribute('aria-pressed') === 'true') return;
  const lightingUp = html.dataset.theme === 'dark';
  try {
    clickAudio ??= new AudioContext();
    if (clickAudio.state !== 'running') await clickAudio.resume();
    if (lamp) return playLampSwitch(clickAudio, lightingUp);
    const start = clickAudio.currentTime;
    const tone = clickAudio.createOscillator();
    const volume = clickAudio.createGain();
    tone.frequency.setValueAtTime(960, start);
    tone.frequency.exponentialRampToValueAtTime(360, start + 0.035);
    volume.gain.setValueAtTime(0.0001, start);
    volume.gain.exponentialRampToValueAtTime(0.055, start + 0.002);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.04);
    tone.connect(volume).connect(clickAudio.destination);
    tone.onended = () => { tone.disconnect(); volume.disconnect(); };
    tone.start(start);
    tone.stop(start + 0.041);
  } catch {
    // Audio is optional when playback is unavailable.
  }
}

function setLanguage(language) {
  const nextLanguage = language === 'ru' ? 'ru' : 'en';
  body.dataset.lang = nextLanguage;
  html.lang = nextLanguage;
  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === nextLanguage));
  });
  window.localStorage.setItem('anishka-language', nextLanguage);
}

function setView(view, shouldScroll = false) {
  const nextView = view === 'playground' ? 'playground' : 'work';

  viewButtons.forEach((button) => {
    const active = button.dataset.viewButton === nextView;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  viewPanels.forEach((panel) => {
    panel.hidden = panel.dataset.viewPanel !== nextView;
  });

  viewTitles.forEach((title) => {
    title.hidden = title.dataset.viewTitle !== nextView;
  });

  viewKickers.forEach((kicker) => {
    kicker.hidden = kicker.dataset.viewKicker !== nextView;
  });

  if (shouldScroll) {
    document.querySelector('#selected-work')?.scrollIntoView({ behavior: 'smooth' });
  }
}

const contactLink = document.querySelector('.hero-contact');
const lampButton = document.querySelector('.lamp');
lampButton?.addEventListener('click', () => playSwitchClick(lampButton, true));
contactLink?.addEventListener('click', () => playSwitchClick(contactLink));

document.querySelectorAll('.site-nav a, .site-nav button').forEach((item) => {
  item.addEventListener('click', () => playSwitchClick(item));
});

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    playSwitchClick(button);
    setLanguage(button.dataset.language);
  });
});

viewButtons.forEach((button) => {
  button.addEventListener('click', () => {
    playSwitchClick(button);
    setView(button.dataset.viewButton);
  });
});

document.querySelector('[data-show-view="playground"]')?.addEventListener('click', () => {
  setView('playground', true);
});

setLanguage(window.localStorage.getItem('anishka-language') || 'en');
setView('work');

const localClock = document.querySelector('time[data-zone]');
if (localClock) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: localClock.dataset.zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  function updateClock() {
    const now = new Date();
    localClock.textContent = formatter.format(now);
    localClock.dateTime = now.toISOString();
    setTimeout(updateClock, 60000 - now.getTime() % 60000);
  }
  updateClock();
}
