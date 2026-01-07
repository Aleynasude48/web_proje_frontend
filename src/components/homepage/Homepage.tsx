
import { Link } from "react-router-dom";
import { Button } from "flowbite-react";
import { useLoggedInUsersContext } from "../auth/LoggedInUserContext";

const Homepage = () => {
  const { loggedInUser } = useLoggedInUsersContext();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-50">

  {/* Banner / Header */}
  <div className="text-center mb-12">
    <h1 className="text-4xl font-bold mb-4"> Kütüphane Sistemine Hoşgeldiniz</h1>
    <p className="text-gray-700 text-lg max-w-xl mx-auto">
      Kitapları keşfedin, ödünç alın ve kütüphaneyi yönetin.
    </p>
  </div>

  {/* CTA / Butonlar */}
  <div className="flex gap-4 mb-12">
    {!loggedInUser && (
      <>
        <Link to="/login">
          <Button color="purple">Giriş Yap</Button>
        </Link>
        <Link to="/register">
          <Button color="gray">Kayıt Ol</Button>
        </Link>
      </>
    )}

    {loggedInUser?.role === "user" && (  //student için
    <>
      <Link to="/books">
        <Button color="purple">Kitapları Gör</Button>
      </Link>
                  <Link to="/my-library">
              <Button color="green">Kütüphanem</Button>
            </Link>
      </>
    )}

    {loggedInUser?.role === "admin" && (
      <Link to="/admin/books">
        <Button color="purple">Yönetim Paneline Git</Button>
      </Link>
    )}
  </div>

  
</div>

  );
};

export default Homepage;
