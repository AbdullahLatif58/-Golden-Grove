'use client';
import Image from "next/image";

export default function ZaitoonServices() {
  const features = [
    {
      id: 1,
      text: "Grown in sustainable groves without synthetic pesticides or chemicals — certified organic to protect your health and the environment.",
      icon: "/serv4.webp",
    },
    {
      id: 2,
      text: "Our highest-quality olive oil, sourced from the first press of carefully selected olives, ensuring purity, richness, and authentic taste.",
      icon: "/serv2.webp",
    },
    {
      id: 3,
      text: "Extracted using a traditional cold-press method that preserves natural flavor, aroma, and essential nutrients — no heat, no compromise.",
      icon: "/serv3.webp",
    },
    {
      id: 4,
      text: "Pure, natural olive oil with no additives, fillers, or artificial preservatives — just nature in its cleanest form.",
      icon: "/serv5.webp",
    },
    {
      id: 5,
      text: "Independently tested for safety and quality to guarantee freshness, authenticity, and unmatched premium standards.",
      icon: "/serv1.webp",
    },
  ];

  return (
    <section className="py-24 bg-[#fafafa] flex flex-col items-center justify-center overflow-hidden">
      <div className="relative flex flex-col lg:flex-row items-center justify-center lg:gap-32 w-full px-4 md:px-12 lg:px-20">

        
        <div className="flex flex-col gap-40 lg:w-1/5 w-full">
          {features.slice(0, 2).map((feature) => (
            <div
              key={feature.id}
              className="bg-white border border-gray-200 bg-gray-300 rounded-2xl shadow-sm hover:shadow-lg transition p-6 flex items-start gap-4 relative w-full min-h-[200px]"
            >
              
              <div className="absolute -top-8    w-16 h-16">
                <Image
                  src={feature.icon}
                  alt="Feature Icon"
                  width={96}
                  height={96}
                  className="object-contain"
                />
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mt-6">
                {feature.text}
              </p>
            </div>
          ))}
        </div>

       
        <div className="flex justify-center items-center my-12 lg:my-0">
          <Image
            src="/bottle.webp"
            alt="Olive Oil Bottle"
            width={284}
            height={1215}
            className="object-contain"
            priority
          />
        </div>

       
        <div className="flex flex-col gap-40 lg:w-1/5 w-full">
          {features.slice(2, 4).map((feature) => (
            <div
              key={feature.id}
              className="bg-white border border-gray-200 bg-gray-300 rounded-2xl shadow-sm hover:shadow-lg transition p-6 flex items-start gap-4 relative w-full min-h-[200px]"
            >
              <div className="absolute -top-8    w-16 h-16">
                <Image
                  src={feature.icon}
                  alt="Feature Icon"
                  width={96}
                  height={96}
                  className="object-contain"
                />
              </div>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mt-6">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>

     
      <div className="mt-[-200px] w-1/5 flex justify-center px-4">
        <div className="bg-white border border-gray-200 bg-gray-300 rounded-2xl shadow-sm hover:shadow-lg transition p-6 flex items-start gap-4 max-w-[700px] relative w-full min-h-[200px]">
          <div className="absolute -top-10 left-0 w-16 h-16">
            <Image
              src={features[4].icon}
              alt="Feature Icon"
              width={96}
              height={96}
              className="object-contain"
            />
          </div>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed mt-6">
            {features[4].text}
          </p>
        </div>
      </div>
    </section>
  );
}