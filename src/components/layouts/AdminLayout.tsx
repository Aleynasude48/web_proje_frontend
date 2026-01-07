import { Navigate, Outlet } from "react-router";
import { useLoggedInUsersContext } from "../auth/LoggedInUserContext";

const AdminLayout = () => {
  const { loggedInUser } = useLoggedInUsersContext();
  if (!loggedInUser || loggedInUser.role !== "admin") return <Navigate to="/" />;
  return (
    <>
      <div>Admin Layout</div>
      <Outlet />
    </>
  );
};

export default AdminLayout;
