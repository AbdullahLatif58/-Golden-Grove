import Image from "next/image";

export default function Images() {
  return (
    <section className="w-full px-6 lg:px-20 my-20">
    
      <div className="relative w-full h-[600px] rounded-3xl overflow-hidden mb-16">
        <Image
          src="/imagesection.webp"
          alt="Zaitoon premium olive oil"
          fill
          className="object-cover rounded-3xl"
          priority
        />
      </div>
    </section>
  );
}