export interface RicordiPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface RicordiCover {
  title: string;
  subtitle?: string;
  dedication?: string;
  author?: string;
}

export interface RicordiChapter {
  id: string;
  title: string;
  subtitle?: string;
  paragraphs: string[];
  photos?: RicordiPhoto[];
}

export interface RicordiExperience {
  id: string;
  cover: RicordiCover;
  chapters: RicordiChapter[];
  music?: string;
}