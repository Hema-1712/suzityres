import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';
import timage from '../assets/images/t2.jpg';
import timage1 from '../assets/images/t4.avif';

function Abo() {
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
    <div className="row justify-content-center g-4" style={{gap:'100px'}}>
        <div className="col-md-5">
                <img src={timage} alt="bdrop" className='img-fluid' loading='eager' style={{borderRadius:'10px'}}/>

        </div><div className="col-md-5">
            <h4>
                ABOUT US
            </h4>
    At Suzi Tyres, we believe that every journey should be smooth, safe, and reliable. With over a decade of experience in the tyre industry, we specialize in delivering high-quality, performance-tested tyres for two-wheelers, three-wheelers, and light commercial vehicles.
<br/>
Driven by innovation and built on trust, Suzi Tyres has grown into a trusted name among riders and dealers across India. Our products are engineered for durability, grip, and efficiency—ensuring you get the best performance on every road.
<br/>
We proudly partner with a wide network of retailers and service centers to ensure timely supply and after-sales support. Whether you're a daily commuter, logistics partner, or dealer, Suzi Tyres is your reliable choice for road confidence.     </div>
    </div>
    <div className="row justify-content-center
    mt-5 mb-5">
         <div className="col-md-4 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">

            <h4>
                💡 Our Mission:</h4>
To provide affordable, durable, and dependable tyres to every corner of the country—ensuring safety and satisfaction for every rider and transporter.

        </div>
        </div>
             <div className="col-md-4 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">

            <h4>
🌱 Our Vision:</h4>

To be India’s most trusted tyre brand, recognized for quality, service, and a strong dealer ecosystem.
        </div>
        </div>
             <div className="col-md-4 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">

      <h4>      ⚙️ What We Offer:</h4>
Precision-engineered tyres for bikes and rickshaws<br/>

Competitive pricing for dealers and retailers<br/>

Pan-India shipping and logistics support<br/>

Ongoing technical support and customer care<br/>
</div>
        </div>
    </div>
</div>

<div className="container mt-5 mb-5">
    <div className="row justify-content-center">
                
                        <img src={timage1} alt="bdrop" className='img-fluid' loading='eager' style={{borderRadius:'10px'}}/>
  <h3 style={{marginTop:'10px'}}>
    WHY WE CHOOSE US
  </h3>
  
   <div className="col-md-6 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h4>
                    1. Tested for Indian Roads
Our tyres are built tough to withstand the roughest terrains and unpredictable weather. Whether it's city roads or rural paths, Suzi Tyres ensures consistent grip and stability.


                </h4>
              </div>
            </div>

            <div className="col-md-6 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h4>
                💰 2. Affordable Without Compromise
We believe in delivering premium quality at competitive prices—so you get more value per kilometer, every time.


                </h4>
              </div>
            </div>
            <div className="col-md-6 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h4>
                 🔩 3. Dealer-Friendly Policies
From easy ordering to fast delivery, our dealer partners enjoy smooth logistics, dedicated support, and exclusive pricing benefits.


                </h4>
              </div>
            </div>
            <div className="col-md-6 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h4>
                🛠 4. Durability You Can Trust
Engineered with high-strength compounds and optimized tread patterns, Suzi Tyres provide longer life, fewer punctures, and lower maintenance.

                </h4>
              </div>
            </div>
            <div className="col-md-6 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h4>
                📦 5. Fast & Reliable Supply Chain
Our network ensures your orders are dispatched quickly, minimizing downtime and maximizing sales opportunities for retailers and workshops.
                </h4>
              </div>
            </div>
            <div className="col-md-6 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h4>
             ⭐ 6. Trusted by Thousands
With a growing base of satisfied riders, retailers, and fleet owners, Suzi Tyres continues to earn trust on every journey.
</h4>
              </div>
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
            
            export default Abo;
            