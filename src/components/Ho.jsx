import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';
import heroImage from '../assets/images/t3.avif'; // replace with your actual image
import { FaMapMarkerAlt, FaDollarSign } from 'react-icons/fa';
import { AiFillStar } from 'react-icons/ai';

function Ho() {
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




    <div>
      {/* HERO SECTION */}
      <div className="container-fluid
      position-relative text-white text-center mt-5
      " style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center', height: '90vh' }}>
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
        <div className="position-relative z-2 d-flex flex-column justify-content-center align-items-center h-100">
          <h1 className="display-3 fw-bold">Suzi Tyres</h1>
          <p className="lead">Your trusted partner for reliable tyre services and maintenance</p>
          <Link to="/cont" className="btn btn-danger px-4 py-2 mt-3">Book a Service</Link>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="container py-5">
        <h2 className="text-center mb-4 fw-bold">Why Choose Us?</h2>
        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <div className="p-4 border rounded shadow-sm h-100">
              <h5 className="fw-bold">Expert Technicians</h5>
              <p>Skilled professionals ensuring quality tyre replacement and repair services.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="p-4 border rounded shadow-sm h-100">
              <h5 className="fw-bold">Genuine Products</h5>
              <p>Only branded and reliable tyres used for your vehicle's safety and durability.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="p-4 border rounded shadow-sm h-100">
              <h5 className="fw-bold">Affordable Pricing</h5>
              <p>Transparent pricing with no hidden charges. Book confidently online.</p>
            </div>
          </div>
        </div>
      </div>

      

      {/* SERVICES */}
      
      <div className="container">
        <h2 className="text-center fw-bold mb-4">For Retailers & Dealers</h2>
        <p className="text-center text-muted mb-5">
          At Suzi Tyres, we value our strong partnerships with retailers and dealers. Our goal is to offer quality, affordability, and trust with every tyre we supply.
        </p>

        <div className="row text-center">
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">WIDE DISTRIBUTION NETWORK</h5>
            <p className="text-muted">
              We support dealers across regions with consistent supply and logistics, ensuring your shelves are never empty.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">BULK ORDER BENEFITS</h5>
            <p className="text-muted">
              Exclusive pricing, priority support, and marketing materials are available for our dealer and retailer partners.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">DEDICATED PARTNER SUPPORT</h5>
            <p className="text-muted">
              Our dedicated team is here to help with any product, pricing, or delivery queries to ensure your business runs smoothly.
            </p>
          </div>
        </div>
      </div>
      {/* CTA SECTION */}
      <div className="container-fluid
      text-white text-center py-5 mt-5 mb-5
      " style={{ backgroundColor: '#B22222' }}>
        <h2 className="mb-3">Need Immediate Assistance?</h2>
        <p className="mb-3">Call us now for roadside tyre support or emergency help.</p>
        <a href="tel:++91 98765 43210"
        className="btn btn-light px-4 py-2">Call Now</a>
      </div>
    </div>
  


     
      <div className="container-fluid text-center mb-5">
         <p className="text-dark mb-4">
        Suzi Auto Servicing takes care of your automotive needs, from routine repairs to replacements of parts and conversions.
      </p>
        <div className="row justify-content-center">
          <div className="col-md-4 mb-4">
            <div className="px-4">
              <FaMapMarkerAlt size={40} color="#4a90e2" className="mb-3" />
              <h5 className="fw-bold">ALWAYS OPEN FOR YOU</h5>
              <p className="text-muted">
                We are open every day of the week and part of Saturday for your convenience. Either call, email or book online and just drop your car off at your allotted time. It's that simple!
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="px-4">
              <FaDollarSign size={40} color="#4a90e2" className="mb-3" />
              <h5 className="fw-bold">UNBEATABLE PRICES</h5>
              <p className="text-muted">
                As we supply our own parts and know our way around cars like the back of our hand, there are no surprise costs. This means you avoid paying any unnecessary costs!
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="px-4">
              <AiFillStar size={40} color="#4a90e2" className="mb-3" />
              <h5 className="fw-bold">PROFESSIONALLY QUALIFIED</h5>
              <p className="text-muted">
                All our mechanics are professionally qualified and experienced in the repair of automotive vehicles. No matter what the job, we can fix it!
              </p>
            </div>
          </div>
        </div>
      </div>
 


            <footer>
            
                                <div className="footer-content p-4 d-flex justify-content-around flex-wrap">
                                    <div className="footer-links">
                                        <h3>GRT JEWELS</h3>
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
            
            export default Ho;
            