import {ArrowUpRight } from "lucide-react";
export default function ContactUs() {
   return (
     <section className="lg:px-20 md:px-10 px-4 py-20">
       <div className="bg-[url('/about/contact.webp')] bg-cover bg-center bg-no-repeat w-full h-[80vh] flex items-center justify-center rounded-3xl">
         
        
         <div className=" bg-lime-200 rounded-3xl p-2 sm:p-2 backdrop-blur-sm bg-white/40 shadow-xl">
           
          
           <div className="bg-white border border-lime-100 rounded-3xl p-4 sm:p-6  lg:w-[485px] w-full max-w-[450px] shadow-md mx-4 sm:mx-0">
             <h5 className="text-2xl font-semibold text-green-700 mb-6 text-center">
               Get in touch with us
             </h5>
 
             <form className="flex flex-col space-y-4">
               <input
                 placeholder="Full Name"
                 className="border border-gray-300 rounded-full px-4 py-2 outline-none focus:border-green-500 transition text-sm sm:text-base"
               />
               <input
                 placeholder="Email"
                 className="border border-gray-300 rounded-full px-4 py-2 outline-none focus:border-green-500 transition text-sm sm:text-base"
               />
               <input
                 placeholder="Phone Number"
                 className="border border-gray-300 rounded-full px-4 py-2 outline-none focus:border-green-500 transition text-sm sm:text-base"
               />
               <div className="flex flex-col">
                 <label className="text-gray-700 mb-1 text-sm sm:text-base">
                   Message
                 </label>
                 <textarea
                   placeholder="Description goes here..."
                   className="border border-gray-300 rounded-2xl px-4 py-2 h-28 resize-none outline-none focus:border-green-500 transition text-sm sm:text-base"
                 />
               </div>
               
               <button className="flex items-center justify-center gap-2 bg-green-600 text-white rounded-full py-3 mt-4 hover:bg-green-700 transition text-sm sm:text-base font-medium">
                Send Message
                <ArrowUpRight strokeWidth={1.5} size={24} />
              </button>
             </form>
           </div>
         </div>
       </div>
     </section>
   );
 }