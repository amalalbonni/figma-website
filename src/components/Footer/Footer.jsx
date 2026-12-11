
import "./Footer.css";

import logo from "../../assets/images/logo.svg";

import facebook from "../../assets/images/facebook.svg";
import globe from "../../assets/images/globe 1.svg";
import linkedin from "../../assets/images/in-s 1.svg";
import instagram from "../../assets/images/insta-s 1.svg";
import twitter from "../../assets/images/twitter.svg";
import youtube from "../../assets/images/youtube-s 1.svg";

const socialLinks = [
  { name: "Facebook", icon: facebook },
  { name: "Website", icon: globe },
  { name: "LinkedIn", icon: linkedin },
  { name: "Instagram", icon: instagram },
  { name: "Twitter", icon: twitter },
  { name: "YouTube", icon: youtube },
];

const navigationLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Awards & Recognition", href: "#awards" },
  { label: "Certifications", href: "#certifications" },
  { label: "Financial Highlights", href: "#financial-highlights" },
];

function Footer() {
  return (
    <footer className="site-footer" id="footer">

      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-brand">

            <img
              src={logo}
              alt="SAIB Logo"
              className="footer-logo"
            />

            <p className="footer-description">
              Building a stronger future through trust,
              excellence and innovation.
            </p>

          </div>

          <div className="footer-navigation">

            <h3>Explore</h3>

            <ul>
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>

          </div>

          <div className="footer-social">

            <h3>Connect With Us</h3>

            <p>
              Follow SAIB and stay connected.
            </p>

            <div className="footer-social-icons">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.name}
                  className="social-link"
                >
                  <img src={social.icon} alt="" />
                </a>
              ))}

            </div>

          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">

          <p>© 2026 SAIB. All Rights Reserved.</p>

          

        </div>

      </div>

    </footer>
  );
}

export default Footer;
