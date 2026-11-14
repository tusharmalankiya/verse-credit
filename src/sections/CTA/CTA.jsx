import { Arrow } from "@/components/icons";
import "./cta.css";

export default function CTA() {
  return (
    <section id="cta-section" className="section-cta">
      <div className="container">
        <div className="cta-sec-wrapper">
          <span className="sub-title-txt" data-text-animation="fade">Your Next Experience</span>
          <h2 className="cta-heading" data-text-animation="reveal">Shop beyond ordinary.</h2>
          <p className="cta-txt" data-text-animation="fade">
            Discover exclusive shopping privileges, special discounts and
            priority checkout with VÉRSE.
          </p>
          <a href="mailto:hello@verse.com" data-text-animation="fade">
          <button className="cta-btn">
            Apply for VÉRSE
            <Arrow />
          </button>
          </a>
        </div>
      </div>
    </section>
  );
}
