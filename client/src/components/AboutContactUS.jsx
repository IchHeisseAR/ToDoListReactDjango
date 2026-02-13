import { Link } from "react-router-dom";

const textStyle = "font-bold text-gray-100"

const AboutContactUS = () => {
  return (
    <div className="flex flex-col bottom-1 left-1/2  fixed transform -translate-x-1/2 items-center justify-center ">
      <Link className={textStyle} to="/about-us">
        About Us
      </Link>
      <Link className={textStyle} to="/contact-us">Contact Us</Link>
    </div>
  );
};

export default AboutContactUS;
