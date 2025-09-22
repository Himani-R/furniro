import React from 'react'

function Card() {
  return (
    <div>
      <div className="cards">
        <h1>Browse The Range</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
      <div className="card-image">
        <div>
          <img src="../Mask Group (1).png" alt="" />
          <h3>Dinning</h3>
        </div>
        <div>
          <img src="../Image-living room.png" alt="" />
          <h3>Living</h3>
        </div>
        <div>
          <img src="../Mask Group.png" alt="" />
          <h3>Bedroom</h3>
        </div>
      </div>
    </div>
  );
}

export default Card
