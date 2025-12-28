import React from 'react';
import './Header.css';


const Header = () => {
    return (
        <section className="h-wrapper">
            <div className="flexCenter paddings innerWidth h-container">
                <img src="https://www.balfourbeatty.com/images/logos/logo.svg" alt="Balfour Beatty" className='bblogo' width={200} />

                <div className="flexCenter h-menu">
                    <a href="">About us</a>
                    <a href="">Purpose</a>
                    <a href="">Value of BBVerse</a>
                    <a href="">Ecosystem</a>  
                    <a href="">User Guide</a> 
                    <a href="">Contacts</a> 
                </div>
            </div>
        </section>
    );
};

export default Header;


