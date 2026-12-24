// shared/types/note.ts
export type NotePage =
  | {
      id: string;
      type: "note";
      label: string;
      text: string;
      image?: string;
    }
  | {
      id: string;
      type: "mcq";
      label: string;
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
      questionImage?: string;
    }
  | {
      id: string;
      type: "fillBlank";
      label: string;
      text: string;
      image?: string;
    } & (
      | {
          answer: string;
          answers?: never;
        }
      | {
          answers: string[];
          answer?: never;
        }
    );

  export type NoteImage = {
  id: string;
  src: string;
  alt?: string;
};

export type NoteSection = {
  slug: string;
  title: string;
  description?: string;
  pages: NotePage[];
  images?: NoteImage[];
};

// One chapter
export type Note = {
  key: string; // stable chapter id, unique within the volume
  title: string; // chapter name
  chapter?: number;
  sections: NoteSection[];
};

// One book volume
export type NoteVolume = {
  key: string;
  title: string;
  chapters: Note[];
};
