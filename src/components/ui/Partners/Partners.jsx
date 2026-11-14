import "./partners.css";

import P1 from "@/assets/partners/partner-1.svg";
import P2 from "@/assets/partners/partner-2.svg";
import P3 from "@/assets/partners/partner-3.svg";
import P4 from "@/assets/partners/partner-4.svg";
import P5 from "@/assets/partners/partner-5.svg";
import P6 from "@/assets/partners/partner-6.svg";

export default function Partners() {
  return (
    <div id="partners" className="partners-banner">
      <div className="container partners">
        <div className="partners-block" data-text-animation="fade">
          <div className="partners-track">
            <div className="partners-group">
              <div className="partner-block">
                <P1 />
                <span>
                    Fashion
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P2 />
                <span>
                    Beauty
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P3 />
                <span>
                    Dining
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P4 />
                <span>
                    Lifestyle
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P5 />
                <span>
                    Shopping
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P6 />
                <span>
                    Luxury Retail
                </span>
              </div>
              <div className="partner-divider"></div>
            </div>
            <div className="partners-group duplicate">
              <div className="partner-block">
                <P1 />
                <span>
                    Fashion
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P2 />
                <span>
                    Beauty
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P3 />
                <span>
                    Dining
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P4 />
                <span>
                    Lifestyle
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P5 />
                <span>
                    Shopping
                </span>
              </div>
              <div className="partner-divider"></div>
              <div className="partner-block">
                <P6 />
                <span>
                    Luxury Retail
                </span>
              </div>
              <div className="partner-divider"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
