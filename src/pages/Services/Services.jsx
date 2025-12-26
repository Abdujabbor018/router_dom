import React from 'react'
import './Services.css'
import ServicesPng from './img/Header Image (1).png'
const Services = () => {
  return (
    <>
    <div className="services">
                    <div className="container">
                        <div className="services-container">
                            <div className="services-texts">
                                <h1 className="services-text">
                                    We serve clients <br /> with ground <br /> breaking solutions
                                </h1>
                                <p className="services-info">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Aliquam leo odio, sagittis quis ornare quis.
                                </p>
                                <button className="services-btn">
                                    Work With Us
                                </button>
                            </div>
                            <img src={ServicesPng} alt="" className="about-img" />
                        </div>
                    </div>
                </div>
    </>
  )
}

export default Services