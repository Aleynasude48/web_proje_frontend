import { Button, Label, TextInput } from "flowbite-react";
import { useState } from "react";
import { api } from "../../helper/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";


const RegisterForm = () => {
 const navigate = useNavigate(); 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleRegister = () => {
    api
      .request({
        url: "auth/register",
        method: "post",
        data: { username, password, role },
      })
      .then(() => {
        toast.success("Kayıt başarılı! Şimdi giriş yapabilirsiniz.");
       
        setUsername("");
        setPassword("");
        setRole("user");
      })
      .catch(() => toast.error("Kayıt başarısız!"));

     
  };

  return (
    <div className="fixed inset-0 bg-gray-600 flex items-center justify-center ">
      <div className="bg-gray-800 w-full max-w-md p-6 rounded-lg shadow-2xl min-h-[500px]">
        <h2 className="text-2xl text-purple-600 text-center mb-6 font-bold">Kayıt Ol</h2>
        <div className="space-y-4">
          <div>
            <Label htmlFor="username" className="mb-1 ">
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
            <Label htmlFor="password" className="mb-1">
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
          <div>
            <Label htmlFor="role" className="mb-1">
              Role
            </Label>
            <TextInput
              id="role"
              placeholder="user/admin"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
          <Button
            onClick={handleRegister}
            className="w-full bg-gradient-to-br from-purple-600 to-blue-500 text-white hover:bg-gradient-to-bl focus:ring-blue-300 dark:focus:ring-blue-800"
            
            
          >
           Kayıt Ol
          </Button>
        </div>
        <p className="text-sm text-center mt-4">
          Zaten hesabınız var mı?{" "}
          <span
            className="text-blue-500 cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Giriş yap
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;













// const Register = () => {
//   return <div>Register</div>;
// };

// export default Register;
