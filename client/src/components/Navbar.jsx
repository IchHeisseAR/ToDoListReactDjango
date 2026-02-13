import { useEffect, useState } from "react";
import { FaHome } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import api from "../api";
import { IoMdExit } from "react-icons/io";

const menuItems = [
  { title: "Add Task", link: "/add-item" },
  { title: "View All", link: "/view-all" },
  { title: "About", link: "/about-us" },
  { title: "Contact-us", link: "/contact-us" },
];

const Navbar = () => {
  const Logout = () => {
    localStorage.clear();
    return (window.location.href = "/login");
  };
  const [menuOpen, setMenuOpen] = useState(false);

  const [userInfo, setUserInfo] = useState({ username: "", profile_pic: null });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await api.get("http://localhost:8000/api/user/profile/");
        console.log("API Response:", res.data);
        setUserInfo({
          username: res.data.username,
          profile_pic: res.data.profile_pic
            ? `http://localhost:8000${res.data.profile_pic}`
            : null,
        });
      } catch (error) {
        console.error(`Error getting data: ${error}`);
      }
    };
    fetchUserData();
  }, []);

  return (
    <nav className="justify-between border-black border-solid border-[0.05rem] flex items-center bg-cyan-200 h-20 shadow-md">
      <div className="flex items-center">
        <img
          className="rounded-[50%] ml-5 h-14 w-14 select-none pointer-events-none"
          src={userInfo.profile_pic}
          alt="Logo"
        />
        <h1 className="ml-5 font-bold text-2xl">{userInfo.username}</h1>
        <button className="ml-5 font-bold text-2xl flex" onClick={Logout}>
          Logout <IoMdExit className="ml-2 mt-2" />
        </button>
      </div>
      <div className="flex items-center justify-center text-center ">
        <NavLink to="/">
          <FaHome className="mr-3 text-3xl" />
        </NavLink>
        <button
          onClick={() => {
            setMenuOpen((prevState) => !prevState);
          }}
          className={`${
            menuOpen ? "rotate-180" : ""
          }  transition-all block mr-10`}
        >
          <div className="w-8 h-1 bg-black mt-1 mb-0"></div>
          <div className="w-8 h-1 bg-black mt-1 mb-0"></div>
          <div className="w-8 h-1 bg-black mt-1 mb-0"></div>
        </button>
        {menuOpen ? (
          <ul className="shadow-lg rounded-lg bg-white p-5 absolute right-3 top-12">
            {menuItems.map(({ title, link }, index) => (
              <li key={index} className="p-3">
                <NavLink
                  className="p-3 hover:bg-black hover:text-white hover:rounded-lg"
                  to={link}
                >
                  {title}
                </NavLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </nav>
  );
};

export default Navbar;
