import React from 'react';
import logo from '../assets/images/logo-1.svg'
import "./footer.css"; 

export default function Footer() {
  return (
    <footer className="footer-section pt-5 pb-3" style={{ backgroundColor: '#fdf9f0' }}>
      <div className="container">
        
        <div className="row text-center border-bottom pb-5 mb-5 g-4">
          <div className="col-lg-3 col-sm-6">
            <div className="d-flex align-items-center justify-content-center gap-3">
              <div className="icon-circle"><i className="fas fa-truck"></i></div>
              <span className="fw-medium">Free delivery</span>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="d-flex align-items-center justify-content-center gap-3">
              <div className="icon-circle"><i className="fas fa-rupee-sign"></i></div>
              <span className="fw-medium">Cash on delivery</span>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="d-flex align-items-center justify-content-center gap-3">
              <div className="icon-circle"><i className="fas fa-sync-alt"></i></div>
              <span className="fw-medium">30 Days returns</span>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            <div className="d-flex align-items-center justify-content-center gap-3">
              <div className="icon-circle"><i className="fas fa-headphones"></i></div>
              <span className="fw-medium">Online support</span>
            </div>
          </div>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-lg-3 col-md-6 text-center text-lg-start">
            <img src={logo} alt="Vegist Logo" style={{ width: '150px' }} />
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <i className="fas fa-map-marker-alt text-warning mt-1 fs-4"></i>
              <div>
                <h6 className="fw-bold text-warning mb-1">Address</h6>
                <p className="text-muted small">401 Broadway 24th floor<br/>Near ant mall cross road</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <i className="fas fa-phone-alt text-warning mt-1 fs-4"></i>
              <div>
                <h6 className="fw-bold text-warning mb-1">Contact</h6>
                <p className="text-muted small">Phone: 1-800-222-000<br/>Email: demo@demo.com</p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <i className="fas fa-question-circle text-warning mt-1 fs-4"></i>
              <div>
                <h6 className="fw-bold text-warning mb-1">Help</h6>
                <p className="text-muted small">Lorem ipsum is simply<br/>Dummy the printing</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}