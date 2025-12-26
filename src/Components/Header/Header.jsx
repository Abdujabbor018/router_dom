import React from 'react'
import './Header.css'
import HeaderLogo1 from './img/Header-logo1.png'
import HeaderLogo2 from './img/Header-logo2.png'
import HeaderLogo3 from './img/Header-logo3.png'
import HeaderPng from './img/Header.png'
const Header = () => {
    return (
        <>
            <div className="header">
                <div className="container">
                    <div className="header-container">
                        <div className="header-texts">
                            <h1 className="header-text">
                                Prosper with our <br /> bespoke solutions
                            </h1>
                            <p className="header-info">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Suspendisse varius enim in eros elementum tristique
                            </p>
                            <div className="header-buttons">
                                <button className="header-button">See Our Services</button>
                                <button className="header-button">See All Services</button>
                            </div>
                            <p className="header-p">Worked with 100+ Companies</p>
                            <div className="header-logos">
                                <img src={HeaderLogo1} alt="" />
                                <img src={HeaderLogo2} alt="" />
                                <img src={HeaderLogo3} alt="" />
                            </div>
                        </div>
                        <img className='header-img' src={HeaderPng} alt="" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header