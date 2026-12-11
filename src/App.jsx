import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import OverviewSection from "./components/OverviewSection/OverviewSection";
import OverviewContent from "./components/OverviewContent/OverviewContent";
import AwardsRecognition from "./components/AwardsRecognition/AwardsRecognition";
import "./App.css";
import arrowLeft from "./assets/images/left.svg";
import arrowRight from "./assets/images/right.svg";
import arrowTop from "./assets/images/top.svg";
import mountainVector from "./assets/images/mountain-vector.svg";
import CertificationsSection from "./components/CertificationsSection/CertificationsSection";
import FinancialHighlights from "./components/FinancialHighlights/FinancialHighlights";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <div className="page-canvas">
  <div className="hero-sticky-area">
    <Header />
    <Hero />
  </div>

      {/* الأسهم الثابتة على كامل الصفحة */}
      <div className="hero-arrows">
        <img
          src={arrowTop}
          alt="Back to top"
          className="top"
          onClick={() => {
            document.getElementById("frame-1710")?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }}
        />
        <img src={arrowLeft} alt="Previous" className="left" />
        <img src={arrowRight} alt="Next" className="right" />
      </div>

     <div className="overview-background">
  <img
    src={mountainVector}
    alt=""
    className="overview-mountain"
  />

  <div id="frame-1710" className="anchor-section">
    <OverviewSection />
  </div>

  <div className="main-content-frame">
    <OverviewContent />
  </div>

  <div id="awards" className="anchor-section">
    <AwardsRecognition />
  </div>

  <div id="certifications" className="anchor-section">
    <CertificationsSection />
  </div>

  <div id="financial-highlights" className="anchor-section">
    <FinancialHighlights />
  </div>

  <Footer />
</div>
    </div>
  );
}

export default App;
