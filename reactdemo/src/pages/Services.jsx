
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function ServiceBox({ image, name, description }) {
    return (
        <div className="service-box">
            <img src={image} alt={name} />
            <h4>{name}</h4>
            <p>{description}</p>
        </div>
    );
}

function Services() {
    return (
        <div>
            <Navbar />

            <div className="services-heading">
                <h3>Our Services</h3>
                <p>
                    We provide high-quality web solutions
                    to help your business grow online.
                </p>
            </div>

            <div className="services-container">

               <Featurecard
            i="💻"
            h="Fast performance"
            p="Optimized websites for fast loading speed"
            />
            <Featurecard
            i="📱"
            h="responsive Design"
            p="Works perfectly on mobile and desktop."
            />
            <Featurecard
            i="🎨"
            h="Modern UI"
            p="Clean and professional interface Design"
            />
            </div>

            <div className="service-footer">
                <h4>Need a custom service?</h4>
                <p>Contact us today for a free consultation.</p>
            </div>

            <Footer />
        </div>
    );
}

export default Services;