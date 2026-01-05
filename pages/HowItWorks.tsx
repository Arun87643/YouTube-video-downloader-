
import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Copy the Link",
      desc: "Go to YouTube and copy the URL of the video or Short you want to download from the address bar or the 'Share' button."
    },
    {
      num: "02",
      title: "Paste & Analyze",
      desc: "Come back to SnapTube and paste the link into the input box. Click the 'Download' button to let our system analyze the content."
    },
    {
      num: "03",
      title: "Choose Format",
      desc: "Select your preferred resolution (up to 1080p) or choose 'Audio Only' if you just want the MP3 file."
    },
    {
      num: "04",
      title: "Ready to Save",
      desc: "Once the processing is complete, hit 'Save File' and the download will begin immediately to your device."
    }
  ];

  return (
    <div className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black mb-12 dark:text-white text-center">How It Works</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-6">
              <span className="text-5xl font-black text-primary-600/20 dark:text-primary-600/10 italic leading-none">{step.num}</span>
              <div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">{step.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
