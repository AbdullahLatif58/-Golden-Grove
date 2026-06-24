import Image from "next/image";

export default function Team() {
  const team = [
    {
      name: "Shakeel Sash",
      role: "Founder",
      image: "/about/team3.webp",
    },
    {
      name: "Ayesha N",
      role: "Product Lead",
      image: "/about/team2.webp",
    },
    {
      name: "Ali Mustapha",
      role: "Customer Support",
      image: "/about/team1.webp",
    },
  ];

  return (
    <section className="px-4 lg:px-20 py-20 bg-[#f8f8f8]">
      
      <div className="text-center mb-16">
        <button className="bg-lime-100 rounded-full text-gray-700 px-6 py-2 mb-4">
          NOC TEAM
        </button>
        <h5 className="text-green-700 text-4xl font-semibold">Meet the Team</h5>
      </div>

      
      <div className="flex flex-col   md:flex-row justify-between items-stretch gap-8">
        {team.map((member, index) => (
          <div
            key={index}
            className="flex h-[120px] sm:h-[120px] md:h-[182px]  bg-white rounded-2xl  overflow-hidden w-full lg:w-1/3"
          >
          
            <div className="relative w-[30%]   h-full">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover absolute right-0 top-0"
              />
            </div>

           
            <div className="flex flex-col justify-end items-start pl-6 pb-4 w-[60%]">
              <h3 className="text-xl font-semibold text-gray-900 ">
                {member.name}
              </h3>
              <p className="text-gray-600 text-lg">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}