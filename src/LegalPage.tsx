import React, { useEffect } from 'react';

// Standalone /privacy and /terms pages. Rendered by main.tsx instead of App, so they load
// without the map. Keep the text in sync with what the code actually does: if you add a
// tracker, a form field, a third-party service or a new kind of browser storage, update the
// privacy policy here and bump LAST_UPDATED.

export type LegalPageKind = 'privacy' | 'terms';

const LAST_UPDATED = 'December 3, 2026';
const CONTACT_EMAIL = 'mappingtherabbithole@gmail.com';

const PAGE_META: Record<LegalPageKind, { title: string; description: string }> = {
  privacy: {
    title: 'Privacy Policy | MTRH Interactive Map',
    description: 'What Mapping the Rabbit Hole collects, why, who it is shared with, and the choices you have.'
  },
  terms: {
    title: 'Terms of Use | MTRH Interactive Map',
    description: 'The rules for using Mapping the Rabbit Hole, submitting content, and donating.'
  }
};

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
    </section>
  );
}

function Contents({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="On this page" className="legal-contents">
      <p className="legal-contents-label">On this page</p>
      <ol>
        {items.map(([id, label]) => (
          <li key={id}><a href={`#${id}`}>{label}</a></li>
        ))}
      </ol>
    </nav>
  );
}

function PrivacyPolicy() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="legal-updated">Last updated: {LAST_UPDATED}</p>

      <p>
        Mapping the Rabbit Hole ("MTRH", "we", "us") is an interactive map, timeline, cartography gallery and codex at
        mappingtherabbithole.com. It is operated by North Beast LLC, an Idaho limited liability company. This policy explains
        what information we collect, why, who it is shared with, and the choices you have.
      </p>

      <div className="legal-summary">
        <p><strong>The short version</strong></p>
        <ul>
          <li>You can browse MTRH without an account. There are no user accounts.</li>
          <li>We use Google Analytics (through Firebase) to see which parts of the site get used. It uses cookies.</li>
          <li>If you submit a record or a community note, the name and links you give are shown publicly. Your email address, if you give one, is never shown publicly.</li>
          <li>We do not sell your personal information or use it for targeted advertising.</li>
          <li>Email <Email /> to ask what we hold about you or to have it deleted.</li>
        </ul>
      </div>

      <Contents items={[
        ['you-give', 'Information you give us'],
        ['automatic', 'Information collected automatically'],
        ['cookies', 'Cookies and browser storage'],
        ['use', 'How we use information'],
        ['sharing', 'Who we share it with'],
        ['retention', 'How long we keep it'],
        ['rights', 'Your choices and rights'],
        ['children', 'Children'],
        ['security', 'Security and international transfers'],
        ['changes', 'Changes to this policy'],
        ['contact', 'Contact us'],
      ]} />

      <Section id="you-give" title="1. Information you give us">
        <h3>Submissions ("Submit Intel")</h3>
        <p>When you submit a record, we collect what you enter in the form:</p>
        <ul>
          <li><strong>The record itself:</strong> title, category, description, date, location, sources, and any images or media links you add. Uploaded images are compressed in your browser and stored with the submission.</li>
          <li><strong>Your name and a social or website link</strong> (both optional). If your submission is approved, these are shown publicly as credit.</li>
          <li><strong>Your email address</strong> (optional). It is used only to contact you about your submission. It is stored separately from the submission, is visible only to the site administrator, and is never shown on the site. A copy of each submission, including the email address, is also sent to our team inbox so we can review it.</li>
        </ul>
        <p>Submissions are reviewed before they appear. Approved submissions, including the name and link you gave, are public.</p>

        <h3>Community notes</h3>
        <p>When you add a community note to a record, we store the name you enter and your note. Both are shown publicly next to the record.</p>

        <h3>Inaccuracy reports</h3>
        <p>When you report a problem with a record, we store which record it was and what you wrote. Reports are not public.</p>

        <h3>Emails to us</h3>
        <p>If you email us, we receive your email address and whatever you send, and use it to reply.</p>

        <h3>Donations</h3>
        <p>
          Donations are handled entirely by PayPal on PayPal's own site. We never see your card or bank details. PayPal shares with
          us the details it gives every payment recipient, such as your name, email address and the amount. PayPal's use of your
          information is covered by <a href="https://www.paypal.com/us/legalhub/privacy-full" target="_blank" rel="noopener noreferrer">PayPal's privacy statement</a>.
        </p>
      </Section>

      <Section id="automatic" title="2. Information collected automatically">
        <h3>Analytics</h3>
        <p>
          We use Google Analytics for Firebase to understand how the site is used. It records pages viewed and actions such as
          searches (including the words searched), records and map pins opened, layers switched on or off, media viewed and audio
          played. Google also collects technical information such as your browser and device type, screen size, the site that
          referred you, and an approximate location (city or country) derived from your IP address. Google states that Google
          Analytics 4 does not log or store IP addresses. We see this information in aggregate reports, not as a profile of you.
        </p>

        <h3>Server logs and abuse protection</h3>
        <p>
          Our hosting provider (Google Cloud) records standard request logs: IP address, browser type, the page or file requested
          and the time. We use these to keep the site running, fix errors and block abuse. To limit spam, our server also
          counts recent requests per IP address in memory for a short time.
        </p>

        <h3>Likes</h3>
        <p>Liking a record adds one to a public count. We do not record who liked it. The list of records you have liked is kept only in your own browser.</p>
      </Section>

      <Section id="cookies" title="3. Cookies and browser storage">
        <p>Cookies and browser storage are small pieces of data saved in your browser. MTRH uses these:</p>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr><th scope="col">Name</th><th scope="col">Set by</th><th scope="col">Purpose</th><th scope="col">How long</th></tr>
            </thead>
            <tbody>
              <tr><td data-label="Name"><code>_ga</code>, <code>_ga_*</code></td><td data-label="Set by">Google Analytics</td><td data-label="Purpose">Tells visits apart so we can count visitors and see how the site is used</td><td data-label="How long">Up to 2 years</td></tr>
              <tr><td data-label="Name">Firebase storage (IndexedDB)</td><td data-label="Set by">Google Firebase</td><td data-label="Purpose">Identifiers Firebase needs to send analytics</td><td data-label="How long">Until cleared</td></tr>
              <tr><td data-label="Name"><code>mtrh_onboarding_completed</code>, <code>mtrh_timeline_onboarding_completed</code></td><td data-label="Set by">MTRH (local storage)</td><td data-label="Purpose">Remembers that you have seen the intro tours</td><td data-label="How long">Until cleared</td></tr>
              <tr><td data-label="Name"><code>mtrh_timeline_eras_order_v2</code></td><td data-label="Set by">MTRH (local storage)</td><td data-label="Purpose">Remembers how you arranged the timeline</td><td data-label="How long">Until cleared</td></tr>
              <tr><td data-label="Name"><code>userLikedIds</code>, <code>likes_cleared_*</code></td><td data-label="Set by">MTRH (local storage)</td><td data-label="Purpose">Remembers which records you have liked</td><td data-label="How long">Until cleared</td></tr>
              <tr><td data-label="Name">Mapbox storage</td><td data-label="Set by">Mapbox</td><td data-label="Purpose">Mapbox, our map provider, may store an identifier to measure map usage</td><td data-label="How long">Until cleared</td></tr>
              <tr><td data-label="Name">YouTube cookies</td><td data-label="Set by">YouTube (Google)</td><td data-label="Purpose">Set when a page shows an embedded YouTube video</td><td data-label="How long">Set by YouTube</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          The MTRH local storage items stay on your device and are not sent to us. You can delete cookies and site data at any time
          in your browser settings. You can also block Google Analytics with
          Google's <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">opt-out browser add-on</a>.
          Blocking cookies does not stop the site from working.
        </p>
      </Section>

      <Section id="use" title="4. How we use information">
        <ul>
          <li>To run the site and show the records, notes and credits you see on it</li>
          <li>To review submissions and reports, and to contact you about a submission if you gave an email address</li>
          <li>To understand which features get used and improve the site</li>
          <li>To keep the site secure and prevent spam and abuse</li>
          <li>To reply to your messages and meet legal obligations</li>
        </ul>
        <p>
          If you are in the European Economic Area, the United Kingdom or Switzerland, our legal bases are: your consent (analytics
          cookies); performing what you asked us to do (handling your submission or message); and our legitimate interests in running,
          securing and improving the site.
        </p>
      </Section>

      <Section id="sharing" title="5. Who we share it with">
        <p>We share information only with services that help us run MTRH, and only as needed for them to do so:</p>
        <ul>
          <li><strong>Google</strong> (Firebase, Google Analytics, Google Cloud): hosting, database and analytics</li>
          <li><strong>Mapbox</strong>: map tiles and place search. Anything you type into a location search box is sent to Mapbox.</li>
          <li><strong>YouTube</strong>: embedded videos</li>
          <li><strong>Google Fonts</strong>: the site's typeface is loaded from Google's servers, so Google receives your IP address and browser details when a page loads</li>
          <li><strong>PayPal</strong>: donations</li>
          <li><strong>Image and document hosts</strong>: many images on MTRH are loaded straight from where they are published, such as Wikimedia Commons, the Internet Archive, images.weserv.nl and Cloudflare. Your browser connects to those sites to load them, so they receive your IP address. Some media is fetched through our own server instead, in which case the original host sees our server and not you.</li>
          <li><strong>Our email provider</strong>: to deliver submission notifications to our team inbox</li>
        </ul>
        <p>
          We may also disclose information if the law requires it, to protect the rights or safety of MTRH or others, or as part of
          a sale or transfer of the site. We do not sell your personal information, and we do not share it for targeted advertising.
        </p>
      </Section>

      <Section id="retention" title="6. How long we keep it">
        <ul>
          <li><strong>Submissions and community notes:</strong> for as long as they are on the site, or until you ask us to remove them. If a submission is rejected or deleted, its email address is deleted with it.</li>
          <li><strong>Inaccuracy reports:</strong> until they have been dealt with.</li>
          <li><strong>Analytics:</strong> under the retention period set in Google Analytics, which is no longer than 14 months for detailed data.</li>
          <li><strong>Server logs:</strong> under Google Cloud's standard log retention.</li>
          <li><strong>Emails:</strong> for as long as needed to deal with your message.</li>
        </ul>
      </Section>

      <Section id="rights" title="7. Your choices and rights">
        <p>
          You can ask us to show you, correct or delete the information we hold about you, including removing a submission or
          community note, by emailing <Email />. We may need to confirm the request came from you. We will answer within 30 days.
        </p>
        <p>
          If you are in the European Economic Area, the United Kingdom or Switzerland, you also have the right to object to or
          restrict how we use your information, to receive a copy of it in a portable format, and to withdraw consent at any time.
          You can also complain to your local data protection authority.
        </p>
        <p>
          If you live in a US state with a consumer privacy law, you may have similar rights. We will honor them regardless of
          whether the law requires it for a site of our size. We will not treat you differently for using any of these rights.
        </p>
      </Section>

      <Section id="children" title="8. Children">
        <p>
          MTRH is not directed to children under 13, and we do not knowingly collect personal information from them. If you are
          under 13, please do not submit anything or send us information. If you believe a child has, email us and we will delete it.
        </p>
      </Section>

      <Section id="security" title="9. Security and international transfers">
        <p>
          We use reasonable safeguards, such as encrypted connections, restricted database access and an administrator-only area
          for private data. No website can guarantee perfect security.
        </p>
        <p>
          MTRH is run from the United States, and our service providers may process information in the United States and other
          countries. Those countries may have different data protection laws from yours.
        </p>
      </Section>

      <Section id="changes" title="10. Changes to this policy">
        <p>If we change this policy, we will update the date at the top. If a change is significant, we will also say so on the site.</p>
      </Section>

      <Section id="contact" title="11. Contact us">
        <p>North Beast LLC, operator of Mapping the Rabbit Hole<br />Email: <Email /></p>
      </Section>
    </>
  );
}

function TermsOfUse() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p className="legal-updated">Last updated: {LAST_UPDATED}</p>

      <p>
        These terms apply to your use of Mapping the Rabbit Hole ("MTRH", "we", "us") at mappingtherabbithole.com, operated by
        North Beast LLC, an Idaho limited liability company. By using the site you agree to these terms. If you do not agree,
        please do not use the site. Our <a href="/privacy">Privacy Policy</a> explains how we handle personal information.
      </p>

      <Contents items={[
        ['eligibility', 'Who can use MTRH'],
        ['content', 'What MTRH is, and is not'],
        ['places', 'Visiting places on the map'],
        ['submissions', 'Your submissions and notes'],
        ['conduct', 'Rules of conduct'],
        ['ip', 'Our content and third-party material'],
        ['copyright', 'Copyright complaints'],
        ['links', 'Third-party sites and services'],
        ['donations', 'Donations'],
        ['disclaimers', 'Disclaimers'],
        ['liability', 'Limitation of liability'],
        ['indemnity', 'Indemnity'],
        ['law', 'Governing law'],
        ['changes', 'Changes and termination'],
        ['contact', 'Contact us'],
      ]} />

      <Section id="eligibility" title="1. Who can use MTRH">
        <p>
          You must be at least 13 years old to use MTRH. If you are under 18, you need a parent or guardian's permission to submit
          anything to the site.
        </p>
      </Section>

      <Section id="content" title="2. What MTRH is, and is not">
        <p>
          MTRH collects reports, legends, historical records, research, theories and speculation about unexplained phenomena, ancient
          sites, cryptids, UFO cases and related subjects. Including something on the site does not mean we have verified it,
          believe it, or endorse it. Records summarize what sources claim, and those sources can be wrong.
        </p>
        <p>
          Information on MTRH may be inaccurate, incomplete or out of date. It is provided for entertainment, education and
          research. It is not professional, legal, medical, safety or historical advice. Check original sources before relying on
          anything here. If you think a record is wrong, use the report button on that record or email us.
        </p>
      </Section>

      <Section id="places" title="3. Visiting places on the map">
        <p>
          Locations on MTRH may be approximate, outdated or wrong. Many are on private property, restricted government land,
          protected archaeological or cultural sites, or in dangerous terrain such as caves, mines and remote wilderness.
        </p>
        <ul>
          <li>Do not trespass. A place appearing on MTRH does not mean you are allowed to visit it.</li>
          <li>Do not disturb, dig at, or remove anything from archaeological, historical, burial or sacred sites. In many places this is a crime.</li>
          <li>Follow all laws, posted signs and the instructions of landowners and authorities.</li>
        </ul>
        <p>If you choose to visit any location, you do so entirely at your own risk.</p>
      </Section>

      <Section id="submissions" title="4. Your submissions and notes">
        <p>
          You keep ownership of anything you submit, including records, media and community notes ("your content"). By submitting
          it, you give North Beast LLC a worldwide, non-exclusive, royalty-free license to host, display, reproduce, edit, adapt
          (for example cropping, resizing or correcting), translate and distribute your content on MTRH and in promoting MTRH.
          If you ask us to remove your content, we will remove it from the site within a reasonable time. Copies may remain for a
          while in backups, and we cannot recall copies other people have already shared.
        </p>
        <p>When you submit content, you promise that:</p>
        <ul>
          <li>you created it, or you have permission to share it and to grant the license above;</li>
          <li>it is accurate to the best of your knowledge, and anything you present as fact is not knowingly false;</li>
          <li>it does not include private information about another person (such as a home address or phone number) without their permission;</li>
          <li>it is not defamatory, harassing, hateful, obscene, or otherwise unlawful, and it does not infringe anyone's rights.</li>
        </ul>
        <p>
          We review submissions and may edit, decline or remove any content at any time, for any reason, without notice. If you
          give a name or link with your submission, it may be shown publicly as credit. Submissions are voluntary and unpaid.
        </p>
      </Section>

      <Section id="conduct" title="5. Rules of conduct">
        <p>When using MTRH, you agree not to:</p>
        <ul>
          <li>break the law or help anyone else do so;</li>
          <li>post spam, malware or misleading links, or impersonate anyone;</li>
          <li>attack, overload or try to break into the site or its database, or get around its security or rate limits;</li>
          <li>scrape or copy the site's content in bulk, or use automated tools in a way that disrupts the site;</li>
          <li>harass other people or post their private information.</li>
        </ul>
      </Section>

      <Section id="ip" title="6. Our content and third-party material">
        <p>
          The MTRH name and logo, the site's design and code, our original writing, and our selection and arrangement of the
          collection are owned by North Beast LLC and protected by copyright and other laws. You may view the site, share links to
          it and use its share features. Please do not copy or republish substantial parts of it without permission.
        </p>
        <p>
          Many images, maps, documents and quotations on MTRH belong to other people or are in the public domain. They remain the
          property of their owners and are shown for commentary, research and education, with credit and links to sources where we
          have them. Our copyright notice does not claim ownership of third-party material.
        </p>
      </Section>

      <Section id="copyright" title="7. Copyright complaints">
        <p>
          We respect copyright. If you believe material on MTRH infringes your copyright, email <Email /> with:
        </p>
        <ol>
          <li>the work you believe is infringed;</li>
          <li>the link to the material on MTRH;</li>
          <li>your name, address, phone number and email address;</li>
          <li>a statement that you believe in good faith the use is not authorized by the owner, its agent or the law;</li>
          <li>a statement, under penalty of perjury, that the information in your notice is accurate and that you are the owner or authorized to act for the owner;</li>
          <li>your physical or electronic signature.</li>
        </ol>
        <p>
          We will remove or disable material that we find, or are properly notified, infringes. If your content was removed and you
          believe it was a mistake, you may send us a counter-notice. We will remove repeat infringers' content and may block their
          submissions.
        </p>
      </Section>

      <Section id="links" title="8. Third-party sites and services">
        <p>
          MTRH links to, and embeds content from, other websites and services such as YouTube, Mapbox, PayPal and the sites where
          sources and images are published. We do not control them and are not responsible for their content or practices. Their
          own terms and privacy policies apply.
        </p>
      </Section>

      <Section id="donations" title="9. Donations">
        <p>
          Donations are voluntary gifts to support the site. They are processed by PayPal, and PayPal's terms apply. You receive no
          goods, services or special access in return. North Beast LLC is not a charity, so donations are not tax-deductible.
        </p>
        <p>
          Donations are non-refundable, except where the law requires a refund. If you made a donation by mistake, such as the wrong
          amount or a duplicate, email us within 30 days and we will refund it.
        </p>
      </Section>

      <Section id="disclaimers" title="10. Disclaimers">
        <p>
          MTRH is provided "as is" and "as available", without warranties of any kind, whether express or implied, including
          warranties of accuracy, merchantability, fitness for a particular purpose and non-infringement. We do not promise that the
          site will be uninterrupted, error-free or secure, or that any information on it is correct.
        </p>
      </Section>

      <Section id="liability" title="11. Limitation of liability">
        <p>
          To the fullest extent the law allows, North Beast LLC and its owners, employees and contributors will not be liable for
          any indirect, incidental, special, consequential or punitive damages, or for any loss of data, profits or goodwill, or for
          any injury or property damage arising from your use of MTRH or from visiting any location shown on it. Our total
          liability for any claim relating to MTRH is limited to the greater of US$50 or the total amount you donated to MTRH in the
          12 months before the claim.
        </p>
        <p>Some places do not allow these limits, so they may not all apply to you.</p>
      </Section>

      <Section id="indemnity" title="12. Indemnity">
        <p>
          You agree to defend and compensate North Beast LLC for claims, losses and costs (including reasonable legal fees) that
          result from your content, your breach of these terms, or your violation of anyone else's rights.
        </p>
      </Section>

      <Section id="law" title="13. Governing law">
        <p>
          These terms are governed by the laws of the State of Idaho, United States, without regard to conflict-of-law rules. Any
          dispute relating to MTRH will be handled by the state or federal courts located in Idaho, and you agree to their
          jurisdiction. If you live in a country whose consumer laws give you the right to bring claims in your home courts or under
          your local law, these terms do not take that right away.
        </p>
      </Section>

      <Section id="changes" title="14. Changes and termination">
        <p>
          We may update these terms. When we do, we will change the date at the top, and continuing to use MTRH means you accept the
          new terms. We may change, suspend or stop any part of the site, and may block access for anyone who breaks these terms.
          If any part of these terms is found unenforceable, the rest still applies.
        </p>
      </Section>

      <Section id="contact" title="15. Contact us">
        <p>North Beast LLC, operator of Mapping the Rabbit Hole<br />Email: <Email /></p>
      </Section>
    </>
  );
}

// Type scale matches the site's intro overlay: Space Mono throughout, 28px title, 12px body,
// 11px secondary text, 10px labels (one step smaller below 1024px, the site's mobile breakpoint).
// The site loads Space Mono from Google Fonts inside Lightbox.tsx, which these pages don't render.
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap');
  html, body { background: #000; }
  /* index.css locks the document on mobile for the map; these pages need to scroll. */
  html, body, #root { position: static !important; overflow: visible !important; height: auto !important; }
  .legal-root { min-height: 100vh; background: #000; color: #e6e6e6; font-family: "Space Mono", monospace; font-size: 12px; line-height: 20px; }
  .legal-root * { font-family: "Space Mono", monospace; }
  .legal-root a { color: #ffffff; text-decoration: underline; text-underline-offset: 2px; }
  .legal-root a:hover { color: #cfcfcf; }
  .legal-root a:focus-visible { outline: 2px solid #ffffff; outline-offset: 3px; border-radius: 2px; }
  .legal-skip { position: absolute; left: -9999px; top: 8px; background: #fff; color: #000 !important; padding: 8px 12px; z-index: 10; font-size: 11px; }
  .legal-skip:focus { left: 8px; }
  .legal-header { border-bottom: 1px solid #333; }
  .legal-header-inner { max-width: 680px; margin: 0 auto; padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
  .legal-header img { height: 42px; width: auto; display: block; }
  .legal-nav { display: flex; gap: 20px; font-size: 11px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; }
  .legal-nav a { text-decoration: none; padding: 4px 0; border-bottom: 2px solid transparent; }
  .legal-nav a[aria-current="page"] { border-bottom-color: #fff; }
  .legal-main { max-width: 680px; margin: 0 auto; padding: 32px 20px 64px; }
  .legal-main h1 { font-size: 28px; font-weight: normal; line-height: 1.2; color: #fff; margin: 0 0 8px; }
  .legal-main h2 { font-size: 14px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; line-height: 20px; color: #fff; margin: 36px 0 12px; padding-top: 16px; border-top: 1px solid #262626; scroll-margin-top: 16px; }
  .legal-main h3 { font-size: 12px; font-weight: bold; color: #fff; margin: 20px 0 6px; }
  .legal-main p, .legal-main li { color: #e6e6e6; }
  .legal-main ul, .legal-main ol { padding-left: 20px; margin: 6px 0 14px; }
  .legal-main ul { list-style: disc; }
  .legal-main ol { list-style: decimal; }
  .legal-main p { margin: 0 0 12px; }
  .legal-main li { margin-bottom: 4px; }
  .legal-updated { color: #b3b3b3 !important; font-size: 11px; line-height: 18px; margin: 0 0 24px; }
  .legal-summary { border: 1px solid #3a3a3a; border-radius: 8px; padding: 4px 16px; margin: 24px 0; background: #0d0d0d; }
  .legal-contents { margin: 24px 0 8px; }
  .legal-contents-label { font-size: 10px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; color: #b3b3b3 !important; margin-bottom: 8px; }
  .legal-contents ol { columns: 2; column-gap: 32px; margin: 0; }
  .legal-contents li { break-inside: avoid; font-size: 11px; line-height: 18px; }
  .legal-table-wrap { overflow-x: auto; margin: 14px 0; }
  .legal-main table { border-collapse: collapse; width: 100%; font-size: 11px; line-height: 18px; }
  .legal-main th, .legal-main td { border: 1px solid #333; padding: 6px 8px; text-align: left; vertical-align: top; }
  .legal-main th { color: #fff; background: #111; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; }
  .legal-main code { font-size: 11px; color: #fff; word-break: break-word; }
  .legal-footer { border-top: 1px solid #333; color: #b3b3b3; font-size: 10px; }
  .legal-footer-inner { max-width: 680px; margin: 0 auto; padding: 20px; display: flex; gap: 16px; flex-wrap: wrap; justify-content: space-between; }
  @media (max-width: 1023px) {
    .legal-root { font-size: 11px; line-height: 18px; }
    .legal-main h1 { font-size: 20px; }
    .legal-main h2 { font-size: 12px; line-height: 18px; }
    .legal-main h3 { font-size: 11px; }
    .legal-updated, .legal-contents li, .legal-main table, .legal-main code { font-size: 10px; line-height: 16px; }
  }
  @media (max-width: 560px) {
    .legal-contents ol { columns: 1; }
    .legal-main table, .legal-main tbody, .legal-main tr, .legal-main td { display: block; width: 100%; }
    .legal-main thead { display: none; }
    .legal-main tr { border: 1px solid #333; border-radius: 6px; margin-bottom: 12px; padding: 6px 0; }
    .legal-main td { border: none; padding: 3px 12px; }
    .legal-main td::before { content: attr(data-label); display: block; font-size: 10px; font-weight: bold; color: #b3b3b3; text-transform: uppercase; letter-spacing: 1px; }
  }
`;

export default function LegalPage({ page }: { page: LegalPageKind }) {
  useEffect(() => {
    const meta = PAGE_META[page];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [page]);

  return (
    <div className="legal-root">
      <style>{STYLES}</style>
      <a className="legal-skip" href="#legal-main">Skip to content</a>
      <header className="legal-header">
        <div className="legal-header-inner">
          <a href="/" aria-label="Mapping the Rabbit Hole: back to the map">
            <img src="/MTRH-logo-horiz-nowords-white.svg" alt="MTRH: Mapping the Rabbit Hole" />
          </a>
          <nav className="legal-nav" aria-label="Legal">
            <a href="/privacy" aria-current={page === 'privacy' ? 'page' : undefined}>Privacy</a>
            <a href="/terms" aria-current={page === 'terms' ? 'page' : undefined}>Terms</a>
            <a href="/">Map</a>
          </nav>
        </div>
      </header>
      <main id="legal-main" className="legal-main">
        {page === 'privacy' ? <PrivacyPolicy /> : <TermsOfUse />}
      </main>
      <footer className="legal-footer">
        <div className="legal-footer-inner">
          <span>© 2026 North Beast LLC</span>
          <span>Questions? <Email /></span>
        </div>
      </footer>
    </div>
  );
}
