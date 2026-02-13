import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../api";
import { FaRegTrashAlt } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";

const ToDoList = ({ isHome = true }) => {
  const [data, setData] = useState([]);
  const apiUrl = `to-do/${isHome ? "?limit=5" : ""}`;

  const fetchData = async () => {
    try {
      const res = await api.get(apiUrl);
      const data = res.data;
      setData(data);
    } catch (error) {
      console.log(`Error: ${error}`);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteItem = (id) => {
    const confirm = window.confirm("You sure mate?");
    if (!confirm) return;
    api
      .delete(`to-do/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) toast.success("Item deleted successfully");
        else toast.error("Failed to delete item");
        fetchData();
      })
      .catch((error) => alert(error));
  };

  const changeMark = (id) => {
    const itemToUpdate = data.find((item) => item.id === id);
    if (!itemToUpdate) return;

    const updatedItem = {
      ...itemToUpdate,
      isDone: !itemToUpdate.isDone,
    };

    api
      .put(`to-do/update/${id}/`, updatedItem)
      .then(() => {
        fetchData();
        toast.success("Task updated");
      })
      .catch((error) => {
        console.error("Error updating task:", error);
        toast.error("Failed to update task");
      });
  };

  const [showHideMap, setshowHideMap] = useState({});

  const toggleDescription = (id) => {
    setshowHideMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <div className="flex flex-col items-center">
        <ul className="w-full max-w-2xl">
          {data.map((item) => (
            <li key={item.id} className="mb-3">
              <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md border border-gray-200">
                <div className="flex-grow">
                  <h1
                    className={`font-semibold text-lg ${
                      item.isDone
                        ? "line-through text-gray-500"
                        : "text-gray-800"
                    }`}
                  >
                    {item.title}
                  </h1>
                  {isHome ? (
                    <div className="mt-2">
                      <p
                        className={`text-sm ${
                          item.isDone
                            ? "line-through text-gray-500"
                            : "text-gray-700"
                        }`}
                      >
                        {showHideMap[item.id] ? item.description : null}
                      </p>
                      {item.description && (
                        <button
                          onClick={() => toggleDescription(item.id)}
                          className="text-blue-600 text-xs mt-1 hover:underline focus:outline-none"
                        >
                          {showHideMap[item.id] ? "Hide" : "Show"} Description
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="mt-2">
                      <p
                        className={`text-sm ${
                          item.isDone
                            ? "line-through text-gray-500"
                            : "text-gray-700"
                        }`}
                      >
                        {item.description && showHideMap[item.id]
                          ? item.description
                          : item.description && item.description.length > 30
                          ? item.description.substring(0, 30) + "..."
                          : item.description || ""}
                      </p>
                      {item.description && item.description.length > 30 && (
                        <button
                          onClick={() => toggleDescription(item.id)}
                          className="text-blue-600 text-xs mt-1 hover:underline focus:outline-none"
                        >
                          {showHideMap[item.id] ? "Less" : "More"}
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className={`${
                      item.isDone
                        ? "bg-red-500 hover:bg-red-600 text-white"
                        : "bg-blue-500 hover:bg-blue-600 text-white"
                    } px-3 py-1 rounded-md text-sm font-medium focus:outline-none`}
                    onClick={() => changeMark(item.id)}
                  >
                    Mark as 
                    {item.isDone ? " Incomplete" : " Complete"}
                  </button>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-red-500 hover:text-red-600 focus:outline-none"
                  >
                    <FaRegTrashAlt />
                  </button>
                  <Link
                    to={`/edit-tasks/${item.id}`}
                    className="text-blue-500 hover:text-blue-600 focus:outline-none"
                  >
                    <FaPencilAlt />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <Link
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium focus:outline-none"
            to="/add-item"
          >
            Add Task
          </Link>
        </div>
      </div>
    </>
  );
};

export default ToDoList;
