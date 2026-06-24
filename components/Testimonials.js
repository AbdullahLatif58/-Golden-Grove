"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function Testimonial() {
  const testimonials = [
    {
      src: "/customer1.webp",
      review:
        "Pure quality you can taste and feel. My family loves the authentic Mediterranean flavor.",
      name: "- Maria Rowland",
      rating: 5,
    },
    {
      src: "/customer2.webp",
      review:
        "Absolutely love Zaitoon! The smooth texture and freshness are unmatched.",
      name: "- Ahmed Khan",
      rating: 4,
    },
    {
      src: "/customer3.webp",
      review:
        "The richness of flavor reminds me of traditional olive oil from my hometown.",
      name: "- Layla Hussein",
      rating: 5,
    },
    {
      src: "/customer3webp",
      review:
        "It’s become a staple in our kitchen — healthy, authentic, and beautifully packaged.",
      name: "- Sarah Johnson",
      rating: 5,
    },
  ];

  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize(); 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-[100px]">
      <div className="flex flex-col px-[200px] sm:flex-row justify-between items-center mb-10">
        <div className="text-center sm:text-left mb-6 sm:mb-0">
          <h5 className="text-4xl sm:text-5xl font-semibold mb-2 text-[#2e462c]">
            What our Customers say...
          </h5>
          <p className="text-gray-600">
            Trusted by thousands of families worldwide
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handlePrev}
            className="p-2 0 hover:rounded-full hover:bg-gray-100 transition"
          >
            <ChevronLeft strokeWidth={1.5} />
          </button>
          <button
            onClick={handleNext}
            className="p-2  hover:rounded-full hover:bg-gray-100 transition"
          >
            <ChevronRight strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden  md:pl-[188px] w-full">
        <div
          className="flex transition-transform duration-700 ease-in-out lg:justify-start"
          style={{
            transform: `translateX(-${current * (isMobile ? 100 : 33.33)}%)`,
          }}
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              className={`flex-shrink-0 px-4 w-full sm:w-1/2 lg:w-[30%]`}
            >
              <div className="bg-white md:[350px] lg:w-[390px] bg-gray-100 h-[400px] rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-8 flex flex-col items-start text-left border border-gray-100">
                <div className="w-16 h-16 mb-4 mt-10 relative">
                  <Image
                    src={item.src}
                    alt={item.name}
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
                <p className="text-gray-700 mb-20 italic  leading-relaxed text-[17px]">
                  “{item.review}”
                </p>
                <div className="flex mb-3">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill="#6DA428"
                      stroke="#6DA428"
                      className="mr-1"
                    />
                  ))}
                </div>
                <h4 className="text-[#2e462c] font-medium text-lg">
                  {item.name}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}