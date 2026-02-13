import toDoImg from "../assets/images/toDoImg.png";
import { Link } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaInstagram } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { MdEmail } from "react-icons/md";
import { MdOutlineCallEnd } from "react-icons/md";

const ContactUsPage = () => {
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
            <h1 className="font-bold text-2xl">Contact Us</h1>
            <hr className="mt-1 mb-3" style={{ borderColor: "black" }} />
            <p>
              Contact Our Efficient team via Email, Phone numbers and/or Social
              Media.
            </p>
            <hr className="mt-5 mb-5" style={{ borderColor: "black" }} />
            <div className="border-solid border-[0.05rem] border-black p-5 bg-gray-300 rounded-lg">
              <p className="flex mt-5">
                <MdEmail className="mt-1 mr-1" />
                Email:{" "}
                <p className="flex ml-3">
                  <SiGmail className="mt-1 mr-1"></SiGmail>
                  <p className="text-blue-600 underline">
                    abdurrahmantariq123@gmail.com
                  </p>
                </p>
              </p>
              <dl className="mt-5">
                <dt className="flex">
                  <MdOutlineCallEnd className="text-2xl mr-1" />
                  Phone:
                </dt>
                <dd className="flex ml-16">
                  <FaPhone className="mt-1 mr-1" /> +1 (578) 701-2949
                </dd>
                <dd className="flex ml-16">
                  <FaPhone className="mt-1 mr-1" /> +42 (555) 555555
                </dd>
                <dd className="flex ml-16">
                  <FaPhone className="mt-1 mr-1" /> +92 (310) 7098406
                </dd>
                <dd className="flex ml-16">
                  <FaPhone className="mt-1 mr-1" /> +92 (339) 4014832
                </dd>
              </dl>
              <Link
                className="mt-5 flex"
                to="https://www.instagram.com/abdur_rahman.1805/"
              >
                <FaInstagram className="mt-1 mr-1" />
                <p className="text-blue-600 underline">Instagram</p>
              </Link>
              <Link
                className="mt-5 flex"
                to="https://www.instagram.com/abdur_rahman.1805/"
              >
                <FaInstagram className="mt-1 mr-1" />
                <p className="text-blue-600 underline">Facebook</p>
              </Link>
            </div>
          </div>
          <div>
            <img className="ml-5 p-5" src={toDoImg} alt="ToDo List Logo" />
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUsPage;
