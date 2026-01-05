
import React from 'react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "Is it free to use?",
      a: "Yes, SnapTube is 100% free to use. We don't charge any fees for downloading videos or converting them to MP3."
    },
    {
      q: "Can I download YouTube Shorts?",
      a: "Absolutely! Our system automatically detects if the URL is a standard video or a YouTube Short and provides the best download options."
    },
    {
      q: "What resolutions are supported?",
      a: "We support resolutions from 144p all the way up to 1080p Full HD, depending on the original source quality."
    },
    {
      q: "Does it work on iPhone?",
      a: "Yes, our web app is fully responsive and works on iOS Safari, Android Chrome, and all desktop browsers."
    },
    {
      q: "Is there a limit to how many videos I can download?",
      a: "No, there are currently no daily limits on how many videos you can process."
    }
  ];

  return (
    <div className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-black mb-12 dark:text-white text-center">Frequently Asked Questions</h1>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="text-lg font-bold mb-3 dark:text-white">{faq.q}</h3>
              <p className="text-zinc-500 dark:text-zinc-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
