
import Button from "../Button/Button";
import "./OverviewSection.css";

function OverviewSection() {
  return (
    <section className="overview-section">

      <div className="overview-tabs">

        <Button className="overview-tab overview-tab-active">
          At a Glance
        </Button>

        <Button className="overview-tab overview-tab-secondary">
          Year in Review
        </Button>

        <Button className="overview-tab overview-tab-third">
          Investment Case
        </Button>

      </div>

    </section>
  );
}

export default OverviewSection;
