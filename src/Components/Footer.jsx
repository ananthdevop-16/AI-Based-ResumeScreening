import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaLinkedin, FaGithub, FaTwitter, FaEnvelope, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="gy-4">
          {/* Brand and Description */}
          <Col lg={4} md={6}>
            <div className="footer-brand">
              HIRE<span className="brand-accent">LENS</span>
            </div>
            <p className="footer-desc">
              Empowering recruiters with bias-free, AI-driven talent matching. 
              Find the perfect fit for your team in seconds.
            </p>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/ananth-ananth-299460283/" target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href="https://github.com/Ananth-git-16" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href="https://www.instagram.com/ananth_1532006/" target="_blank" rel="noopener noreferrer">
                <FaInstagram/>
              </a>
              <a href="mailto:ananthdevop@gmail.com">
                <FaEnvelope />
              </a>
              
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={4} md={6}>
            <h5 className="footer-heading">Platform</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/upload">Upload Resume</Link></li>
              <li><Link to="/features">Feature</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </Col>

          {/* Support */}
          {/* <Col lg={2} md={6}>
            <h5 className="footer-heading">Support</h5>
            <ul className="footer-links">
              <li><a href="#">Documentation</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </Col> */}

          {/* Newsletter */}
          <Col lg={4} md={6}>
            <h5 className="footer-heading">Stay Updated</h5>
            <p className="footer-desc">Subscribe to get the latest in AI recruitment.</p>
            <div className="newsletter-box">
              <input type="email" placeholder="Email address" className="newsletter-input" />
              <button className="newsletter-btn">Join</button>
            </div>
          </Col>
        </Row>

        <hr className="footer-divider" />
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} HireLens AI. All rights reserved.</p>
          <p>Built with ❤️ for Modern Hiring</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;