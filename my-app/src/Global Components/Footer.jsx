import React from 'react'

function Footer() {
  return (
    <>
    <div className="footer">
        <div className="footer-image">
            <img src="public\Group.svg" alt="" />
            <div className="footer-image-content">
                <h3>High Quality</h3>
                <p>crafted from top materials</p>
            </div>

        </div>

        <div className="footer-image">
            <img src="public\Group (2).svg" alt="" />
            <div className="footer-image-content">
                <h3>Warranty Protection</h3>
                <p>Over 2 years</p>
            </div>

        </div>

        <div className="footer-image">
            <img src="public\shipping.svg" alt="" />
            <div className="footer-image-content">
                <h3>Free Shipping </h3>
                <p>Order over 150 $</p>
            </div>

        </div>

        <div className="footer-image">
            <img src="public\customer-support (1).svg" alt="" />
            <div className="footer-image-content">
                <h3>24 / 7 Support</h3>
                <p>Dedicated support</p>
            </div>

        </div>

</div>

     <div className="footer-content">
        <div className="footer-address">
            <h2>Funiro.</h2>
            <p>400 University Drive Suite 200 Coral Gables, FL 33134 USA</p>
        </div>
        <div className="footer-links">
            <h3>Links</h3>
            <ul>
                <li>Home</li>
                <li>Shop</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </div>
        <div className="footer-links">
            <h3>Help</h3>
            <ul>
                <li>Payment Options</li>
                <li>Returns</li>
                <li>Privacy Policies</li>
            </ul>
        </div>
        <div className="footer-mails">
            <h3>Newsletter</h3>
            <div className="footer-email">
               <input type="text" placeholder='Enter Your Email Address' /> 
               <button>Subscribe</button>
            </div>
        </div>
        

     </div>
     <div className="foot">
            <h3>2023 furino. All rights reverved</h3>
        </div>
     

    

    </>
  )
}

export default Footer