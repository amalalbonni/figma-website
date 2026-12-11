
import "./FinancialHighlights.css";
import card81 from "../../assets/images/Frame 1981.svg";
import card82 from "../../assets/images/Frame 1983.svg";
import card83 from "../../assets/images/Frame 1984.svg";
import card84 from "../../assets/images/Frame 1985.svg";
import card85 from "../../assets/images/Frame 1986.svg";
import card86 from "../../assets/images/Frame 1987.svg";
function FinancialHighlights() {
 const cards = [card81, card82, card83, card84, card85, card86];

   return (
    <section className="financial-section">
      <div className="financial-container">
        <h2 className="financial-title">
          Financial Highlights
        </h2>

        <div className="financial-grid">
          {cards.map((card, index) => (
            <div className="financial-card" key={index}>
              <img
                src={card}
                alt={`Financial highlight ${index + 1}`}
                className="financial-card-image"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FinancialHighlights;