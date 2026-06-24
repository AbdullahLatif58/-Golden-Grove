import BestSellings from "@/components/BestSelling";
import CraftedCare from "@/components/CarftedCare";
import Crafted from "@/components/Crafted";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Images from "@/components/Imagesection";
import ZaitoonServices from "@/components/services";

import Testimonial from "@/components/Testimonials";
import TrustedLogos from "@/components/Trusted";
import FeatureGrid from "@/components/WhyLove";
import Image from "next/image";

export default function Home() {
  return (
    <>
    
    <Hero/>
    <TrustedLogos/>
    <ZaitoonServices/>
    <CraftedCare/>
    <FeatureGrid/>
    <Crafted/> 
    <Testimonial/>
    <BestSellings/>
    <Images/>
    </>
  );
}
