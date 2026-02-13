import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ViewAllPage from "./pages/ViewAllPage";
import { createContext } from "react";
import AddPage from "./pages/AddPage";
import EditPage from "./pages/EditPage";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AboutPage from "./pages/AboutPage";
import ContactUsPage from "./pages/ContactUsPage";
const baseUrl = import.meta.env.VITE_API_URL;
export const BaseUrlContext = createContext();

const RegisterAndLogin = () => {
  localStorage.clear();
  return <RegisterPage />;
};

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <ProtectedRoute>
                <BaseUrlContext.Provider value={baseUrl}>
                  <HomePage />
                </BaseUrlContext.Provider>
              </ProtectedRoute>
            }
          />
          <Route
            path="/view-all"
            element={
              <BaseUrlContext.Provider value={baseUrl}>
                <ViewAllPage />
              </BaseUrlContext.Provider>
            }
          />

          <Route
            path="/add-item"
            element={
              <ProtectedRoute>
                <AddPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-tasks/:id"
            element={
              <ProtectedRoute>
                <BaseUrlContext.Provider value={baseUrl}>
                  <EditPage />
                </BaseUrlContext.Provider>
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterAndLogin />} />
        <Route path="/about-us" element={<AboutPage/>}></Route>
        <Route path="/contact-us" element={<ContactUsPage/>}></Route>
        <Route path="*" element={<NotFoundPage />}></Route>
      </>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;
