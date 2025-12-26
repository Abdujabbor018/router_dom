import React from 'react'
import './About.css'
import AboutPng from './img/About.png'
const About = () => {
    return (
        <>
            <div className="about">
                <div className="container">
                    <div className="about-container">
                        <div className="about-texts">
                            <h1 className="about-text">
                                We value human,<br /> organizational, and <br /> operational  <br /> intelligence, not just <br /> artificial
                            </h1>
                            <p className="about-info">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Aliquam leo odio, sagittis quis ornare quis.
                            </p>
                            <button className="about-btn">
                                Work With Us
                            </button>
                        </div>
                        <img src={AboutPng} alt="" className="about-img" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default About