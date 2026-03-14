import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Publications from "@/components/Publications";

export default function PublicationsPage() {
  return (
    <main className="bg-white text-black min-h-screen flex flex-col">
      <Navbar />

      {/* This pushes footer to bottom */}
      <div className="flex-grow">
        <Publications />
      </div>

      <Footer />
    </main>
  );
}