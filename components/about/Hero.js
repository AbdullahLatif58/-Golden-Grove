import Image from "next/image";

export default function Hero() {
  return (
    <section className="px-4 md:px-10 lg:px-[120px] py-14 md:py-20 md:py-[120px]">
      
      <div className="flex justify-center mb-6">
        <button className="bg-lime-100 text-gray-800 px-6 py-2 rounded-full font-medium hover:bg-lime-200 transition">
          About Us
        </button>
      </div>

     
      <div className="text-center mb-10">
        <h1 className="text-5xl font-semibold text-green-600 mb-4">
          About NOC Store
        </h1>
        <p className="text-gray-700 leading-relaxed max-w-xl mx-auto">
          Welcome to <span className="font-medium">NOC Store</span> — where nature meets wellness.
          We’re committed to delivering pure, organic products that enhance your
          everyday health journey.
        </p>
      </div>

     
      <div className="relative w-full h-[300px] md:h-[700px]">
        <Image
          src="/about/hero.webp"
          alt="About NOC Store"
          fill
          className="object-cover rounded-2xl"
        />
      </div>
    </section>
  );
}