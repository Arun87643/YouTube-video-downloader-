
import React from 'react';

const Disclaimer: React.FC = () => {
  return (
    <div className="py-24 px-4">
      <div className="max-w-3xl mx-auto prose dark:prose-invert">
        <h1 className="text-4xl font-black mb-8 dark:text-white">Disclaimer & Terms</h1>
        
        <div className="space-y-8 text-zinc-600 dark:text-zinc-400 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold dark:text-white mb-4">1. Personal Use Only</h2>
            <p>
              SnapTube is intended for personal use only. Users are solely responsible for ensuring they have the rights to the content they are downloading. We do not encourage or condone the unauthorized downloading of copyrighted material.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold dark:text-white mb-4">2. Intellectual Property</h2>
            <p>
              All trademarks, service marks, and logos used on this site are the property of their respective owners. SnapTube is not affiliated with YouTube, Google, or any of its subsidiaries.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold dark:text-white mb-4">3. Limitation of Liability</h2>
            <p>
              The service is provided "as is" without any warranties. SnapTube will not be liable for any damages arising from the use or inability to use the service. We do not host any copyrighted content on our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold dark:text-white mb-4">4. Privacy Policy</h2>
            <p>
              We do not require user accounts or store personal information. Our service uses minimal logging only for the purpose of maintaining server stability and preventing abuse.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
