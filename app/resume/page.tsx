import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Resume from "@/components/Resume";

export default function ResumePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-black">

      <Navbar />


      <main className="flex-1">
        <Resume
          title="Resume"
          description="You can download my resume from the link below."
          pdfLink="/resume.pdf"
        />
      </main>
    </div>
  );
}