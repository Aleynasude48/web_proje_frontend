import { Navigate, Outlet } from "react-router";
import { useLoggedInUsersContext } from "../auth/LoggedInUserContext";
import { Link } from "react-router-dom";
import Cookies from "universal-cookie";
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarToggle } from "flowbite-react";
const AuthenticationLayout = () => {
  const { loggedInUser, setLoggedInUser } = useLoggedInUsersContext();
  if (!loggedInUser) return <Navigate to="/login"  />;
console.log("loggedInUser:", loggedInUser);
  function handleLogout() {
    const cookies = new Cookies();
    cookies.remove("loggedInUser");
    setLoggedInUser(null);
  }
  return (
<div className="min-h-screen flex flex-col">

  {/* Navbar full width */}
  <Navbar
    fluid
    rounded
    className="bg-gray-800 text-white"
    style={{ width: "100vw", position: "relative", left: "50%", right: "50%", marginLeft: "-50vw", marginRight: "-50vw" }}
  >
    <NavbarBrand href="#">
      <span className="self-center whitespace-nowrap text-xl font-semibold text-white">
        Kütüphane Sistemi
      </span>
    </NavbarBrand>

    <div className="flex md:order-2 items-center">
      {loggedInUser && (
        <span className="mr-4 hidden md:inline">Hoşgeldin, {loggedInUser.username}</span>
      )}
      <Button color="purple" onClick={handleLogout} className="mr-2">
        Logout
      </Button>
      <NavbarToggle />
    </div>

    <NavbarCollapse>
      <Link to="/">Home</Link>
       {loggedInUser.role === "user" && (
        <>
              <Link to="/books">Books</Link>
      <Link to="/my-library">MyLibrary</Link>
      </>

)}


      {loggedInUser.role === "admin" && (
  <Link to="/admin/books">Admin Books</Link>
)}


    </NavbarCollapse>
  </Navbar>

  {/* İçerik container */}
  <div className="flex justify-center w-full flex-1">
    <div className="w-3/4 max-w-4xl">
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  </div>

  {/* Footer full width */}
 <footer
    className="bg-gray-200 p-4 text-center"
    style={{ width: "100vw", position: "relative", left: "50%", marginLeft: "-50vw" }}
  >
    &copy; 2025  Kütüphane Sistemi
  </footer>

</div>



  );
};

export default AuthenticationLayout;
