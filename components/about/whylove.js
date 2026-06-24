'use client'
import { HeartCrack, Brain, Leaf, BicepsFlexed, Package } from "lucide-react";

export default function WhyLove() {
  const features = [
    {
      id: 1,
      icon: <HeartCrack strokeWidth={1.5} size={75}  />,
      title: "Heart Health",
      subtitle:
        "Rich in monounsaturated fats that support cardiovascular wellness.",
    },
    {
      id: 2,
      icon: <Brain strokeWidth={1.5} size={75} />,
      title: "Brain Support",
      subtitle: "Antioxidants that protect memory and focus.",
    },
    {
      id: 3,
      icon: <Leaf strokeWidth={1.5} size={75}  />,
      title: "100% Organic",
      subtitle: "Cold-pressed, chemical-free, and lab tested.",
    },
    {
      id: 4,
      icon: <BicepsFlexed strokeWidth={1.5} size={75}  />,
      title: "Stronger Immunity",
      subtitle: "Natural defense-boosting nutrients.",
    },
    {
      id: 5,
      icon: <Package strokeWidth={1.5} size={75}  />,
      title: "Eco-friendly Packaging",
      subtitle: "Sustainably packed using biodegradable materials.",
    },
  ];

  return (
    <section className="py-20 bg-[#fafafa] overflow-hidden">
      
      <div className="text-center mb-14">
        <h6 className="text-4xl text-green-700 font-semibold mb-4">
          Why You’ll Love Zaitoon
        </h6>
        <p className="text-gray-800 max-w-lg mx-auto">
          Pure, natural, and crafted for your health — discover why Zaitoon
          stands apart.
        </p>
      </div>

      
      <div className="relative w-full pl-4 md:pl-10 lg:pl-20  overflow-x-auto scroll-smooth scrollbar-hide">
        <div className="flex space-x-8 justify-start">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0  w-[350px] px-4 h-[341px] bg-white border border-gray-200 rounded-[16px] flex flex-col justify-center items-center text-center shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="text-green-700  mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-[250px]">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

     
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}