
import Link from "next/link"
import Image from "next/image"
export default function CraftedCare(){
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
            px-4 py-10
            sm:px-6 sm:py-8
            sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2
            border border-gray-300
            shadow-sm
          "
        >
          <h1 className="text-2xl mb-8 text-start sm:text-4xl md:text-5xl font-bold text-green-900 leading-snug">
          Crafted with Care, 
            <br className="hidden sm:block" /> Rooted in Tradition
          </h1>
          <p className="max-w-md">At Zaitoon, we believe nature knows best. Our family-owned groves produce pure, extra virgin olive oil — nourishing homes with timeless taste and health benefits.</p>
          <Link
            href="/about"
            className="
              mt-6 sm:mt-8
              inline-flex
              items-center
              gap-2
              bg-transparent
              border-2
              border-green-700
              text-green-700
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
           ABOUT US
          </Link>
        </div>

      
        <div className="relative h-[400px] sm:h-[550px] w-full sm:w-[80%]  rounded-3xl overflow-hidden">
          <Image
            src="/bestselling.webp"
            alt="Background Image"
            fill
            className="object-cover rounded-3xl"
            priority={false}
          />

        
         
        </div>

      </div>
    </section>
   )
}