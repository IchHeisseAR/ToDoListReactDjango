import toDoImg from "../assets/images/toDoImg.png";
import { Link } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";

const AboutPage = () => {
  return (
    <>
      <Link to="/">
        <div className="flex p-10 h-20 text-white">
          <IoMdArrowRoundBack className="mt-[0.2rem] text-3xl" />
          <h1 className="font-bold text-2xl ml-2">Back to Home</h1>
        </div>
      </Link>
      <div className="flex justify-center">
        <div className="mt-5 p-5 flex justify-between rounded-lg bg-white w-[50rem]">
          <div className="flex flex-col justify-center">
            <h1 className="font-bold text-2xl">About Us</h1>
            <hr className="mt-1 mb-3" style={{ borderColor: "black" }} />
            <p>
              Our Company aims to give you the best and easiest to use ToDo List
              for your daily life
            </p>
          </div>
          <div>
            <img className="ml-5 p-5" src={toDoImg} alt="ToDo List Logo" />
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
