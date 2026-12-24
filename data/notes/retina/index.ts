//data\notes\retina\index.ts

import type { NoteVolume } from "@/shared/types/note";
import { anatomy } from "./anatomy";
import { paraclinical } from "./paraclinical";
import { amdCnv } from "./amd-cnv";
import { diabeticRetinopathy } from "./diabetic-retinopathy";
import { cardiovascularRetina } from "./cardiovascular-retina";
import { retinalVascularDiseases } from "./retinal-vascular-diseases";
import { IDNote } from "./inherited-disorders";



export const retinaVolume: NoteVolume = {
  key: "retina",
  title: "Retina",
  chapters: [anatomy, paraclinical, amdCnv, diabeticRetinopathy, cardiovascularRetina, retinalVascularDiseases, IDNote],
};
