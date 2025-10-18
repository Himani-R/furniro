import React from "react";

function Navbar() {
  return (
    <div>
      <nav>
        <div className="logoh">
          <img src="../Meubel House_Logos-05.svg" alt="Furniro" />
          <h1>Furniro</h1>
        </div>

        <div className="navbar">
          <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="navbar-icon">
          <img src="../Vector.svg" alt="" />
          <img src="../Vector (1).svg" alt="" />
          <img src="../Vector (2).svg" alt="" />
          <img src="../Vector (3).svg" alt="" />
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
