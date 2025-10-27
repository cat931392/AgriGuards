class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(10px);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 50;
          border-bottom: 1px solid rgba(163, 230, 53, 0.1);
        }
        
        .logo {
          color: #a3e635;
          font-weight: bold;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .logo-icon {
          color: #a3e635;
        }
        
        ul {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        
        a {
          color: #e5e7eb;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
          position: relative;
          padding: 0.5rem 0;
        }
        
        a:hover {
          color: #a3e635;
        }
        
        a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: #a3e635;
          transition: width 0.3s;
        }
        
        a:hover::after {
          width: 100%;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #a3e635;
          cursor: pointer;
        }
        
        @media (max-width: 768px) {
          ul {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }
      </style>
      
      <nav>
        <a href="/" class="logo">
          <i data-feather="shield" class="logo-icon"></i>
          <span>AgriGuard</span>
        </a>
        
        <button class="mobile-menu-btn">
          <i data-feather="menu"></i>
        </button>
        
        <ul>
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#team">Our Team</a></li>
          <li><a href="#installation">Installation</a></li>
          <li><a href="#" class="text-lime-400 font-semibold hover:text-lime-300">Contact Us</a></li>
        </ul>
      </nav>
      
      <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
      <script>
        feather.replace();
      </script>
    `;
  }
}

customElements.define('custom-navbar', CustomNavbar);