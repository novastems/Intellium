// src/app/terms/page.tsx

import LegalPage from "@/components/Legal/LegalPage";

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="June 2026">
      <p>
        These Terms of Service govern your use of Intellium&apos;s website
        and products. This is placeholder content and will be replaced with
        our finalized terms.
      </p>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          Use of Our Services
        </h2>
        <p>
          This section will describe the conditions under which you may
          access and use Intellium products, including LENS, NOVA, ATLAS,
          and AURORA.
        </p>
      </div>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          Account Responsibilities
        </h2>
        <p>
          Details about account creation, security obligations, and
          acceptable use will be outlined here.
        </p>
      </div>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          Limitation of Liability
        </h2>
        <p>
          Standard limitation of liability language will be included in the
          finalized version of these terms.
        </p>
      </div>
    </LegalPage>
  );
}