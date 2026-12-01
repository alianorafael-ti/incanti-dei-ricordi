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
  titlePlacement?: "text" | "photo";
  paragraphs: string[];
  photo?: RicordiPhoto;
  hidePhoto?: boolean;

  inscription?: {
    title: string;
    subtitle: string;
    institution: string;
    year: string;
  };
}

export interface RicordiExperience {
  id: string;
  cover: RicordiCover;
  chapters: RicordiChapter[];
  music?: string;
}