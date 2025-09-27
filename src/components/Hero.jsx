import React from "react";
import { GrFacebookOption, GrLinkedinOption } from "react-icons/gr";
import { IoLogoWhatsapp, IoMailOutline } from "react-icons/io5";

const Hero = () => {
  return (
    <div className="hero">
      <section className="container hero-content">
        <h1 className="hero-title">Download Youtube Videos</h1>
        <p className="hero-subtitle">
          Paste the URL of the YouTube video and press to download in HD
        </p>
        {/* download */}
        <div className="download-tool">
          <div className="url-input-container">
            <input
              type="text"
              className="url-input"
              placeholder="https://"
            />
          </div>
          <button className="download-button">
            Download
          </button>
        </div>

        {/* feature */}
        <div className="features-list">
          <div className="feature-item">
            <span>No ads.</span>
          </div>
          <div className="feature-item">
            <span>No watermarks.</span>
          </div>
          <div className="feature-item">
            <span>No registration.</span>
          </div>
        </div>

        {/* support */}
        <div className="support-text">
          <p>
            But if you like this tool, you can always
            <a href="https://buymeacoffee.com/publer" className="coffee-link">
              {" "}
              buy us a coffee ☕
            </a>
          </p>
          <p className="issues-text">
            Issues?{" "}
            <a href="#" className="contact-link">
              Contact us
            </a>
          </p>
        </div>

        {/* compatibility */}
        <p className="compatibility-text">
          Works instantly on mobile or desktop and every browser
        </p>

        {/* share list */}
        <div className="share-list">
            <h1 className="share-title">Share YouTube Videos</h1>
            <p className="share-text">
              Join thousands of happy creators who trust Publer's YouTube Videos
              by sharing it on your favorite social media platforms.
            </p>
            <div className="share-icons">
              <span>
                <GrFacebookOption />
              </span>
              <span>
                <GrLinkedinOption />
              </span>
              <span>
                <IoLogoWhatsapp />
              </span>
              <span>
                <IoMailOutline />
              </span>
            </div>
          </div>

          {/* explore */}
           <div className="explore-list">
            <h1 className="explore-title">Explore Recommended Free Tools</h1>
            <p className="explore-text">
              Maximize your productivity and manage your content effortlessly
              with Publer free tools.
            </p>
            <div className="explore-cards">
              <div className="single-card">YouTube AI Title Generator</div>
              <div className="single-card">YouTube Meta Preview</div>
              <div className="single-card">YouTube Post Preview</div>
              <div className="single-card">YouTube AI Caption Generator</div>
              <div className="single-card">Social Media Scheduler</div>
              <div className="single-card">More Free Tools</div>
            </div>
          </div>
      </section>
    </div>
  );
};

export default Hero;
