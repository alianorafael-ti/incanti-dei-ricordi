export interface LettereContent {
  title?: string;
  recipient: string;
  greeting?: string;
  paragraphs: string[];
  closing?: string;
  signature: string;
  date?: string;
}

export interface LettereExperience {
  id: string;
  letter: LettereContent;
}