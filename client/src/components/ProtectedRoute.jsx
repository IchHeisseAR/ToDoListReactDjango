import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "../api";
import { REFRESH_TOKEN, ACCESS_TOKEN } from "../constants";
import Spinner from "./Spinner";
import { useEffect, useState } from "react";

const ProtectedRoute = ({ children }) => {
  const [isAuthorized, setIsAuthorized] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    auth()
      .catch(() => setIsAuthorized(false))
      .finally(() => setLoading(false));
  }, []);

  const refreshToken = async () => {
    const refreshToken = localStorage.getItem(REFRESH_TOKEN);
    try {
      const res = await api.post("/api/token/refresh/", {
        refresh: refreshToken,
      });
      if (res.status === 200) {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        setIsAuthorized(true);
      } else setIsAuthorized(false);
    } catch (error) {
      console.log(`Error: ${error}`);
      setIsAuthorized(false);
    }
  };

  const auth = async () => {
    try {
      const token = localStorage.getItem(ACCESS_TOKEN);
      if (!token) {
        setIsAuthorized(false);
        return;
      }
      const decode = jwtDecode(token);
      const tokenExpiration = decode.exp;
      const now = Date.now() / 1000;
      if (tokenExpiration < now) {
        await refreshToken();
      } else setIsAuthorized(true);
    } catch (error) {
      console.log(`Error: ${error}`);
      setIsAuthorized(false);
    }
  };

  if (isAuthorized === null) return <Spinner loading={loading} />;

  return isAuthorized ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
