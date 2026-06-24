'use client';
import { XLogo, FacebookLogo, InstagramLogo } from "@phosphor-icons/react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-[#f5f5f5] py-10 px-6 md:px-20">
      <div className="flex flex-col lg:flex-row lg:mb-10 justify-between items-center gap-10">
      
      <div className="max-w-2xl text-center lg:text-left">
        <p className="text-lg text-gray-700 leading-relaxed">
          Zaitoon is a family-owned brand rooted in tradition and health. We
          deliver the purest olive oil from carefully selected groves — crafted
          with care to nourish every home with nature&apos;s best.
        </p>
      </div>

     
      <div className=" p-8  w-full max-w-md flex flex-col">
        <p className="text-gray-400  mb-4 ">
          STAY IN TOUCH WITH OUR DEVELOPMENTS
        </p>
       
     <div className="relative w-full">
    <input
     type="email"
     placeholder="SUBSCRIBE"
     className="w-full bg-gray-200 rounded-md text-gray-700 px-5 py-3  focus:outline-none text-sm pr-10"
    />
   <ChevronRight
   strokeWidth={1}
   className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-green-600 transition"
  />
</div>
      </div>
    </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        
       
        <div className="text-center md:text-left text-gray-600 text-sm">
          <p>Terms & Conditions · Privacy Policy · © 2025 Zaitoon</p>
        </div>

        
        <div className="flex items-center gap-6">
          
          <div className="flex gap-4">
            <a href="#" aria-label="Twitter" className="hover:text-green-600 transition">
              <XLogo size={24} />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-green-600 transition">
              <InstagramLogo size={24}  />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-green-600 transition">
              <FacebookLogo size={24}  />
            </a>
           
          </div>

       
        
        </div>
      </div>
      <div className="relative w-full h-[100px] md:h-[200px] lg:h-[300px] mt-10">
            <Image
              src="/FLOGO.webp"
              alt="Zaitoon Logo"
              fill
              className="object-contain"
            />
          </div>
    </footer>
  );
}