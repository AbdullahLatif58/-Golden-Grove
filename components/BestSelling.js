'use client';
import Image from "next/image";
import { MoveUpRight } from "lucide-react";
import Link from "next/link";

export default function BestSellings() {
  return (
    <section className="w-full font-primary bg-white py-16 flex justify-center">
      <div className="rounded-3xl w-[90vw] sm:w-[75vw] flex flex-col sm:flex-row items-center relative overflow-hidden">

      
        <div
          className="
            relative
            bg-white
            rounded-3xl
            z-20
            text-center sm:text-left
            w-full sm:w-[46%]
            px-6 py-10
            sm:px-14 sm:py-14
            sm:absolute sm:left-0 sm:top-1/2 sm:-translate-y-1/2
            border border-gray-300
            shadow-sm
          "
        >
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-green-700 leading-snug">
            Ready to upgrade
            <br className="hidden sm:block" /> your cooking style?
          </h1>

          <Link
            href="/olive-oil-bottle"
            className="
              mt-6 sm:mt-8
              inline-flex
              items-center
              gap-2
              bg-transparent
              border-2
              border-green-500
              text-green-500
              px-6
              lg:px-20
              py-3
              text-sm sm:text-base
              rounded-full
              
              transition-all
              mx-auto sm:mx-0
              w-auto
            "
          >
            BUY NOW 
          </Link>
        </div>

      
        <div className="relative h-[400px] sm:h-[550px] w-full sm:w-[80%] ml-auto rounded-3xl overflow-hidden">
          <Image
            src="/bestselling.webp"
            alt="Background Image"
            fill
            className="object-cover rounded-3xl"
            priority={false}
          />

        
          <div className="absolute  right-[-80px] bottom-6 sm:bottom-10 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px]">
            <Image
              src="/logos.webp"
              alt="Zaitoon Bottle"
              fill
              className="object-contain"
              priority={false}
            />
          </div>
        </div>

      </div>
    </section>
  );
}