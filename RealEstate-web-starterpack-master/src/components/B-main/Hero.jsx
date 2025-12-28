import React from 'react';
import "./Hero.css";
import { HiLocationMarker } from 'react-icons/hi'
const Hero = () => {
    return (
        <section className="hero-wrapper">
            <div className="paddings innerWidth flexCenter hero-container">
                {/* left side*/}

                <div className="flexColStart hero-left">
                    <div className="hero-title">
                        <div className="orange-circle" />

                        <h1>
                            Introducing <br />
                            BBVerse - <br /> Digital Rehearsal
                        </h1>
                    </div>

                    <div className="flexColStart hero-des">
                        <span>A digital platform for Collaboration</span>
                        <span>Innovation and Efficiency</span>
                    </div>


                    <div className="flexCenter search-bar">
                        <HiLocationMarker color="color: #005D99" size={25} />
                        <input type="text" />
                        <button className="button-search">Search</button>
                    </div>

                </div>

                <div className="flexCenter hero-right">
                    <div className="image-container">
                        <img src="./building.jpg" alt="home" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero;