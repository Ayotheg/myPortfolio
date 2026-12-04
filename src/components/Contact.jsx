import { contact, resume } from "../data/content.js";
import { Link, TextLink } from "./Link.jsx";
import { QuickNote } from "./QuickNote.jsx";
import { RowList } from "./RowList.jsx";
import { Section } from "./Section.jsx";

export function Contact() {
  const { heading, button, booking, secondary, quickNote, rows } = contact;

  return (
    <Section id="contact" className="mt-24">
      {heading && (
        <p className="m-0 text-[22px] leading-[1.4] font-medium tracking-[-0.01em]">{heading}</p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {button?.href && (
          <Link
            href={button.href}
            className="inline-flex min-h-11 items-center rounded-[999px] bg-ink px-5 text-[14px] font-medium text-paper no-underline"
          >
            {button.label}
          </Link>
        )}
        {booking?.href && (
          <Link
            href={booking.href}
            className="inline-flex min-h-11 items-center rounded-[999px] border border-hairline px-5 text-[14px] font-medium text-ink no-underline transition-colors hover:border-ink"
          >
            {booking.label}
          </Link>
        )}
        {resume?.href && (
          <TextLink
            href={resume.href}
            target="_blank"
            rel="noreferrer"
            className="px-1 text-[14px]"
          >
            {resume.label}
          </TextLink>
        )}
        {secondary?.href && (
          <span className="self-center text-[14px] text-muted">
            {secondary.before} <TextLink href={secondary.href}>{secondary.label}</TextLink>
          </span>
        )}
      </div>
      {quickNote?.accessKey && <QuickNote {...quickNote} />}
      <RowList rows={rows} rowPadding="py-3.5" wrapValue className="mt-10" />
    </Section>
  );
}
