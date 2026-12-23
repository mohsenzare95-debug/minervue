//data\notes\retina\index.ts

import type { NoteVolume } from "@/shared/types/note";
import { anatomy } from "./anatomy";
import { IDNote } from "./inherited-disorders";
import { paraclinical } from "./paraclinical";


export const retinaVolume: NoteVolume = {
  key: "retina",
  title: "Retina",
  chapters: [anatomy, paraclinical, IDNote],
};
