type Copy = { en: string; ru: string };
export interface Shot {
  category: 'icon' | 'interface';
  src: string;
  type: 'image' | 'video';
  preview: string;
  title: Copy;
  description: Copy;
  x: number;
  y: number;
  width: number;
}

export const shots: Shot[] = [
  {
    category: 'interface',
    src: './playground/funtik.png', type: 'image', preview: './playground/funtik.webp',
    title: { en: 'Funtik', ru: 'Funtik' },
    description: { en: 'Sleep breakdown from a smart collar.', ru: 'Сводка сна с умного ошейника.' },
    x: 65, y: 250, width: 166
  },
  {
    category: 'interface',
    src: './playground/familyos.png', type: 'image', preview: './playground/familyos.webp',
    title: { en: 'FamilyOS', ru: 'FamilyOS' },
    description: { en: 'Parental controls · locked screen.', ru: 'Родительский контроль · экран блокировки.' },
    x: 325, y: 125, width: 166
  },
  {
    category: 'interface',
    src: './playground/painting.png', type: 'image', preview: './playground/painting.webp',
    title: { en: 'Painting Guide', ru: 'Painting Guide' },
    description: { en: 'Scan view with a framed portrait.', ru: 'Портрет в рамке сканирования.' },
    x: 625, y: 48, width: 148
  },
  {
    category: 'interface',
    src: './playground/gallery.png', type: 'image', preview: './playground/gallery.webp',
    title: { en: 'My Gallery', ru: 'My Gallery' },
    description: { en: 'Artwork collection and search.', ru: 'Коллекция картин и поиск.' },
    x: 817, y: 105, width: 135
  },
  {
    category: 'interface',
    src: './playground/disney.png', type: 'image', preview: './playground/disney.webp',
    title: { en: 'My Disney investment', ru: 'My Disney investment' },
    description: { en: 'Castle and November investment chart.', ru: 'Замок и график инвестиций за ноябрь.' },
    x: 1060, y: 248, width: 172
  },
  {
    category: 'icon',
    src: './playground/fresh.png', type: 'image', preview: './playground/fresh.webp',
    title: { en: 'Ozon fresh', ru: 'Ozon fresh' },
    description: { en: 'Pink apples on turquoise.', ru: 'Розовые яблоки на бирюзовом фоне.' },
    x: 67, y: 38, width: 128
  },
  {
    category: 'icon',
    src: './playground/cat.png', type: 'image', preview: './playground/cat.webp',
    title: { en: 'Masked cat', ru: 'Кот в маске' },
    description: { en: 'Black cat on orange.', ru: 'Чёрный кот на оранжевом фоне.' },
    x: 401, y: 555, width: 100
  },
  {
    category: 'icon',
    src: './playground/tags.png', type: 'image', preview: './playground/tags.webp',
    title: { en: 'Tags', ru: 'Бирки' },
    description: { en: 'Three folded tags on coral.', ru: 'Три сложенные бирки на коралловом фоне.' },
    x: 687, y: 462, width: 155
  },
  {
    category: 'icon',
    src: './playground/heart.png', type: 'image', preview: './playground/heart.webp',
    title: { en: 'Heart', ru: 'Сердце' },
    description: { en: 'Blue heart inside pink rings.', ru: 'Синее сердце внутри розовых колец.' },
    x: 1126, y: 55, width: 98
  }
];
