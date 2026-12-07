import { beyondCode } from "../data/content.js";
import { RowList } from "./RowList.jsx";
import { Section } from "./Section.jsx";

export function BeyondCode() {
  return (
    <Section id="beyond-code" title="Beyond code">
      {beyondCode.text && <p className="m-0 text-muted">{beyondCode.text}</p>}
      <RowList rows={beyondCode.rows} className="mt-6" />
    </Section>
  );
}
