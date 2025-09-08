import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import AuthPage from "../pages/AuthPage";
import NotFound from "../pages/NotFound";
import { useQuery } from "@tanstack/react-query";
import { fetchProfile } from "../services/user";
import DashboardPage from "../pages/DashboardPage";
import AdminPage from "../pages/AdminPage";
import { toast } from "react-toastify";

function Router() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile,
  });

  if (isLoading) return <h3>Loading...</h3>;
  if (error) toast.error("مشکلی پیش آمده، مجددا امتحان کنید");
  console.log({ data, isLoading, error });
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/auth"
        element={!data ? <AuthPage /> : <Navigate to={<DashboardPage />} />}
      />
      <Route
        path="/Dashboard"
        element={data ? <DashboardPage /> : <AuthPage />}
      />
      <Route
        path="/Admin"
        element={
          data?.data.role === "ADMIN" ? <AdminPage /> : <DashboardPage />
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default Router;
