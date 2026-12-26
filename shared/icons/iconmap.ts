// shared/icons/iconMap.ts
import {
  Siren,
  TriangleAlert,
  Brain,
  Dumbbell,
  Dot,
  Flame,
  NotebookPen,
  ListChecks,
  TextCursorInput,
  Soup,
  Swords,
} from "lucide-react";

export const iconMap = {
  FIRE: Flame,
  BRAIN: Brain,
  WARNING: TriangleAlert,
  SIREN: Siren,
  DUMBBELL: Dumbbell,
  DOT: Dot,
  NOODLE: Soup,
  BATTLE: Swords,

  NOTE: NotebookPen,
  QUIZ: ListChecks,
  FILL: TextCursorInput,
} as const;