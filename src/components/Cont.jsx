import React from "react";
import '../assets/style/style.css';
import  { useState } from 'react';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { FaGooglePlay,FaApple} from 'react-icons/fa';

function Cont() {
const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChangee = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitt = (e) => {
    e.preventDefault();
    console.log('Submitted:', form);
    alert('Thank you! We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });

    // Optional: Send to EmailJS or Firebase here
  };


  

  



  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    dropOff: '',
    pickUp: '',
    regNumber: '',
    make: '',
    model: '',
    year: '',
    service: '',
    jobType: '',
    note: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Booking submitted successfully!');
    console.log(formData);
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
      <div className="row">
        
        {/* Contact Info */}
        <div className="col-md-5 mb-4">
          <h3 className="text-primary">Contact Suzi Tyres</h3>
          <p><strong>📍 Address:</strong><br />Plot No. 14, Industrial Area, Chennai - 600058</p>
          <p><strong>📞 Phone:</strong><br />+91 98765 43210</p>
          <p><strong>📧 Email:</strong><br />support@suzityres.com</p>
          <p><strong>🕘 Hours:</strong><br />Mon – Sat: 9 AM – 6 PM</p>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/919876543210"
            className="btn btn-success mt-3"
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 Chat on WhatsApp
          </a>
        </div>

        {/* Contact Form */}
        <div className="col-md-7">
          <h4>Send Us a Message</h4>
          <form onSubmit={handleSubmitt}>
            <div className="mb-3">
              <label>Name</label>
              <input type="text" className="form-control" name="name" value={form.name} onChange={handleChangee} required />
            </div>
            <div className="mb-3">
              <label>Email</label>
              <input type="email" className="form-control" name="email" value={form.email} onChange={handleChangee} required />
            </div>
            <div className="mb-3">
              <label>Message</label>
              <textarea className="form-control" rows="4" name="message" value={form.message} onChange={handleChangee} required />
            </div>
            <button className="btn btn-danger w-100" type="submit">Submit</button>
          </form>
        </div>
      </div>

      {/* Google Map Embed */}
      <div className="row mt-5">
        <h5 className="mb-3">📍 Find Us Here:</h5>
        <div className="col-12">
          <iframe
            title="Suzi Tyres Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.246105555111!2d80.19081137465436!3d13.019567387303602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52676daae1d657%3A0xa1b57eae0491a1f5!2sIndustrial%20Area%2C%20Chennai!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
 
  

  

    <div className="container my-5">
      <h3 className="text-center fw-bold mb-4">Service Booking Form</h3>
      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md-6 mb-3">
            <label className="form-label">Name*</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Contact Number*</label>
            <input
              type="tel"
              className="form-control"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              placeholder="Enter contact number"
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6 mb-3">
            <label className="form-label">Email*</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter email"
            />
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Drop Off Time</label>
            <input
              type="time"
              className="form-control"
              name="dropOff"
              value={formData.dropOff}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3 mb-3">
            <label className="form-label">Pickup Time</label>
            <input
              type="time"
              className="form-control"
              name="pickUp"
              value={formData.pickUp}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4 mb-3">
            <label className="form-label">Registration Number</label>
            <input
              type="text"
              className="form-control"
              name="regNumber"
              value={formData.regNumber}
              onChange={handleChange}
              placeholder="ABC123"
            />
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Make</label>
            <input
              type="text"
              className="form-control"
              name="make"
              value={formData.make}
              onChange={handleChange}
              placeholder="e.g. Honda"
            />
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Model</label>
            <input
              type="text"
              className="form-control"
              name="model"
              value={formData.model}
              onChange={handleChange}
              placeholder="e.g. Civic"
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-4 mb-3">
            <label className="form-label">Year</label>
            <input
              type="text"
              className="form-control"
              name="year"
              value={formData.year}
              onChange={handleChange}
              placeholder="e.g. 2023"
            />
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Services</label>
            <input
              type="text"
              className="form-control"
              name="service"
              value={formData.service}
              onChange={handleChange}
              placeholder="e.g. Tyre Replacement"
            />
          </div>

          <div className="col-md-4 mb-3">
            <label className="form-label">Job Type</label>
            <select
              className="form-select"
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
            >
              <option value="">Select A Job Type...</option>
              <option value="Repair">Repair</option>
              <option value="Inspection">Inspection</option>
              <option value="Replacement">Replacement</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Note</label>
          <textarea
            className="form-control"
            name="note"
            rows="3"
            value={formData.note}
            onChange={handleChange}
            placeholder="Add any additional instructions"
          ></textarea>
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-danger px-4 py-2">
            Submit Booking
          </button>
        </div>
      </form>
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
            
            export default Cont;
            