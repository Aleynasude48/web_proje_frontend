import {
  Table,
  TableBody,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import type { Book } from "../types/Book";
import { useEffect, useState } from "react";
import { api } from "../helper/api";
import { BooksFormModal } from "./BooksFormModal";
import { BooksRow } from "./BooksRow";
import { CategoriesFormModal } from "./CategoriesFormModal";
import type {Category} from "../types/Category";
const BooksTable = () => {
  const [books, setBooks] = useState<Book[]>([
    
    
  ]);
const [openCategoryModal, setOpenCategoryModal] = useState(false);  
const [categories, setCategories] = useState<Category[]>([]);
function fetchCategories() {
  api.get("categories").then((res) => setCategories(res.data));
}
  function fetchBooks() {
    api.get("books").then((res) => setBooks(res.data));
  }

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, []);

  function handleClick(book: Book) {
    console.log(book);
  }

  return (
    <>
    <div className="mb-5">
      <BooksFormModal fetchBooks={fetchBooks} categories={categories}  book={null} />
              <button
          onClick={() => setOpenCategoryModal(true)}
          className="rounded bg-green-600 px-4 py-2 text-white"
        >
          Yeni Kategori Ekle
        </button>
      </div>
            <CategoriesFormModal
        open={openCategoryModal}
        onClose={() => setOpenCategoryModal(false)}
        fetchCategories={fetchCategories}
      />
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Id</TableHeadCell>
          
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Author</TableHeadCell>
            <TableHeadCell>Category</TableHeadCell>
            <TableHeadCell>Options</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {books.map((s) => (
            <BooksRow
              key={s.id}
              fetchBooks={fetchBooks}
              book={s}
              handleClick={handleClick}
            />
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default BooksTable;