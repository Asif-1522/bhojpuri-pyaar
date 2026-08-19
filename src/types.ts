export interface Quote {
  id: string;
  hindi: string;
  transliteration: string;
  translation: string;
  dialect: 'Bhojpuri' | 'Maithili' | 'Magahi' | 'Hindi-Bihari';
  context: string;
}

export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  origin: string;
  youtubeId: string;
  duration: string;
  vibe: string;
}

export interface NostalgicMemory {
  id: string;
  title: string;
  hindiTitle: string;
  location: string;
  tagline: string;
  description: string;
  details: string[];
  era: string;
  iconName: string;
  color: string;
}

export interface DialectPhrase {
  dialect: string;
  phrase: string;
  meaning: string;
  literal: string;
  example: string;
  audioPronunciationText: string;
}

export interface PremPatra {
  sender: string;
  receiver: string;
  location: string;
  date: string;
  letterHindi: string;
  letterEnglish: string;
  stampCity: string;
}
