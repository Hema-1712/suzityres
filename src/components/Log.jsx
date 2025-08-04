import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';

function Log() {
     const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setError('');
    console.log("Logging in with:", formData);
    // TODO: Add authentication logic here
    alert('Logged in successfully!');
  };

    return (
         <>
              
                <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: '#003366'}}>
              <div className="container-fluid">
                <Link className="navbar-brand text-white" to="/">SUZI TYRES</Link>
                <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                  <span className="navbar-toggler-icon"></span>
                </button>
        
                <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                  <ul className="navbar-nav">
                    <li className="nav-item mx-2">
                      <Link to="/" className="nav-link text-white">HOME</Link>
                    </li>
                    
                 <li className="nav-item mx-2">
                              <Link to="/serv"  className="nav-link text-white">SERVICES</Link>
                            </li>
                                  
                 <li className="nav-item mx-2">
                              <Link to="/shop"  className="nav-link text-white">ONLINE SHOP</Link>
                            </li>
                 <li className="nav-item mx-2">
                      <Link to="/abo" className="nav-link text-white">ABOUT US</Link>
                    </li>
                   
                    
                     <li className="nav-item mx-2">
                      <Link to="/cont" className="nav-link text-white">CONTACT US</Link>
                    </li>
                   <li className="nav-item mx-2">
                                       <Link to="/sign" className="nav-link text-white">SIGN UP</Link>
                                     </li>
                     <li className="nav-item mx-2">
                                       <Link to="/log" className="nav-link text-white">LOGIN</Link>
                                     </li>
                  </ul>
                </div>
              </div>
            </nav>

 
    <div className="container mt-5 mb-5">
      <div className="bg-white shadow p-4 rounded mx-auto" style={{ maxWidth: '400px' }}>
        <h3 className="text-center text-primary mb-4">Suzi Tyres Login</h3>
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-dark w-100">Log In</button>
        </form>

        <p className="text-center mt-3">
          Don’t have an account? <a href="#">Sign Up</a>
        </p>
      </div>
    </div>




            <footer>
            
                                <div className="footer-content p-4 d-flex justify-content-around flex-wrap">
                                    <div className="footer-links">
                                        <h3>SUZI TYRES</h3>
                                        <ul>
                                            <li><a href="#">Home</a></li>
                                              <li><a href="#">Services</a></li>
                                            <li><a href="#">Online Shop</a></li>
                                            <li><a href="#">About us</a></li>
                                            <li><a href="#">Contact Us </a></li>
                                            <li><a href="#">Store Locator</a></li>
            
                                        </ul>
                                    </div>
                                    <div className="footer-links">
                                        <h3>SUPPORT</h3>
                                       <h6>
                                        QUALITY SERVICING AND EXPERIENCES
            We are dedicated to providing you the best possible automotive services and customer experience. Don't forget to follow us on our social feeds!
                                       </h6>
                                    </div>
                                    <div className="footer-links">
                                        <h3>DEVELOPERS</h3>
                                        <ul>
                                            <li><a href="#">Support</a></li>
            
                                            <li><a href="#">Press</a></li>
                                            <li><a href="#">Legal</a></li>
                                            <li><a href="#">FAQs</a></li>
            
                                            <li><a href="#">Terms</a></li>
                                        </ul>
                                    </div>
            
                                     <div className="footer-links">
                                    <h4 className="text-white mb-3">Subscribe to Suzi Tyres Newsletter</h4>
                    <p className="mb-4 text-white">Get the latest tyre deals, product launches, and offers directly in your inbox.</p>
                    
                
                      <form className="d-flex flex-column flex-sm-row justify-content-center gap-2">
                        <input
                          type="email"
                          placeholder="Enter your email"
                          className="form-control"
                        
                          required
                        />
                        <button type="submit" className="btn btn-danger">Subscribe</button>
                      </form>
                    
                      
                      </div>
                                    
                                   
                                   <div className="footer-links">
              <h6>Download App</h6>
                        <div className="d-flex gap-2 mb-3">
                          <button className="btn btn-outline-light btn-sm">
                            <FaGooglePlay className="me-1" /> Google Play
                          </button>
                          <button className="btn btn-outline-light btn-sm">
                            <FaApple className="me-1" /> App Store
                          </button>
                        </div>
                             </div>  
                             </div> 
                                <div className="footer-bottom">
                     <div className="icons">
                      <i className="bi bi-facebook"></i>
                      <i className="bi bi-linkedin"></i>
                      <i className="bi bi-pinterest"></i>
                      <i className="bi bi-whatsapp"></i>
                      <i className="bi bi-instagram"></i>
                    </div>
                       <p>SUZI TYRES&copy; 2025 All rights reserved.</p>
                       </div>
                  </footer>
                  </>
              );
            }
            
            export default Log;
            