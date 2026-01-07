import { useEffect, useState } from "react";
import { Table, TableBody, TableRow, TableCell, TableHead, TableHeadCell, Button } from "flowbite-react";
import { api } from "../../helper/api";
import { useLoggedInUsersContext, type LoggedInUser } from "./LoggedInUserContext";
import type { Book } from "../../types/Book";
import { toast } from "sonner";

const BookLibrary = () => {
  const { loggedInUser, setLoggedInUser } = useLoggedInUsersContext(); // <-- Burada user yerine loggedInUser
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    if (!loggedInUser) return;

    const fetchUserBooks = async () => {
      try {
        // Backend'den kullanıcının kitaplarını çek

     const res = await api.get<LoggedInUser>("/users/me"); // veya /users/me
      setBooks(res.data.books || []); // <-- books arrayini kullan
      } catch (err) {
        console.error(err);
      }
    };

    fetchUserBooks();
  }, [loggedInUser]);

  if (!loggedInUser) return <p>Lütfen giriş yapın</p>;

    const removeBookFromLibrary = async (bookId: number) => {
    try {
      await api.delete(`/users/me/books/${bookId}`);
      toast.success("Kitap kütüphanenizden kaldırıldı ");

      // frontend state’i güncelle
      setBooks(prev => prev.filter(b => b.id !== bookId));

      // loggedInUser state’ini de güncelle
      setLoggedInUser(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          books: prev.books?.filter(b => b.id !== bookId) || [],
        };
      });
    } catch (err) {
      console.error("Kitap silinirken hata oluştu:", err);
      toast.error("Kitap silinemedi ");
    }
  };

  return (
    <div className="mt-20 flex justify-center">
      <div className="w-full max-w-5xl px-6">
        <h2 className="text-2xl font-bold mb-4">Kütüphanem</h2>

        {books.length === 0 ? (
          <p>Kütüphanenizde kitap yok.</p>
        ) : (
          <Table striped>
            <TableHead>
              <TableHeadCell>Kitap Adı</TableHeadCell>
              <TableHeadCell>Yazarı</TableHeadCell>
              <TableHeadCell>Kategori</TableHeadCell>
              <TableHeadCell>İşlemler</TableHeadCell>
            </TableHead>
            <TableBody className="divide-y">
              {books.map((book) => (
                <TableRow key={book.id}>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>{book.category?.name}</TableCell>
                                    <TableCell>
                    <Button
                      color="red"
                      size="sm"
                      onClick={() => removeBookFromLibrary(book.id)}
                    >
                      Sil
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
};

export default BookLibrary;

