
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Legal Notice - StaxMap',
  description: 'Legal notice and publisher information for StaxMap.',
};

export default function ImpressumPage() {
  return (
    <>
        <h1>Legal Notice (Impressum)</h1>
        
        <p>Information according to § 5 DDG (German Digital Services Act).</p>

        <h2>Contact Information</h2>
        <p>
            LST Amod Mulay
            <br />
            Pippinger Str. 105
            <br />
            81247 München
            <br />
            Germany
        </p>

        <h2>Represented By</h2>
        <p>LST Amod Mulay</p>

        <h2>Contact</h2>
        <p>
            <strong>Email:</strong> <a href="mailto:admin@amodmulay.com">admin@amodmulay.com</a>
        </p>

        <h2>Register Entry</h2>
        <p>Private Website - Does not apply</p>
        
        <h2>VAT ID</h2>
        <p>Private Website - Does not apply</p>

        <h2>Dispute Resolution</h2>
        <p>
            We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.
        </p>
        
        <h2>Disclaimer - Liability for Content</h2>
        <p>
          As a service provider, we are responsible for our own content on these pages in accordance with general laws. According to Articles 4 to 8 of the EU Digital Services Act, however, we as a service provider are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.
        </p>

        <h2>Liability for Links</h2>
        <p>
          Our offer contains links to external websites of third parties, on whose contents we have no influence. Therefore, we cannot assume any liability for these external contents. The respective provider or operator of the pages is always responsible for the content of the linked pages.
        </p>
        
        <h2>Copyright</h2>
        <p>
          The content and works created by the site operators on these pages are subject to German copyright law. The reproduction, processing, distribution, and any kind of exploitation outside the limits of copyright require the written consent of the respective author or creator.
        </p>
    </>
  );
}
