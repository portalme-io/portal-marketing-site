import type { Metadata } from "next";
import { LegalDocument, LegalList, LegalSection, legalLink } from "../components/Legal";
import { PLATFORM_NAME, PRIVACY_CONTACT_EMAIL } from "../lib/site";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <LegalDocument title="Accessibility">
      <LegalSection title="Our commitment">
        <p>
          {PLATFORM_NAME} is committed to making our platform and this website
          usable by people with a wide range of abilities. We aim to follow
          widely recognized accessibility practices, including semantic HTML,
          keyboard navigation support, sufficient color contrast in default
          themes, descriptive labels on interactive controls, and respect for
          reduced-motion preferences. Our target is WCAG 2.2 AA.
        </p>
      </LegalSection>

      <LegalSection title="Public workspace sites">
        <p>
          With Portal Pro, workspace owners can customize colors, fonts, and
          layout on their public sites. Custom themes may affect contrast or
          readability. If you encounter barriers on a specific workspace site,
          contact that workspace owner directly, since they control their
          published branding and content.
        </p>
      </LegalSection>

      <LegalSection title="Known limitations">
        <p>
          Some third-party components (such as embedded maps, payment flows, or
          authentication screens) may not fully meet accessibility standards. We
          work to choose accessible providers and welcome feedback on areas that
          need improvement.
        </p>
      </LegalSection>

      <LegalSection title="Feedback">
        <p>
          If you have difficulty using {PLATFORM_NAME} or need content in an
          alternative format, contact us at{" "}
          <a className={legalLink} href={`mailto:${PRIVACY_CONTACT_EMAIL}`}>
            {PRIVACY_CONTACT_EMAIL}
          </a>
          . Please include:
        </p>
        <LegalList
          items={[
            "The page or feature you were using",
            "A description of the problem",
            "The browser and assistive technology you use, if applicable",
          ]}
        />
        <p>We will try to respond and address barriers in a reasonable timeframe.</p>
      </LegalSection>
    </LegalDocument>
  );
}
