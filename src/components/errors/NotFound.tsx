import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold mb-4">404 - Sayfa Bulunamadı</h1>
      <p className="mb-6">Aradığın sayfa mevcut değil.</p>
      <Link
        to="/"
        className="text-purple-600 underline font-semibold"
      >
        Ana sayfaya dön
      </Link>
    </div>
  );
};

export default NotFound;
