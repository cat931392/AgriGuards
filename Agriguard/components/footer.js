class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #0f172a;
          color: #e2e8f0;
          padding: 3rem 2rem;
          border-top: 1px solid rgba(163, 230, 53, 0.1);
        }
        
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #a3e635;
          font-size: 1.25rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }
        
        .footer-links h3 {
          color: #a3e635;
          font-size: 1.125rem;
          margin-bottom: 1rem;
        }
        
        .footer-links ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .footer-links li {
          margin-bottom: 0.5rem;
        }
        
        .footer-links a {
          color: #cbd5e1;
          text-decoration: none;
          transition: color 0.2s;
        }
        
        .footer-links a:hover {
          color: #a3e635;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .social-links a {
          color: #a3e635;
          background: rgba(163, 230, 53, 0.1);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        
        .social-links a:hover {
          background: rgba(163, 230, 53, 0.2);
          transform: translateY(-3px);
        }
        
        .copyright {
          text-align: center;
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(163, 230, 53, 0.1);
          color: #94a3b8;
          font-size: 0.875rem;
        }
        
        @media (max-width: 640px) {
          .footer-content {
            grid-template-columns: 1fr;
          }
        }
      </style>
      
      <footer>
        <div class="footer-content">
          <div class="footer-about">
            <div class="footer-logo">
              <i data-feather="shield"></i>
              <span>AgriGuard</span>
            </div>
            <p>
              The smart scarecrow solution for modern agriculture, protecting your crops with cutting-edge technology.
            </p>
            <div class="social-links">
              <a href="#"><i data-feather="twitter"></i></a>
              <a href="#"><i data-feather="facebook"></i></a>
              <a href="#"><i data-feather="instagram"></i></a>
              <a href="#"><i data-feather="linkedin"></i></a>
            </div>
          </div>
          
          <div class="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#team">Our Team</a></li>
              <li><a href="#installation">Installation</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
          
          <div class="footer-links">
            <h3>Contact</h3>
            <ul>
              <li><a href="mailto:info@agriguard.com">info@agriguard.com</a></li>
              <li><a href="tel:+1234567890">+1 (234) 567-890</a></li>
              <li>123 Farm Lane, Agri Valley</li>
            </ul>
          </div>
        </div>
        
        <div class="copyright">
          &copy; 2024 AgriGuard. All rights reserved.
        </div>
      </footer>
      
      <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
      <script>
        feather.replace();
      </script>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);