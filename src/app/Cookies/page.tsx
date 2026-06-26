// src/app/cookies/page.tsx

import LegalPage from "@/components/Legal/LegalPage";

export default function CookiePolicyPage() {
  return (
    <LegalPage title="Cookie Policy" lastUpdated="June 2026">
      <p>
        This Cookie Policy explains how Intellium uses cookies and similar
        technologies on our website. This is placeholder content and will be
        replaced with our finalized policy.
      </p>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          What Are Cookies
        </h2>
        <p>
          A brief explanation of cookies and similar tracking technologies
          will be included here.
        </p>
      </div>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          How We Use Cookies
        </h2>
        <p>
          This section will describe the categories of cookies used,
          including essential, analytics, and preference cookies.
        </p>
      </div>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          Managing Cookies
        </h2>
        <p>
          Instructions for managing or disabling cookies through browser
          settings will be provided here.
        </p>
      </div>
    </LegalPage>
  );
}