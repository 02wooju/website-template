import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TheCraft from "@/components/TheCraft";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import FloatingBookButton from "@/components/FloatingBookButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <TheCraft />
      <Gallery />
      <Footer />
      <FloatingBookButton />
    </div>
  );
};

export default Index;
