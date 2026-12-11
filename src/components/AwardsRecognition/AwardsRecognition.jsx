
import "./AwardsRecognition.css";
import awardIcon from "../../assets/images/award-icon.svg";

function AwardsRecognition() {
  const awards = [
    "Product of the Year 2025 in Saudi Arabia for the Travel Card and Travel Account.",
    "Most Innovative Retail Banking Product in Saudi Arabia, International Finance Awards 2025.",
    "Best Mobile Banking App in Saudi Arabia for the new retail app, International Finance Awards 2025.",
    "Ranked fourth among the top 10 most influential banking and finance brands in Saudi Arabia by IPSOS.",
    "Straight Through Processing excellence award from Citi, achieving over 99% STP in commercial payments.",
    "Named among the world’s greenest companies by Newsweek.",
    "Recognized as one of the most innovative financial services companies in the Middle East by Fast Company."
  ];

  return (
    <section className="awards-section">

      

        <h2 className="awards-title">
          Awards and Recognition
        </h2>

        <div className="awards-slider">

          <div className="awards-track">

            {/* ORIGINAL AWARDS */}
            {awards.map((award, index) => (
              <div className="award-card" key={`original-${index}`}>
                <div className="award-content">

                  <div className="award-icon-container">
                    <img
                      src={awardIcon}
                      alt=""
                      className="award-icon"
                    />
                  </div>

                  <div className="award-text-container">
                    <p className="award-text">{award}</p>
                  </div>

                </div>
              </div>
            ))}

            {/* DUPLICATED AWARDS FOR INFINITE SCROLL */}
            {awards.map((award, index) => (
              <div
                className="award-card"
                key={`duplicate-${index}`}
                aria-hidden="true"
              >
                <div className="award-content">

                  <div className="award-icon-container">
                    <img
                      src={awardIcon}
                      alt=""
                      className="award-icon"
                    />
                  </div>

                  <div className="award-text-container">
                    <p className="award-text">{award}</p>
                  </div>

                </div>
              </div>
            ))}

          </div>

        </div>

      

    </section>
  );
}

export default AwardsRecognition;
