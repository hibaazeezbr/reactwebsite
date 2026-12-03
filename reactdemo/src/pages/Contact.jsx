import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

function Contact() {
    return (
        <div>
            <Navbar />

            <section className="contact-section">

                <div className="contact-info">
                    <h1>Contact Us</h1>
                    <p>
                        Have any questions? We'd love to hear from you.
                        Send us a message and we will respond as soon as possible.
                    </p>
                </div>

                <form className="contact-form">

                    <div className="form-group">
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            placeholder="Enter your phone number"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Message</label>
                        <textarea
                            placeholder="Write your message here..."
                            rows="5"
                            required
                        ></textarea>
                    </div>

                    <button type="submit">Send Message</button>

                </form>

            </section>

            <Footer />
        </div>
    )
}

export default Contact