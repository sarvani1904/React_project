
import React, { useState } from 'react';
import './Contact.css';

function Contact() {

    const [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    function handleChange(e) {
        setData({
            ...data,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        alert("Thank you! Your message has been received.");

        setData({
            name: "",
            email: "",
            phone: "",
            message: ""
        });
    }

    return (
        <section className="contact" id="contact">

            <div className="contact-heading">
                <h4>GET IN TOUCH</h4>
                <h1>Contact Us</h1>
                <p>
                    We'd love to hear from you.
                    Contact us for orders, enquiries or feedback!
                </p>
            </div>

            <div className="contact-container">

                {/* Contact Information */}

                <div className="contact-info">

                    <h2>Let's Talk About Something Delicious!</h2>

                    <p>
                        Have questions about our bakery products?
                        We are always happy to help you.
                    </p>

                    <div className="info-item">
                        <span>📍</span>
                        <div>
                            <h3>Our Location</h3>
                            <p>Your Bakery Address</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <span>📞</span>
                        <div>
                            <h3>Phone Number</h3>
                            <p>+91 9876543210</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <span>✉️</span>
                        <div>
                            <h3>Email Address</h3>
                            <p>bakery@gmail.com</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <span>🕒</span>
                        <div>
                            <h3>Opening Hours</h3>
                            <p>Monday - Sunday</p>
                            <p>9:00 AM - 9:00 PM</p>
                        </div>
                    </div>

                </div>

                {/* Contact Form */}

                <form className="contact-form" onSubmit={handleSubmit}>

                    <h2>Send Us a Message</h2>

                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={data.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={data.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={data.phone}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="Write Your Message..."
                        value={data.message}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Send Message
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Contact;
