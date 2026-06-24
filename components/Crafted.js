import Image from "next/image"
export default function Crafted (){
   return (
  <div className="relative w-full bg-white mb-[150px] flex flex-col-reverse sm:flex-col md:flex-row justify-center items-start lg:h-[900px] px-6 sm:px-10 md:px-20 py-10 sm:py-16 md:py-20">
  
  <Image
    src="/crafted.webp"
    alt="Bottles"
    width={0}
    height={0}
    sizes="100vw"
     loading="lazy"
  fetchPriority="low"
    className="
      md:absolute 
      md:bottom-0 md:left-1/2 md:transform md:-translate-x-1/2 
      w-full sm:max-w-[90%] md:max-w-[80%] 
      h-auto object-contain
      md:block
      "
  />

 
  <div className="relative z-10 flex flex-col items-center text-center max-w-3xl md:w-[600px] bg-white backdrop-blur-sm p-8 sm:p-10 md:p-12 rounded-3xl shadow-lg mt-[-20px] sm:mt-[-40px] md:mt-[-60px]">
    <h6 className="text-green-900 max-w-md text-2xl sm:text-3xl md:text-5xl font-bold mb-8">
    Carefully curated for Your Table
    </h6>
    <p className="max-w-md">From sautéing to drizzling over fresh salads, our olive oil elevates any dish with its smooth taste.</p>
   </div>
   </div>
   )
}