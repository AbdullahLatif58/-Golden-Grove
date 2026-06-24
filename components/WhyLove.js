"use client";

import { useState } from "react";
import {
  HeartPulse,
  Brain,
  Leaf,
  HeartCrack,
  BicepsFlexed,
  Package,
} from "lucide-react";

export default function FeatureGrid() {
  const [selected, setSelected] = useState(null);

  const features = [
    {
      id: 1,
      icon: <HeartCrack strokeWidth={1.5} size={36} />,
      title: "Heart Health",
      subtitle:
        "Rich in monounsaturated fats that support cardiovascular wellness.",
    },
    {
      id: 2,
      icon: <Brain strokeWidth={1.5} size={36} />,
      title: "Brain Support",
      subtitle: "Antioxidants that protect memory and focus.",
    },
    {
      id: 3,
      icon: <Leaf strokeWidth={1.5} size={36} />,
      title: "100% Organic",
      subtitle: "Cold-pressed, chemical-free, and lab tested.",
    },
    {
      id: 4,
      icon: <BicepsFlexed strokeWidth={1.5} size={36} />,
      title: "Stronger Immunity",
      subtitle: "Natural defense-boosting nutrients.",
    },
    {
      id: 5,
      icon: <Package strokeWidth={1.5} size={36} />,
      title: "Eco-friendly Packaging",
      subtitle: "Sustainably packed using biodegradable materials.",
    },
  ];

  return (
    <section className="py-[100px] sm:py-[140px] px-4 md:px-4 bg-white">
      <div className="text-center mb-16 sm:mb-20">
        <h3 className="text-green-600 text-4xl sm:text-6xl mb-4">
          Why You’ll Love Zaitoon
        </h3>
        <p className="text-gray-600 text-base sm:text-lg">
          Pure, natural, and crafted for your health — discover why Zaitoon stands apart.
        </p>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
       
        <div className="grid grid-cols-1 md:h-[333px] sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.slice(0, 3).map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-gray-50 cursor-pointer transition-all duration-300 w-full ${
                selected === item.id
                  ? "border-4 border-green-500"
                  : "border border-gray-200 hover:border-green-300"
              }`}
            >
              <div className="text-green-600 mb-4">{item.icon}</div>
              <h3 className="text-xl sm:text-2xl mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm sm:text-base max-w-[250px]">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>

       
        <div className="grid grid-cols-1  sm:grid-cols-2 gap-8">
          {features.slice(3, 5).map((item) => (
            <div
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-gray-50 cursor-pointer transition-all duration-300 w-full ${
                selected === item.id
                  ? "border-4 border-green-500"
                  : "border border-gray-200 hover:border-green-300"
              }`}
            >
              <div className="text-green-600 mb-4">{item.icon}</div>
              <h3 className="text-xl sm:text-2xl mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm sm:text-base max-w-[250px]">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}