import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { useEffect, useState } from "react";

import { api } from "../../helper/api";

import type { Book } from "../../types/Book";

import type { LoggedInUser } from "./LoggedInUserContext";
import { useLoggedInUsersContext } from "./LoggedInUserContext";
import { toast } from "sonner";
const BookList = () => {
  const { loggedInUser, setLoggedInUser  } = useLoggedInUsersContext();


   const [books, setBooks] = useState<Book[]>([]);
   const [selectedCategory, setSelectedCategory] = useState<string>("all");

   // Tüm kitapları çek
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get<Book[]>("/books");
        setBooks(res.data);
      } catch (err) {
        console.error("Kitaplar çekilemedi:", err);
      }
    };
    fetchBooks();
  }, []);


const filteredBooks =
  selectedCategory === "all"
    ? books
    : books.filter(
        (book) => book.category?.name === selectedCategory
      );


const addBookToUser = async (book: Book) => {
  if (!loggedInUser) return alert("Kullanıcı bilgisi alınamadı ❌");

  // Önce frontend’de kontrol
  if (loggedInUser.books?.some(b => b.id === book.id)) {
    return toast.error("Bu kitap zaten ekli olabilir ❌");
  }

  try {
    const res = await api.post<LoggedInUser>(`/users/me/books/${book.id}`);
    console.log("Backend cevabı:", res.data);
        // Backend'den dönen güncel kullanıcı objesi ile state'i güncelle
    setLoggedInUser(res.data);
    toast.success("Kitap kütüphanene eklendi ✅");


  } catch (err) {
    console.error("Backend hatası:", err);
    toast.error("Kitap eklenirken hata oluştu ❌");
  }
};






return(
<div className="mt-40 flex items-center justify-center">
  <div className="w-full max-w-7xl px-6">


<select
  className="mb-6 rounded border p-2"
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
>
  <option value="all">Tüm Kategoriler</option>

  {Array.from(
    new Set(books.map((b) => b.category?.name).filter(Boolean))
  ).map((category) => (
    <option key={category} value={category}>
      {category}
    </option>
  ))}
</select>


      <Table striped>
        <TableHead>
          <TableHeadCell>Kitap Adı</TableHeadCell>
          <TableHeadCell>Yazarı</TableHeadCell>
          <TableHeadCell>Kategori</TableHeadCell>
          <TableHeadCell></TableHeadCell>
          <TableHeadCell>
            islemler
          </TableHeadCell>
        </TableHead>
        <TableBody className="divide-y">
{filteredBooks.map((book)=>(
            <TableRow key ={book.id}  className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              {book.title}
            </TableCell>
            <TableCell>{book.author}</TableCell>
            <TableCell>{book.category?.name}</TableCell>
            <TableCell></TableCell>
            <TableCell>
<button
  onClick={() => addBookToUser(book)}
  className="font-medium text-primary-600 hover:underline"
>
  Kütüphanene Ekle
</button>

            </TableCell>
          </TableRow>

))}
        
        </TableBody>
      </Table>
    </div>
  </div> 
)
  
};

export default BookList;


