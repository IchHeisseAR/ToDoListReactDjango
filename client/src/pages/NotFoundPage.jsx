import { Link } from "react-router-dom";
import { FaExclamationTriangle } from "react-icons/fa";
const NotFoundPage = () => {
  return (
    <div className="mt-10 flex flex-col text-center h-[30rem] justify-center items-center">
      <FaExclamationTriangle className="text-red-600 text-9xl" />
      <h1 className="m-5 text-5xl font-bold">Error 404</h1>
      <h1 className="m-5 text-5xl">Page does not exist :/</h1>
      <Link
        className="bg-black text-white w-80 h-19 p-5 text-3xl rounded-lg mt-9"
        to="/"
      >
        Go Back
      </Link>
    </div>
  );
};

export default NotFoundPage;
