export enum AppState {
  IDLE = 'IDLE',
  INPUT = 'INPUT',
  PROCESSING = 'PROCESSING',
  RESULT = 'RESULT',
}

export type LanguageCode = 'es' | 'en' | 'fr' | 'it' | 'zh' | 'ru';

export interface UserData {
  name: string;
  email: string;
  wish: string;
}

export interface FortuneResult {
  message: string;
  type: 'GRANTED' | 'DENIED' | 'MYSTERIOUS';
}