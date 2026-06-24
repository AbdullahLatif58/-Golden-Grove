"use client";

import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react"
export default function Hero() {
  return (
    <section className="relative w-full h-[500px]  md:h-[700px] lg:h-[800px]  ">
      
      <div className="absolute inset-0">
        <Image
          src="/Hero.webp" 
          alt="Zaitoon Olive Oil"
          fill
          className="object-cover"
          priority
          
        />
        
        <div className="absolute  inset-0 "></div>
      </div>

    
      <div className="relative z-10  leading-loose flex flex-col items-center justify-center text-center h-full px-4">
        <h1 className="text-white text-4xl  max-w-lg md:text-6xl font-bold mb-4 animate-fadeIn">
          More Healthy, <span className="mt-4 text-[linear-gradient(90deg,#76B22B_0%,#FEFF05_120.3%)]">More Everyday</span> 
        </h1>
        <p className="text-white mt-6 leading-3rem text-lg md:text-2xl max-w-[620px] mb-8 animate-fadeIn">
          Discover Zaitoon — premium cold-pressed olive oil, crafted to bring purity, flavor, and tradition to your table.
        </p>
        <Link
          href="/shop"
          className="bg-white flex gap-2 hover:bg-green-dark text-lime-600 font-semibold px-20 py-3 rounded-full transition-all duration-300 animate-zoomIn"
        > 
          SHOP NOW <ArrowUpRight strokeWidth={1} />
        </Link>
      </div>
    </section>
  );
}