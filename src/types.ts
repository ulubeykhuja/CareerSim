export enum CareerType {
  DEVELOPER = 'Dasturchi',
  DESIGNER = 'Dizayner',
  DOCTOR = 'Shifokor',
  ENGINEER = 'Muhandis',
  ENTREPRENEUR = 'Tadbirkor',
  TEACHER = 'O\'qituvchi',
  MARKETING = 'Marketing'
}

export enum CareerStage {
  JUNIOR = 'Junior',
  MIDDLE = 'Middle',
  SENIOR = 'Senior'
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
}

export interface Character {
  name: string;
  gender: 'male' | 'female';
  appearance: {
    skinColor: string;
    hairStyle: string;
    clothing: string;
  };
}

export interface GameState {
  character: Character | null;
  career: CareerType | null;
  stage: CareerStage;
  money: number;
  energy: number; // 0-100
  stress: number; // 0-100
  day: number;
  skills: Skill[];
  inventory: string[];
  discipline: number; // 0.5 - 1.5
  history: string[];
}

export interface CareerInfo {
  type: CareerType;
  baseRate: number;
  skills: string[];
  description: string;
}
