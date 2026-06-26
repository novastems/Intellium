// src/app/privacy/page.tsx

import LegalPage from "@/components/Legal/LegalPage";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="June 2026">
      <p>
        This Privacy Policy describes how Intellium collects, uses, and
        protects information when you use our website and products. This is
        placeholder content and will be replaced with our finalized policy.
      </p>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          Information We Collect
        </h2>
        <p>
          Details about the categories of information collected, including
          account data, usage data, and technical information, will be
          outlined here.
        </p>
      </div>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          How We Use Your Information
        </h2>
        <p>
          This section will describe how collected data is used to operate,
          improve, and secure our products and services.
        </p>
      </div>
      <div>
        <h2 className="text-white text-base font-medium mb-2">
          Contact Us
        </h2>
        <p>
          Questions about this policy can be directed to our team once
          official contact channels are published.
        </p>
      </div>
    </LegalPage>
  );
}