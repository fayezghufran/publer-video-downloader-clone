import React from "react";
import { RiDoubleQuotesL } from "react-icons/ri";

const Testimonial = () => {
  return (
    <div className="testimonial-section">
      <div className="container testimonial-content">
        <p className="testimonial-head">Testimonials</p>
        <h1 className="testimonial-title">
          Trusted by 520,000+ social media managers,
          <br />
          marketing agencies, and global brands
        </h1>

        <div className="testimonial-card">
          <div className="test-mgs-group">
            <span className="test-icon">
              <RiDoubleQuotesL />
            </span>
            <p className="test-msg">
              If you need a tool to manage all of your social media in one
              place, this is it.
            </p>
          </div>

          <div className="test-author">
            <div className="testimonial-msger-image">
              <img
                src="https://assets.thereviewsplace.com/profile_images/ad10ba560feb497e482b65eb7a54671a.png"
                alt="Michael Nimmo"
              />
            </div>
            <p className="test-msger">Michael Nimmo</p>
          </div>
        </div>

        <button className="download-button">Join the happy customers</button>
      </div>
    </div>
  );
};

export default Testimonial;
