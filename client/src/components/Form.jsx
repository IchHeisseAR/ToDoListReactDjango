import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import Spinner from "./Spinner";
import AboutContactUS from "./AboutContactUS";

const Form = ({ route, method }) => {
  const nav = useNavigate();
  const [userData, setUserData] = useState({
    username: "",
    password: "",
    email: "",
    profile_pic: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (userData.username === "" && userData.password === "") {
      setError("Please fill all fields");
      return;
    } else if (userData.username === "") {
      setError("Username Required");
      return;
    } else if (userData.password === "") {
      setError("Password cannot be Empty");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("username", userData.username);
      formData.append("password", userData.password);
      formData.append("email", userData.email);
      if (userData.profile_pic) {
        formData.append("profile.profile_pic", userData.profile_pic);
      }
      const res = await api.post(route, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (method === "login") {
        const res = await api.post(route, {
          username: userData.username,
          password: userData.password,
        });
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
        nav("/");
      } else nav("/login");
    } catch (err) {
      if (err.response) {
        // setError(err.response.data.error);
        const responseData = err.response.data;
        if (typeof responseData === "object") {
          // Handle both { "error": "message" } and { "field": ["error1", "error2"] }
          const errorMessage =
            responseData.error || Object.values(responseData).flat().join(" ");
          setError(errorMessage);
        } else {
          setError("An unexpected error occurred.");
        }
      } else setError("An Error Occured");
    } finally {
      setLoading(false);
    }
  };

  // const onChange = (e) => {
  //   const { name, value, type, checked } = e.target;
  //   setUserData((prev) => {
  //     const old = { ...prev };
  //     const val = type === "file" ? files[0] : type === "checkbox" ? checked : value;
  //     old[name] = val;
  //     return old;
  //   });
  // };

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    let val;
    if (type === "file") {
      val = e.target.files[0];
    } else {
      val = type === "checkbox" ? checked : value;
    }
    setUserData((prev) => {
      const old = { ...prev };
      old[name] = val;
      return old;
    });
  };

  const formName = method === "login" ? "Login" : "Register";
  const linkName = method !== "login" ? "Login" : "Register";
  return (
    <>
      {loading ? (
        <Spinner loading={loading} />
      ) : (
        <div>
          <div className="flex items-center justify-center min-h-screen">
            <form
              encType="multipart/form-data"
              className="w-[40rem] shadow-md shadow-red-500 bg-white border-[0.05rem] border-solid border-black rounded-lg p-10 text-center items-center justify-center"
              onSubmit={onSubmit}
            >
              <div>
                {error ? (
                  <p className="bg-red-500 opacity-90 rounded-lg font-bold p-5 shadow-inner shadow-gray-800">
                    {error}
                  </p>
                ) : null}
                <h1 className="p-5 text-3xl font-bold text-center mb-5">
                  {formName}
                </h1>
                {method == "register" ? (
                  <>
                    <h1>Profile Picture</h1>
                    <br />
                    <br />
                    <input type="file" name="profile_pic" onChange={onChange} />
                    <br />
                    <label>Email: </label>
                    <br />
                    <input
                      type="email"
                      name="email"
                      placeholder="abc@example.com"
                      value={userData.email}
                      onChange={onChange}
                      className="border-solid mb-5 border-[0.05rem] border-black p-2 rounded-md"
                    />
                  </>
                ) : null}
                <br />
                <label className="font-bold">Username</label>
                <br />
                <input
                  type="text"
                  name="username"
                  placeholder="Your Username Here"
                  value={userData.username}
                  onChange={onChange}
                  className="border-solid mb-5 border-[0.05rem] border-black p-2 rounded-md"
                />

                <br />
                <label className="font-bold">Password</label>
                <br />
                <input
                  type="password"
                  name="password"
                  placeholder="Give a strong Password"
                  value={userData.password}
                  onChange={onChange}
                  className="border-solid border-[0.05rem] border-black p-2 rounded-md"
                />
              </div>
              <div className="text-center">
                <button
                  className="bg-blue-500 hover:bg-black p-3 text-white mt-5 rounded-lg font-bold text-2xl "
                  type="submit"
                >
                  Submit
                </button>
              </div>
              <p className="mt-3">
                {method === "login"
                  ? "New to our website? "
                  : "Already a member? "}
                <Link
                  to={`${method === "login" ? "/register" : "/login"}`}
                  className="text-blue-500"
                >
                  {linkName}
                </Link>
              </p>
            </form>
          </div>
          <AboutContactUS/>
        </div>
      )}
    </>
  );
};

export default Form;
