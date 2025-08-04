import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';
import { FaTools, FaClipboardCheck, FaOilCan } from 'react-icons/fa';
import { FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';


function Serv() {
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


    <div className=" container py-5 text-center">
        <h2 className="fw-bold mb-3">WHICH SERVICE DO YOU NEED?</h2>
        <p className="text-muted mb-4">
          Something not quite right with your favourite ride? Perhaps you just are in need of a routine servicing? Look no further.
          Here are the services we offer, along with what is included and the general estimated price.
        </p>
         <Link to="/cont" className="btn btn-primary mb-3">BOOK IN A SERVICE</Link>

        <div className=" row text-center g-4">
          <div className="col-md-4">
            <FaTools size={48} className="text-primary mb-3" />
            <h5>DEDICATED MECHANICS</h5>
            <p className="text-dark">
              Our Mechanics are fully qualified and have in-house specialty training to ensure your car gets the most professional attention possible.
            </p>
          </div>
                    <div className="col-md-4">

            <FaClipboardCheck size={48} className="text-primary mb-3" />
            <h5>CAR CHECKS</h5>
            <p className="text-dark">
              Services and workshop repairs are carried out by the book—no shortcuts. We have an eye for detail, and you can rest assured of getting the best results.
            </p>
          </div>
          <div className="col-md-4">
            <FaOilCan size={48} className="text-primary mb-3" />
            <h5>OIL & BRAKE CHECKS</h5>
            <p className="text-dark">
              Every service includes critical checks—oil leaks, water leaks, brakes, steering, and tyres—all inspected to ensure your safety.
            </p>
          </div>
        </div>
    </div>


      {/* CTA Section */}
      <div  className="container-fluid
       text-center"
       style={{ backgroundColor: '#111', color: '#fff', padding: '60px 0' }}>
        <h2 className="fw-bold mb-4">SEE SOMETHING YOU NEED?</h2>
        <div className="d-flex justify-content-center gap-4">
         <Link to="/cont" className="btn btn-primary">BOOK IN A SERVICE</Link>
                  <Link to="/abo" className="btn btn-primary">ABOUT US</Link>

        </div>
      </div>
<div className="container py-5 text-dark mb-5">
        <h2 className="text-center fw-bold mb-4">Our Services</h2>
        <div className="row text-center">
          <div className="col-md-3 mb-4">
            <div className="p-3 border rounded h-100">
              <h6>Tyre Replacement</h6>
              <p>Replace worn out tyres with top brands.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 border rounded h-100">
              <h6>Wheel Alignment</h6>
              <p>Precision alignment for smoother rides.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 border rounded h-100">
              <h6>Puncture Repair</h6>
              <p>Quick fixes for flat or damaged tyres.</p>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="p-3 border rounded h-100">
              <h6>Battery Jumpstart</h6>
              <p>On-site emergency jumpstart services.</p>
            </div>
          </div>
        </div>
      </div>
      {/* Contact Info Bar */}
      <div className="container-fluid mt-5 mb-5" style={{ backgroundColor: '#3FA9F5', color: 'white', padding: '40px 0' }}>
          <div className=" row text-center">
            <div className=" col-md-4 mb-3">
              <FaPhoneAlt size={20} className="me-2" />
              <strong>CALL US</strong>
              <div>+91 98765 43210</div>
            </div>
            <div className=" col-md-4 mb-3">
              <FaEnvelope size={20} className="me-2" />
              <strong>EMAIL US</strong>
              <div>support@suzityres.com</div>
            </div>
            <div className=" col-md-4 mb-3">
              <FaClock size={20} className="me-2" />
              <strong>OPENING HOURS</strong>
              <div>Mon – sat: 9am – 6pm<br /> &nbsp; | &nbsp; Sun: Closed</div>
            </div>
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
            
            export default Serv;
            