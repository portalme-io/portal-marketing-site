import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, LegalList, LegalSection, legalLink } from "../components/Legal";
import { PLATFORM_NAME, PRIVACY_CONTACT_EMAIL } from "../lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalDocument title="Privacy Policy">
      <LegalSection title="Overview">
        <p>
          {PLATFORM_NAME} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
          provides software that lets businesses and organizations publish
          events, posts, newsletters, and member sites. This Privacy Policy
          explains how we collect, use, and share personal information when you
          use our platform and this website.
        </p>
        <p>
          If you sign up through a workspace&apos;s public site, that workspace
          owner is usually responsible for how your relationship with them is
          described. We process certain data on their behalf as a service
          provider.
        </p>
      </LegalSection>

      <LegalSection title="This website">
        <p>
          This marketing website does not require an account. If you type a
          workspace name into the sign-up field, it is passed to the sign-up
          page in the address and is not stored by this website.
        </p>
      </LegalSection>

      <LegalSection title="Information we collect">
        <p>We collect information you provide directly, such as:</p>
        <LegalList
          items={[
            "Email address and account credentials (via our authentication provider)",
            "Name, when available from your identity provider",
            "Workspace name and URL slug when you create a workspace site",
            "Content you publish (events, posts, newsletter material, and related media)",
          ]}
        />
        <p>We also collect information automatically, including:</p>
        <LegalList
          items={[
            "Approximate signup location (city, region, country, and estimated coordinates) derived from your IP address when you create an account. We do not collect precise GPS location",
            "Authentication and security logs needed to operate the service",
            "Usage and device information standard to web applications (such as browser type and pages visited)",
          ]}
        />
        <p>
          We do not store your raw IP address in your user profile. Signup
          location is recorded once at account creation and is not updated on
          later sign-ins.
        </p>
      </LegalSection>

      <LegalSection title="How we use signup location">
        <p>
          When you create an account on a workspace, we estimate your general
          location from your IP address so the workspace owner can understand
          where members signed up (for example, which city or region). This
          powers the Users and analytics view, helping owners plan events and
          outreach closer to their audience.
        </p>
        <p>
          We do not use signup location for advertising, sale to data brokers,
          or unrelated profiling. Workspace owners can view signup location for
          members of their workspace in the Users list and location analytics.
        </p>
      </LegalSection>

      <LegalSection title="How we use information generally">
        <LegalList
          items={[
            "Provide, secure, and improve the platform",
            "Authenticate you and manage your account",
            "Send newsletters and transactional messages when you or your workspace owner enable them",
            "Process billing for paid workspace features",
            "Comply with law and enforce our Terms of Service",
          ]}
        />
      </LegalSection>

      <LegalSection title="How we share information">
        <p>We may share personal information with:</p>
        <LegalList
          items={[
            "Workspace owners, including your email and signup location for members of their workspace",
            "Service providers for authentication, hosting, email delivery, payment processing, social publishing, ticketing integrations, and media storage, under contracts that limit their use of your data",
            "Legal authorities, when required by law or to protect rights, safety, and security",
          ]}
        />
        <p>We do not sell your personal information.</p>
      </LegalSection>

      <LegalSection title="Retention">
        <p>
          We keep account information, including signup location, for as long as
          your account exists in a workspace. When a workspace owner or we delete
          your user record, associated signup location data is removed with it.
          Backup and log retention may persist for a limited period for security
          and disaster recovery.
        </p>
      </LegalSection>

      <LegalSection title="Your rights and choices">
        <p>
          Depending on where you live, you may have the right to access,
          correct, delete, or export personal information we hold about you, or
          to object to certain processing. To make a request, contact us at{" "}
          <a className={legalLink} href={`mailto:${PRIVACY_CONTACT_EMAIL}`}>
            {PRIVACY_CONTACT_EMAIL}
          </a>
          . We may need to verify your identity before responding.
        </p>
        <p>
          If you signed up through a workspace, the workspace owner may also
          hold information about you. Contact them directly for
          workspace-specific requests, or contact us if you need help routing
          your request.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          We use industry-standard measures to protect data in transit and at
          rest, including HTTPS and access controls. No method of transmission
          or storage is completely secure; we cannot guarantee absolute
          security.
        </p>
      </LegalSection>

      <LegalSection title="International users">
        <p>
          If you access the service from outside the United States, your
          information may be processed in the United States or other countries
          where we or our providers operate. Those countries may have different
          data protection laws than your home country.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          The service is not directed to children under 13 (or the minimum age
          required in your jurisdiction). We do not knowingly collect personal
          information from children.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may update this Privacy Policy from time to time. We will post the
          revised policy on this page and update the &quot;Last updated&quot;
          date. Continued use of the service after changes constitutes acceptance
          of the updated policy.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about this Privacy Policy or our data practices:{" "}
          <a className={legalLink} href={`mailto:${PRIVACY_CONTACT_EMAIL}`}>
            {PRIVACY_CONTACT_EMAIL}
          </a>
          . See also our{" "}
          <Link className={legalLink} href="/terms">
            Terms of Service
          </Link>
          .
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
