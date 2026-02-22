import { CareerType, CareerInfo } from './types';

export const CAREERS: Record<CareerType, CareerInfo> = {
  [CareerType.DEVELOPER]: {
    type: CareerType.DEVELOPER,
    baseRate: 15,
    skills: ['Mantiq', 'Matematika', 'Muammo yechish', 'Diqqat'],
    description: 'Kod yozish orqali dunyoni o\'zgartiring.'
  },
  [CareerType.DESIGNER]: {
    type: CareerType.DESIGNER,
    baseRate: 12,
    skills: ['Kreativlik', 'Ranglar nazariyasi', 'UX/UI', 'Muloqot'],
    description: 'Go\'zallik va qulaylikni birlashtiring.'
  },
  [CareerType.DOCTOR]: {
    type: CareerType.DOCTOR,
    baseRate: 18,
    skills: ['Biologiya', 'Mas\'uliyat', 'Tezkor qaror', 'Empatiya'],
    description: 'Insonlar hayotini saqlab qoling.'
  },
  [CareerType.ENGINEER]: {
    type: CareerType.ENGINEER,
    baseRate: 14,
    skills: ['Fizika', 'Chizmachilik', 'Tizimli fikrlash', 'Aniqlik'],
    description: 'Murakkab tizimlar va inshootlar yarating.'
  },
  [CareerType.ENTREPRENEUR]: {
    type: CareerType.ENTREPRENEUR,
    baseRate: 10, // Starts low, but high potential
    skills: ['Liderlik', 'Sotuv', 'Tavakkalchilik', 'Strategiya'],
    description: 'O\'z biznesingizni noldan quring.'
  },
  [CareerType.TEACHER]: {
    type: CareerType.TEACHER,
    baseRate: 11,
    skills: ['Nutq', 'Sabr', 'Metodika', 'Psixologiya'],
    description: 'Kelajak avlodni tarbiyalang.'
  },
  [CareerType.MARKETING]: {
    type: CareerType.MARKETING,
    baseRate: 13,
    skills: ['Analitika', 'Kreativlik', 'Psixologiya', 'Sotuv'],
    description: 'Mahsulotlarni mashhur qiling.'
  }
};

export const INITIAL_STATE = {
  money: 500,
  energy: 100,
  stress: 0,
  day: 1,
  discipline: 1.0,
  inventory: [],
  history: ['O\'yin boshlandi!']
};
