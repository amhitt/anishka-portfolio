export type LocalizedText = {
  en: string;
  ru: string;
};

export type Card = {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  year: string;
  composition: 'arc' | 'split' | 'orbit' | 'frame';
};

export const profile = {
  location: { en: 'Stavropol', ru: 'Ставрополь' },
  timeZone: 'Europe/Moscow',
  name: 'Anishka',
  role: {
    en: 'Digital Designer',
    ru: 'Digital-дизайнер'
  },
  positioning: {
    en: "I'm a digital designer with a background in front-end development. I work across web design, visual communication and interactive experiences.",
    ru: 'Я digital-дизайнер с опытом фронтенд-разработки. Занимаюсь веб-дизайном, визуальными коммуникациями и интерактивными интерфейсами.'
  },
  about: {
    en: 'I am a multidisciplinary digital designer focused on visual thinking, clear interfaces and the ways technology can shape an experience. My background spans web, graphic design, campaigns, AI and front-end development. I am now deepening my practice through product design, research and analytics.',
    ru: 'Я мультидисциплинарный digital-дизайнер. Мне близки визуальное мышление, ясные интерфейсы и то, как технологии формируют опыт. Мой бэкграунд объединяет веб- и графический дизайн, рекламные кампании, AI и фронтенд-разработку. Сейчас я углубляюсь в продуктовый дизайн, исследования и аналитику.'
  },
  telegram: 'https://t.me/cat0mi',
  email: 'ani.tor.0303@gmail.com',
  cv: './anishka-cv.pdf',
  socialLinks: [
    { href: 'https://t.me/anishkaDsgn', label: { en: 'Telegram channel', ru: 'Telegram-канал' } }
  ]
} as const;

export const workCards: Card[] = [
  {
    id: 'work-01',
    title: { en: 'Project placeholder 01', ru: 'Место для проекта 01' },
    category: { en: 'Product Design', ru: 'Продуктовый дизайн' },
    year: '20—',
    composition: 'arc'
  },
  {
    id: 'work-02',
    title: { en: 'Project placeholder 02', ru: 'Место для проекта 02' },
    category: { en: 'Web Design', ru: 'Веб-дизайн' },
    year: '20—',
    composition: 'split'
  },
  {
    id: 'work-03',
    title: { en: 'Project placeholder 03', ru: 'Место для проекта 03' },
    category: { en: 'Visual Design', ru: 'Визуальный дизайн' },
    year: '20—',
    composition: 'orbit'
  },
  {
    id: 'work-04',
    title: { en: 'Project placeholder 04', ru: 'Место для проекта 04' },
    category: { en: 'Motion & Experiments', ru: 'Моушен и эксперименты' },
    year: '20—',
    composition: 'frame'
  }
];

export const playgroundCards: Card[] = [
  {
    id: 'play-01',
    title: { en: 'Experiment placeholder 01', ru: 'Место для эксперимента 01' },
    category: { en: 'Experiment', ru: 'Эксперимент' },
    year: '20—',
    composition: 'orbit'
  },
  {
    id: 'play-02',
    title: { en: 'Experiment placeholder 02', ru: 'Место для эксперимента 02' },
    category: { en: 'Interactive Concept', ru: 'Интерактивная концепция' },
    year: '20—',
    composition: 'frame'
  },
  {
    id: 'play-03',
    title: { en: 'Experiment placeholder 03', ru: 'Место для эксперимента 03' },
    category: { en: 'Creative Coding', ru: 'Креативный кодинг' },
    year: '20—',
    composition: 'arc'
  },
  {
    id: 'play-04',
    title: { en: 'Experiment placeholder 04', ru: 'Место для эксперимента 04' },
    category: { en: 'Personal Study', ru: 'Личное исследование' },
    year: '20—',
    composition: 'split'
  }
];
