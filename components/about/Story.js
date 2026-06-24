import Image from "next/image";

export default function Story() {
  return (
    <section className="flex flex-col  md:flex-row items-start w-full overflow-hidden">
   
      <div className="relative w-full left-0 md:w-1/2 h-[400px] md:h-[800px] xl:h-[1430px] lg:h-[1200px] m-0 p-0">
        <Image
          src="/about/story.webp"
          alt="Our Story - NOC Store"
          fill
          className="object-cover  md:object-cover xl:object-contain rounded-none md:rounded-r-2xl"
          priority
        />
      </div>

     
      <div className="w-full md:w-1/2 sm:pl-4 md:pl-0 bg-white lg:mt-[200px] flex flex-col justify-center py-12">
        <div className="px-6 md:px-12">
          <button className="bg-lime-100 text-gray-900 rounded-full px-6 py-2 mb-6 hover:bg-lime-200 transition">
            Our Story
          </button>
          <h3 className="text-green-700 text-5xl font-semibold mb-8">
            The NOC Story
          </h3>
          <p className="text-gray-900 lg:text-xl leading-relaxed md:max-w-md lg:max-w-xl mb-10">
            Started in 2023 as a humble family dream, NOC Store was born from a
            love of natural living and wellness. Our journey began with pure,
            hand-extracted oils and grew into a full line of trusted products.
          </p>
          <p className="text-gray-900 lg:text-xl leading-relaxed md:max-w-md lg:max-w-xl">
            We source every ingredient ethically from sustainable farms and
            perform rigorous quality checks. At our core, we believe in honesty,
            purity, and the healing powers of nature.
          </p>
        </div>
      </div>
    </section>
  );
}