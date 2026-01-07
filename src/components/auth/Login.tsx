import { Button, Label, Modal, ModalBody, TextInput } from "flowbite-react";
import { useState } from "react";
import { api } from "../../helper/api";
import Cookies from "universal-cookie";
import { useLoggedInUsersContext } from "./LoggedInUserContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";




const Login = () => {
  const cookies = new Cookies();
  const { setLoggedInUser } = useLoggedInUsersContext();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
 

  function handleLogin() {
    api
      .request({
        url: "auth/login",
        method: "post",
        data: { username, password },
      })
      .then((res) => {
        cookies.set("loggedInUser", JSON.stringify(res.data), {
          expires: new Date(Date.now() + 1000 * 60 * 60), // 1 saat
        });
        setLoggedInUser(res.data);

         if (res.data.role === "admin") {
    navigate("/admin/books");
  } else {
    navigate("/books");
  } 
      })
      .catch(() => {
        toast.error("Login failed!");
      });
  }
  // Register sayfasına yönlendirme
  function handleGoToRegister() {
    navigate("/register"); // ← yönlendirme
  }

  return (
    <Modal show={true} size="sm" popup>
  <div className="bg-gray-800 w-full max-w-md p-6 rounded-lg shadow-2xl min-h-[400px]">
    <h3 className="text-2xl text-purple-600 text-center mb-6 font-bold">Giriş Yap</h3>
    <ModalBody>
      <div className="space-y-4">
        <div>
          <Label htmlFor="username" className="mb-1 block">
            Username
          </Label>
          <TextInput
            id="username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="password" className="mb-1 block">
            Password
          </Label>
          <TextInput
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <Button
          onClick={handleLogin}
          className="w-full bg-gradient-to-br from-purple-600 to-blue-500 text-white hover:bg-gradient-to-bl focus:ring-blue-300 dark:focus:ring-blue-800"
        >
          Giriş Yap
        </Button>
        <p className="text-sm text-center mt-4">
          Hesabın yok mu?{" "}
          <span
            className="text-blue-500 cursor-pointer hover:underline"
            onClick={handleGoToRegister}
          >
            Kayıt Ol
          </span>
        </p>
      </div>
    </ModalBody>
  </div>
</Modal>

  );
};

export default Login;
