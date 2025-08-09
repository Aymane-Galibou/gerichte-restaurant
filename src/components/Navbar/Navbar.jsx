import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import images from "../../constants/images";
import "./Navbar.css";

export default function Navbar() {


const [menu,setmenu]=useState(false)

  return (
    <>
      <nav className="app__navbar">
        <div className="app__navbar-logo">
          <img src={images.gericht} alt="app__logo" />
        </div>

        <ul className="app__navbar-links">
          <li className="p_opensans">
            {" "}
            <a href="#home">Home</a>
          </li>

          <li className="p_opensans">
            {" "}
            <a href="#about">About</a>
          </li>

          <li className="p_opensans">
            {" "}
            <a href="#menu">menu</a>
          </li>

          <li className="p_opensans">
            {" "}
            <a href="#awards">Awards</a>
          </li>

          <li className="p_opensans">
            {" "}
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <div className="app__navbar-login">
          <a className="p_opensans" href="#login">
            log In / Register
          </a>
          <div />
          <a href="#" className="p_opensans">
            {" "}
            Book Table
          </a>
        </div>

        <div className="app__navbar-smallscreen">
          <GiHamburgerMenu
            cursor={'pointer'}
            color="#fff"
            fontSize={27}
            onClick={() => {
              setmenu(true)
            }}
          />

          {menu && <div className="app__navbar-smallscreen_overlay flex__center slide-bottom">

              <MdOutlineRestaurantMenu onClick={()=>{setmenu(false)}} className="overlay__close" fontSize={27}/>

                  <ul className="app__navbar-smallscreen-links">
                  <li className="p_opensans">
                    {" "}
                    <a href="#home">Home</a>
                  </li>

                  <li className="p_opensans">
                    {" "}
                    <a href="#about">About</a>
                  </li>

                  <li className="p_opensans">
                    {" "}
                    <a href="#menu">menu</a>
                  </li>

                  <li className="p_opensans">
                    {" "}
                    <a href="#awards">Awards</a>
                  </li>

                  <li className="p_opensans">
                    {" "}
                    <a href="#contact">Contact</a>
                  </li>


                  
        {/* <div className="app__navbar-login">
          <a className="p_opensans" href="#login">
            log In / Register
          </a>
          <div />
          <a href="#" className="p_opensans">
            {" "}
            Book Table
          </a>
        </div> */}
                </ul>


          </div>




}


        </div>
        
      </nav>
    </>
  );
}
