import "./Footer.css";

function Footer() {
    return (
        <footer className="footerContainer">
            <div className="footerTop">
                <div className="footerBrand">
                    <div className="brandHeader">
                        <img src="/icons/nav-icon.svg" alt="Little Learners logo" className="brandLogo" />
                        <h3 className="brandName">Little Learners</h3>
                    </div>

                    <p className="brandDescription">
                        We believe in the power of play to foster creativity, problem-solving
                        skills, and imagination.
                    </p>

                    <ul className="contactList">
                        <li className="contactItem">
                            <span className="contactIconWrap">
                                <img src="/icons/FooterIcon/Icon (10).svg" alt="Email icon" />
                            </span>
                            <span>hello@littlelearners.com</span>
                        </li>

                        <li className="contactItem">
                            <span className="contactIconWrap">
                                <img src="/icons/FooterIcon/Icon (11).svg" alt="Phone icon" />
                            </span>
                            <span>+91 91813 23 2309</span>
                        </li>

                        <li className="contactItem">
                            <span className="contactIconWrap">
                                <img src="/icons/FooterIcon/Icon (12).svg" alt="Location icon" />
                            </span>
                            <span>Somewhere in the World</span>
                        </li>
                    </ul>
                </div>

                <div className="footerLinksGrid">
                    <div className="footerColumn">
                        <h4 className="columnTitle">Home</h4>
                        <ul className="footerLinks">
                            <li>Features</li>
                            <li>Our Testimonials</li>
                            <li>FAQ</li>
                        </ul>
                    </div>

                    <div className="footerColumn">
                        <h4 className="columnTitle">About Us</h4>
                        <ul className="footerLinks">
                            <li>Our Mission</li>
                            <li>Our Vision</li>
                            <li>Awards and Recognitions</li>
                            <li>History</li>
                            <li>Teachers</li>
                        </ul>
                    </div>

                    <div className="footerColumn">
                        <h4 className="columnTitle">Academics</h4>
                        <ul className="footerLinks">
                            <li>Special Features</li>
                            <li>Gallery</li>
                        </ul>
                    </div>

                    <div className="footerColumn">
                        <h4 className="columnTitle">Contact Us</h4>
                        <ul className="footerLinks">
                            <li>Information</li>
                            <li>Map &amp; Direction</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footerDivider" />

            <div className="footerBottom">
                <div className="policyLinks">
                    <span>Terms of Service</span>
                    <span>Privacy Policy</span>
                    <span>Cookie Policy</span>
                </div>

                <div className="socialLinks">
                    <a href="#" className="socialBtn" aria-label="Facebook">
                        <img src="/icons/FooterIcon/Icon (13).svg" alt="Facebook" />
                    </a>
                    <a href="#" className="socialBtn" aria-label="Twitter">
                        <img src="/icons/FooterIcon/Icon (14).svg" alt="Twitter" />
                    </a>
                    <a href="#" className="socialBtn" aria-label="LinkedIn">
                        <img src="/icons/FooterIcon/Icon (15).svg" alt="LinkedIn" />
                    </a>
                </div>
            </div>

            <div className="footerDivider footerDividerBottom" />

            <p className="copyright">
                Copyright © [2023] Little Learners Academy. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;