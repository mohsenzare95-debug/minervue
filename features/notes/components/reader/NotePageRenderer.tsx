//features\notes\components\reader\NotePageRenderer.tsx
import type { NotePage, NoteImage } from "@/shared/types/note";
import NotePageComponent from "./NotePage";
import MCQPage from "./MCQPage";
import FillBlankPage from "./FillBlankPage";

export default function NotePageRenderer({
  page,
  images = [],
}: {
  page: NotePage;
  images?: NoteImage[];
}) {
  switch (page.type) {
    case "note":
      return (
  <NotePageComponent
    page={page}
    images={images}
  />
);

    case "mcq":
      return <MCQPage page={page} />;

    case "fillBlank":
      return <FillBlankPage page={page} />;

    default:
      return null;
  }
}