import React from "react";

const Header = () => {
  return (
    <>
      <div className="headerSection">
        <div className="left">
          <div className="title">
            <h2>
              <em>Teju's Fashion</em>
            </h2>
          </div>
        </div>
        <div className="center">
          <ul>
            <li>Women</li>
            <li>Mens</li>
            <li>Children</li>
            <li>Beauty</li>
          </ul>
        </div>
        <div>
          <div className="search">
            <input type="text" placeholder="Search...."></input>
          </div>
        </div>
        <div className="right">
          <div className="signin">Signin / Signup</div>
          <div className="cart">cart</div>
        </div>
      </div>
    </>
  );
};

export default Header;
