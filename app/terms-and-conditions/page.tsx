import TermsAndConditions from "../../components/TermsAndConditions";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

export default function TermsPage() {
  return (
    <div className="min-h-screen">
          <Navbar />
      <TermsAndConditions />
      <Footer />
    </div>
  );
}
