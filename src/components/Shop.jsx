import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';

import timage1
 from '../assets/images/t5.jpg';
import simage1 from '../assets/images/s1.avif';
import simage2 from '../assets/images/s2.avif';
import simage3 from '../assets/images/s3.jpeg';
import simage4 from '../assets/images/s4.jpeg';
import simage5 from '../assets/images/s5.jpeg';
import simage6 from '../assets/images/s6.jpeg';
import simage7 from '../assets/images/s7.jpeg';
import simage8 from '../assets/images/s8.jpeg';
import simage9 from '../assets/images/s9.jpg';
import simage10 from '../assets/images/s10.jpeg';
import simage11 from '../assets/images/s11.jpeg';
import simage12 from '../assets/images/s12.jpeg';

const customerReviews = [
  {
    name: "Ankit Sharma",
    review: "Suzi Tyres gave my car a new life! Super quick and affordable service.",
  },
  {
    name: "Pooja Mehta",
    review: "Booking online was smooth. The team kept me informed and delivered on time.",
  },
  {
    name: "Rohan Patel",
    review: "Excellent quality tyres and timely support from the Suzi team.",
  },
  {
    name: "Neha Verma",
    review: "I was skeptical at first, but now I recommend Suzi Tyres to everyone.",
  },
  {
    name: "Ankit Sharma",
    role: "Customer",
    review: "Suzi Tyres gave my car a new life! Super quick and affordable service.",
  },
  {
    name: "Kiran Auto Hub",
    role: "Dealer",
    review: "Reliable stock availability and genuine support from the Suzi Tyres team.",
  },
  {
    name: "Global Tyre Mart",
    role: "Retailer",
    review: "We’ve been retailing Suzi Tyres for over 2 years. The product quality and margins are excellent!",
  },
  {
    name: "Pooja Mehta",
    role: "Customer",
    review: "Booking online was smooth. The team kept me informed and delivered on time.",
  },
  {
    name: "SpeedX Distributors",
    role: "Dealer",
    review: "As a dealer, we appreciate Suzi Tyres' transparent pricing and flexible order system.",
  },
  {
    name: "Ravi Wheels",
    role: "Retailer",
    review: "Their delivery network is efficient, and our customers trust the Suzi Tyres brand.",
  },
];


const products = [
  {
    id: 1,
    name: "Bicycle-Tyre",
    price: "₹1,599",
    image: simage1,
  },
  {
    id: 2,
    name: "Model cycle Tyre",
    price: "₹2,899",
    image: simage2,
  },
  {
    id: 3,
    name: "Two Wheeler Tyre",
    price: "₹4,499",
    image: simage3,
  },
  {
    id: 4,
    name: "Two Wheeler Tyre",
    price: "₹5,299",
    image: simage4,
  },
   {
    id: 5,
    name: "Truck Tyre",
    price: "₹8,299",
    image: simage5,
  }, {
    id: 6,
    name: "Car Radial Tyre",
    price: "₹7,299",
    image: simage6,
  }, {
    id: 7,
    name: "Heavy Truck Tyre",
    price: "₹9,299",
    image: simage7,
  }, {
    id: 8,
    name: "Tractor  Tyre",
    price: "₹8,599",
    image: simage8,
  },
   {
    id: 9,
    name: "Heavy Truck Tyre",
    price: "₹9,299",
    image: simage9,
  },

    {
    id: 10,
    name: "SUV Radial Tyre",
    price: "₹6,299",
    image: simage10,
  },  {
    id: 11,
    name: "Truck Tyre",
    price: "₹8,299",
    image: simage11,
  },  {
    id: 12,
    name: "Two Wheeler Radial Tyre",
    price: "₹6,299",
    image: simage12,
  },
];


function Shop() {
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
            <div className="container-fluid mt-5">
              <div className="row">
                <img src={timage1} alt="tyres" className="img-fluid"/>
                  </div>
            </div>
                          <Link to="/cont" className="btn btn-danger px-4 py-2 mt-3">Book a Service</Link>
                
            


<div className="container mt-5 mb-5">
    <div className="row justify-content-center">
                
  <h3 style={{marginTop:'10px'}}>
    TYRES
  </h3>
  
   <div className="col-md-4 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h6>
               🚗 Passenger Vehicle Tyres<br/>
All-Season Tyres – Balanced performance in all conditions.<br/>

Summer Tyres – Optimized for dry and wet roads in warm climates.<br/>

Winter Tyres – Designed for snow, slush, and icy conditions.<br/>

Performance Tyres – Enhanced grip and handling for sports cars.<br/>


                </h6>
              </div>
            </div>

            <div className="col-md-4 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h6>
              🚛 Truck & Commercial Tyres<br/>
Heavy-Duty Truck Tyres – Durable and load-bearing for commercial trucks.<br/>

Trailer Tyres – Designed to reduce sway and increase towing stability.<br/>

Light Truck (LT) Tyres – Suitable for vans and pickup trucks.<br/>


                </h6>
              </div>
            </div>
            <div className="col-md-4 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h6>
               🏍️ Two-Wheeler Tyres<br/>
Street Tyres – Smooth ride on city roads.<br/>

Sport Tyres – High-speed performance with cornering grip.<br/>

Off-Road Tyres – Aggressive tread for dirt or gravel tracks.<br/>


                </h6>
              </div>
            </div>
            <div className="col-md-4 col-lg-5 mb-3" >
              <div className="p-4 shadow-sm bg-white h-100 rounded border">
                <h6>
            ⚙️ Specialty Tyres<br/>
Run-Flat Tyres – Drive a short distance after a puncture.<br/>

Tubeless Tyres – Safer and more efficient than tube-type tyres.<br/>

Retreaded Tyres – Budget-friendly recycled tyres (mostly for commercial use).<br/>
                </h6>
              </div>
            </div>
          
            
    </div>
</div>





    <div className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Shop Tyres Online</h2>
        <div className="row">
          {products.map(product => (
            <div className="col-md-3 col-sm-6 mb-4" key={product.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={product.image}
                  className="img-fluid"
                  alt={product.name}
                />
                <div className="card-body text-center">
                  <h6 className="card-title">{product.name}</h6>
                  <p className="text-primary fw-semibold">{product.price}</p>
                  <button className="btn btn-dark btn-sm">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  

 
    <div className="container my-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold">Why Partner with Suzi Tyres?</h2>
        <p className="text-muted">Our dealer network powers our nationwide reach and top-notch service quality.</p>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="text-dark fw-bold mb-2">Strong Network</h5>
            <p className="text-secondary">
              Join a rapidly growing family of trusted tyre dealers across India with guaranteed product availability.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="text-dark fw-bold mb-2">Dealer Benefits</h5>
            <p className="text-secondary">
              Get exclusive pricing, priority support, marketing resources, and early access to new Suzi Tyres products.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <h5 className="text-dark fw-bold mb-2">Technical Training</h5>
            <p className="text-secondary">
              We offer hands-on training and certification to ensure your technicians can deliver best-in-class service.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mt-5">
        <p className="mb-2">Interested in becoming a dealer?</p>
                                 <Link to="/cont" className="btn btn-danger px-4 py-2 mt-3">Apply Now</Link>

      </div>
    </div>
 





    <div className="container my-5">
      <h2 className="text-center mb-4 fw-bold">What Our Customers Say</h2>
      <div id="customerCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {customerReviews.map((item, index) => (
            <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={index}>
              <div className="d-flex flex-column align-items-center p-4">
                <div className="bg-white border rounded p-4 shadow-sm text-center" style={{ maxWidth: "600px" }}>
                  <p className="mb-3">"{item.review}"</p>
                  <h5 className="fw-semibold mb-0">{item.name}</h5>
                  <small className="text-muted">Customer</small>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#customerCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" />
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#customerCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" />
        </button>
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
            
            export default Shop;
            