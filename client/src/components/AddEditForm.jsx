import api from "../api";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";

const AddEditForm = ({ isEdit = false }) => {
  const { id } = useParams();
  const [data, setData] = useState({ title: "", description: "" });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData((prev) => {
      const old = { ...prev };
      const val = type === "checkbox" ? checked : value;
      old[name] = val;
      return old;
    });
  };

  const fetchData = async () => {
    try {
      const res = await api.get(`/to-do/${id}/`);
      const data = res.data;
      setData(data);
    } catch (error) {
      console.log(`Error: ${error}`);
    }
  };

  useEffect(() => {
    if (!isEdit) return;
    fetchData();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!isEdit) {
      try {
        await api.post("to-do/", {
          title: data.title,
          description: data.description,
        });
        toast.success("Task Added");
      } catch (e) {
        console.log(e);
        toast.error(`Error Adding Task ${e}`);
      }
    } else {
      try {
        await api.put(`to-do/update/${id}/`, {
          title: data.title,
          description: data.description,
        });
        toast.success("Task edited successfully");
      } catch (e) {
        console.log(e);
        toast.error(`Error Adding Task ${e}`);
      }
    }
    return (window.location.href = "/");
  };

  const styling =
    "mt-3 bg-green-100 w-full rounded-lg p-1 border-solid border-black border-[0.05rem]";

  return (
    <>
    <Link to="/">
      <div className="flex h-20 text-white">
          <IoMdArrowRoundBack className="mt-[0.2rem] text-3xl" />
        <h1 className="font-bold text-2xl ml-2">
          Back to Home
        </h1>
      </div>
    </Link>
    <div className="flex justify-center items-center min-h-[50vh] px-4">
  <div className="flex rounded-2xl p-8 shadow-lg shadow-red-300/50 hover:shadow-red-300/70 transition-shadow duration-300 border border-gray-200 justify-center items-center bg-cyan-50 w-full max-w-md backdrop-blur-sm bg-opacity-70">
    <form onSubmit={onSubmit} className="text-center w-full">
      <input
        className={`${styling} focus:ring-2 focus:ring-cyan-400 focus:border-transparent`}
        placeholder="Title here"
        type="text"
        name="title"
        id="title"
        value={data.title}
        onChange={onChange}
      />
      <textarea
        className={`${styling} focus:ring-2 focus:ring-cyan-400 focus:border-transparent min-h-[120px]`}
        placeholder="Description here"
        name="description"
        id="description"
        value={data.description}
        onChange={onChange}
      ></textarea>
      <br />
      <button
        className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 p-3 text-white mt-6 rounded-xl font-semibold text-xl w-full transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-lg active:scale-95"
        type="submit"
      >
        Submit
      </button>
    </form>
  </div>
</div>
    </>
  );
};

export default AddEditForm;
