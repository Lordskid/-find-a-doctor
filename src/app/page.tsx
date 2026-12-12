import Navbar from "@/components/Navbar";
import Hero from "../components/Hero";
import DoctorsSection from "../components/DoctorsSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <DoctorsSection/>
    </main>
  );
}