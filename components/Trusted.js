"use client";

import Image from "next/image";

export default function TrustedLogos() {
  return (
    <section className="py-6 bg-white">
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-4">
      
        <h2 className="text-lg md:text-2xl  text-gray-800 whitespace-nowrap">
          Trusted by:
        </h2>

      
        <div className="flex items-center gap-6 md:gap-4">
          <Image
            src="/Trusted.webp"
            alt="Partner logo 1"
            width={140}
            height={126}
            className="object-contain opacity-90 hover:opacity-100 transition-all duration-300"
          />
          <Image
            src="/Trusted.webp"
            alt="Partner logo 2"
            width={140}
            height={126}
            className="object-contain opacity-90 hover:opacity-100 transition-all duration-300"
          />
         
        </div>
      </div>
    </section>
  );
}