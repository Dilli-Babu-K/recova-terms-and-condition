
import React from 'react';

export interface SectionContent {
  id: string;
  title: string;
  content: React.ReactNode;
  important?: boolean;
}

export const TERMS_DATA: SectionContent[] = [
  {
    id: "purpose",
    title: "1. Purpose of the App",
    content: (
      <p>
        Recova provides recovery and readiness insights based on user-entered information. 
        Recova is <strong>NOT</strong> a medical application.
      </p>
    )
  },
  {
    id: "health-disclaimer",
    title: "2. Health Disclaimer",
    important: true,
    content: (
      <div className="space-y-4">
        <p className="font-semibold text-red-900">RECOVA:</p>
        <ul className="list-disc pl-5 space-y-2 text-red-800">
          <li>Does not diagnose medical conditions</li>
          <li>Does not provide medical advice</li>
          <li>Does not replace professional healthcare services</li>
        </ul>
        <p className="italic text-red-700 mt-4">
          All insights are informational only. Always consult a qualified healthcare professional before making health decisions.
        </p>
      </div>
    )
  },
  {
    id: "responsibilities",
    title: "3. User Responsibilities",
    content: (
      <div className="space-y-2">
        <p>You agree to:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Provide accurate information</li>
          <li>Use the app for personal use only</li>
          <li>Not misuse, modify, reverse engineer, or exploit the app</li>
        </ul>
      </div>
    )
  },
  {
    id: "accounts",
    title: "4. Accounts",
    content: (
      <div className="space-y-2">
        <p>You may use Recova:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>With Google Sign-In</li>
          <li>As a Guest user</li>
        </ul>
        <p className="mt-4">You are responsible for maintaining access to your account.</p>
      </div>
    )
  },
  {
    id: "privacy",
    title: "5. Data & Privacy",
    content: (
      <p>
        Your data is handled according to our Privacy Policy. 
        By using Recova, you consent to data processing as described there.
      </p>
    )
  },
  {
    id: "availability",
    title: "6. Availability",
    content: (
      <div className="space-y-2">
        <p>We strive to keep Recova available, but:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Service interruptions may occur</li>
          <li>Features may change or be discontinued</li>
        </ul>
        <p className="mt-4">We are not responsible for interruptions beyond reasonable control.</p>
      </div>
    )
  },
  {
    id: "liability",
    title: "7. Limitation of Liability",
    content: (
      <div className="space-y-2">
        <p>To the maximum extent permitted by law:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Recova is provided “as is”</li>
          <li>We are not liable for indirect or consequential damages</li>
        </ul>
        <p className="mt-4">Use of the app is at your own risk.</p>
      </div>
    )
  },
  {
    id: "termination",
    title: "8. Termination",
    content: (
      <div className="space-y-2">
        <p>We may suspend or terminate access if:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>These terms are violated</li>
          <li>The app is misused</li>
        </ul>
        <p className="mt-4">You may stop using the app at any time.</p>
      </div>
    )
  },
  {
    id: "changes",
    title: "9. Changes to Terms",
    content: (
      <p>
        We may update these Terms & Conditions. Continued use of Recova means acceptance of updated terms.
      </p>
    )
  },
  {
    id: "law",
    title: "10. Governing Law",
    content: (
      <p>
        These Terms are governed by the laws of India.
      </p>
    )
  },
  {
    id: "contact",
    title: "11. Contact",
    content: (
      <p>
        For questions regarding these Terms & Conditions, please reach out via email.
      </p>
    )
  }
];
