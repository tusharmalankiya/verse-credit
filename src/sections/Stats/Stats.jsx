import "./stats.css";

export default function Stats(){
    return(
        <section id="stats" className="section-stats">
            <div className="container">
                <div className="stats-wrapper">
                    <div className="stat-block" data-text-animation="fade">
                        <span>50+</span>
                        <p>PARTNER STORIES</p>
                    </div>
                    <div className="stat-block" data-text-animation="fade">
                        <span>20%</span>
                        <p>EXCLUSIVE DISCOUNTS</p>
                    </div>
                    <div className="stat-block" data-text-animation="fade">
                        <span>24/7</span>
                        <p>CARD ACCESS</p>
                    </div>
                    <div className="stat-block" data-text-animation="fade">
                        <span>01</span>
                        <p>PREMIUM EXPERIENCE</p>
                    </div>
                </div>
            </div>
        </section>
    )
}