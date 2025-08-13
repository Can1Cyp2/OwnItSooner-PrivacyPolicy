
import './App.css';

function App() {
  return (
    <div className="privacy-policy-container">
      <header className="privacy-header">
        <img src="/logo.png" alt="OwnItSooner Logo" style={{ maxWidth: 120, marginBottom: 16 }} />
        <h1>Privacy Policy for OwnItSooner</h1>
        <p>Effective Date: July 1st, 2025<br />Last Updated: August 13, 2025</p>
      </header>
      <main className="privacy-content">
        <section>
          <h2>1. Introduction</h2>
          <p>
            This Privacy Policy describes how OwnItSooner ("we," "our," or "us") collects, uses, and protects your information when you use our mobile application (the "App"). We are committed to protecting your privacy and being transparent about our data practices.
          </p>
        </section>
        <section>
          <h2>2. Information We Collect</h2>
          <h3>Information You Provide:</h3>
          <ul>
            <li>Mortgage calculation inputs (loan amounts, interest rates, loan terms, extra payment amounts)</li>
            <li>App preferences and settings</li>
          </ul>
          <h3>Information We Do <u>NOT</u> Collect:</h3>
          <ul>
            <li>We do not collect personal information such as your name, email address, phone number, or contact details</li>
            <li>We do not collect financial account information, Social Security numbers, or other sensitive personal data</li>
            <li>We do not access your device's contacts, photos, location, or other personal files</li>
            <li>We do not track your browsing history or activity outside our app</li>
          </ul>
        </section>
        <section>
          <h2>3. How We Use Your Information</h2>
          <ul>
            <li>Perform mortgage calculations and display results within the app</li>
            <li>Save your calculation preferences for your convenience</li>
            <li>Improve app functionality and user experience</li>
          </ul>
          <p className="privacy-important">
            <strong>Important:</strong> All mortgage calculations are performed locally on your device. Your financial data is not transmitted to our servers or any third parties.
          </p>
        </section>
        <section>
          <h2>4. Data Storage and Security</h2>
          <ul>
            <li>All calculation data is stored locally on your device only</li>
            <li>We do not maintain servers that store your personal or financial information</li>
            <li>Data may be temporarily cached on your device for app performance</li>
            <li>You can clear all data by uninstalling the app</li>
          </ul>
        </section>
        <section>
          <h2>5. Information Sharing</h2>
          <p>
            We do not sell, trade, rent, or share your information with third parties. Since we don't collect personal information and all calculations are performed locally, there is no user data to share.
          </p>
        </section>
        <section>
          <h2>6. Advertisements</h2>
          <p>
            Our app does not contain advertisements or integrate with advertising networks.
          </p>
        </section>
        <section>
          <h2>7. Third-Party Services</h2>
          <p>
            Our app may use third-party services for:
          </p>
          <ul>
            <li>App performance monitoring and crash reporting (anonymized data only)</li>
            <li>App store distribution (Google Play Store, Apple App Store)</li>
          </ul>
          <p>
            These services do not have access to your mortgage calculation data.
          </p>
        </section>
        <section>
          <h2>8. Children's Privacy</h2>
          <p>
            Our app is not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
          </p>
        </section>
        <section>
          <h2>9. International Users</h2>
          <p>
            Our app is available globally. All data processing occurs locally on your device, regardless of your location.
          </p>
        </section>
        <section>
          <h2>10. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify users of material changes through:
          </p>
          <ul>
            <li>App update notifications</li>
            <li>In-app notices</li>
            <li>Updated privacy policy posted at [insert URL where policy will be hosted]</li>
          </ul>
        </section>
        <section>
          <h2>11. Your Rights</h2>
          <p>
            Since we don't collect or store personal data on our servers, traditional data rights (access, deletion, portability) don't apply. However, you can:
          </p>
          <ul>
            <li>Clear all app data by uninstalling and reinstalling the app</li>
            <li>Contact us with privacy questions or concerns</li>
          </ul>
        </section>
        <section>
          <h2>12. Data Retention</h2>
          <ul>
            <li>Calculation data is only stored locally on your device</li>
            <li>Data is retained until you clear the app data or uninstall the app</li>
            <li>We do not retain any user data on our servers</li>
          </ul>
        </section>
        <section>
          <h2>13. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or our privacy practices, please contact us at:
          </p>
          <ul>
            <li>Email: can1cyp2apps@gmail.com</li>
            <li>Developer: Can1Cyp2Apps</li>
          </ul>
        </section>
        <section>
          <h2>14. Compliance</h2>
          <p>
            This privacy policy complies with:
          </p>
          <ul>
            <li>Google Play Developer Program Policies</li>
            <li>Apple App Store Review Guidelines</li>
            <li>General Data Protection Regulation (GDPR) where applicable</li>
            <li>California Consumer Privacy Act (CCPA) where applicable</li>
          </ul>
        </section>
      </main>
      <footer className="privacy-footer">
        <p>&copy; {new Date().getFullYear()} OwnItSooner App. Can1Cyp2Apps. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
