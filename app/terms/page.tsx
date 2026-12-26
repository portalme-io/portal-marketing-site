import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, LegalList, LegalSection, legalLink } from "../components/Legal";
import {
  PLATFORM_NAME,
  PRIVACY_CONTACT_EMAIL,
  PRO_PRICE,
  SOCIAL_ADDON_PRICE,
} from "../lib/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalDocument title="Terms of Service">
      <LegalSection title="Agreement">
        <p>
          These Terms of Service (&quot;Terms&quot;) govern your use of{" "}
          {PLATFORM_NAME} and this website (&quot;the platform,&quot;
          &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By creating an
          account or using the platform, you agree to these Terms and our{" "}
          <Link className={legalLink} href="/privacy">
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="The service">
        <p>
          {PLATFORM_NAME} lets workspace owners publish public sites, manage
          events and posts, run newsletters and social posts, and manage the
          members of their workspace, including viewing member signup location
          analytics. Features vary by plan (Portal Free and Portal Pro).
        </p>
      </LegalSection>

      <LegalSection title="Accounts">
        <LegalList
          items={[
            "You must provide accurate account information and keep credentials secure.",
            "You are responsible for activity under your account.",
            "You may belong to multiple workspaces with the same email address.",
            "We may suspend or terminate accounts that violate these Terms or pose a security risk.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Workspace owners">
        <p>If you create or administer a workspace, you additionally agree to:</p>
        <LegalList
          items={[
            "Obtain any consents and provide any privacy notices required for your business, including telling members that signup location (city and region from IP address) is collected and visible to you",
            "Use member data only for legitimate business operations, not for unrelated marketing or resale",
            "Comply with applicable laws for email (including CAN-SPAM where relevant) and event communications",
            "Ensure content you publish does not infringe others' rights or violate law",
          ]}
        />
        <p>
          Workspace owners can view member signup location data in the Users
          list and the location analytics view. See our Privacy Policy for how
          that data is collected and retained.
        </p>
      </LegalSection>

      <LegalSection title="Workspace members">
        <p>
          If you join a workspace as a member (not as a workspace owner), your
          relationship with that workspace is separate from these Terms. The
          workspace owner is responsible for its public-facing policies. By
          creating an account, you acknowledge that we estimate your general
          signup location from your IP address as described in our Privacy
          Policy.
        </p>
      </LegalSection>

      <LegalSection title="Third-party services">
        <p>
          Some features connect to services you hold your own account with, such
          as Eventbrite (ticket listings) and Zernio (Instagram publishing). Your
          use of those services is governed by their own terms and fees, and
          availability of those features depends on them.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>You agree not to:</p>
        <LegalList
          items={[
            "Use the platform for unlawful, harmful, or fraudulent purposes",
            "Attempt to access other users' or workspaces' data without authorization",
            "Interfere with or disrupt the platform's operation or security",
            "Upload malware or content that violates intellectual property or privacy rights",
          ]}
        />
      </LegalSection>

      <LegalSection title="Content and ownership">
        <p>
          You retain ownership of content you submit. You grant us a limited
          license to host, display, and transmit that content as needed to
          operate the service (for example, showing your events on your public
          site or sending your newsletter).
        </p>
      </LegalSection>

      <LegalSection title="Billing">
        <p>
          Portal Free is $0. Portal Pro is ${PRO_PRICE} per month per workspace,
          and each additional Instagram profile is ${SOCIAL_ADDON_PRICE} per
          month. Pricing shown at checkout applies to your purchase.
          Subscriptions renew until cancelled. Fees are non-refundable except
          where required by law or explicitly stated otherwise. Workspaces on
          Portal Free have up to 500 MB of photo storage.
        </p>
      </LegalSection>

      <LegalSection title="Disclaimers">
        <p>
          THE PLATFORM IS PROVIDED &quot;AS IS&quot; WITHOUT WARRANTIES OF ANY
          KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A
          PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT GUARANTEE
          UNINTERRUPTED OR ERROR-FREE SERVICE.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of liability">
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE AND OUR SUPPLIERS WILL NOT
          BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
          DAMAGES, OR ANY LOSS OF PROFITS, DATA, OR GOODWILL, ARISING FROM YOUR
          USE OF THE PLATFORM. OUR TOTAL LIABILITY FOR ANY CLAIM RELATING TO THE
          SERVICE IS LIMITED TO THE GREATER OF (A) AMOUNTS YOU PAID US IN THE
          TWELVE MONTHS BEFORE THE CLAIM OR (B) ONE HUNDRED U.S. DOLLARS ($100).
        </p>
      </LegalSection>

      <LegalSection title="Changes and termination">
        <p>
          We may modify these Terms or discontinue features with reasonable
          notice where practicable. You may stop using the platform at any time.
          We may terminate or suspend access for violations of these Terms.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about these Terms:{" "}
          <a className={legalLink} href={`mailto:${PRIVACY_CONTACT_EMAIL}`}>
            {PRIVACY_CONTACT_EMAIL}
          </a>
          .
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
