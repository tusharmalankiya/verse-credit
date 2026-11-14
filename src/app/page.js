import Marquee from "@/components/ui/Marquee/Marquee";
import Partners from "@/components/ui/Partners/Partners";
import Benefits from "@/sections/Benefits/Benefits";
import CTA from "@/sections/CTA/CTA";
import Experiences from "@/sections/Experiences/Experiences";
import FAQs from "@/sections/FAQs/FAQs";
import Hero from "@/sections/Hero/Hero";
import Stats from "@/sections/Stats/Stats";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Benefits />
      <Stats />
      <Experiences />
      <Partners />
      <FAQs />
      <CTA />
    </main>
  );
}

{
  /* <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learning
            </a> */
}
