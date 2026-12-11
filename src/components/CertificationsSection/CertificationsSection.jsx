
import "./CertificationsSection.css";
import certificationIcon from "../../assets/images/Layer_1.svg";

function CertificationsSection() {
  const certifications = [
    {
      title: "ISO 37301",
      description: "Compliance Management System certification",
    },
    {
      title: "ISO/IEC 27001:2022",
      description: "Information Security certification",
    },
    {
      title: "PCI DSS v4.0",
      description: "Certification for payment card data security",
    },
  ];

  return (
    <section className="certifications-section">
      <div className="certifications-container">
        <h2 className="certifications-title">
          Certifications and Standards
        </h2>

        <div className="certifications-cards">
          {certifications.map((certification, index) => (
            <div className="certification-card-wrapper" key={index}>
              <div className="certification-card">
                <div className="certification-icon-container">
                  <img
                    src={certificationIcon}
                    alt=""
                    className="certification-icon"
                  />
                </div>

                <div className="certification-text-container">
                  <p className="certification-text">
                    <strong>{certification.title}</strong>{" "}
                    {certification.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CertificationsSection;
