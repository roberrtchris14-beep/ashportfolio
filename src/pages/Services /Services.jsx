import "./Services.css"
import { FaCode, FaPalette, FaLaptopCode } from "react-icons/fa";
function Services(){
  return(
    <div className="services" id="serv">
      <div className="title">
        <h2>Services</h2>
      </div>
      <div className="services-container">
        <div className="service-card">
          <FaCode className="service-icon"/>
          <h3>AI Development</h3>
          <p>Building intelligent AI-powered systems and automation tools using modern machine learning and API integrations.</p>
        </div>
        <div className="service-card">
          <FaPalette className="service-icon"/>
          <h3>Full Stack Development</h3>
          <p>Creating modern and responsive web applications using React, Node.js, MongoDB, and REST APIs.</p>
        </div>
        <div className="service-card">
          <FaLaptopCode className="service-icon"/>
          <h3>Web Applications</h3>
          <p>Building scalable web applications with clean UI, dynamic features, and smooth performance.</p>
        </div>
      </div>
    </div>
  )
}
export default Services;
