import {
  Button,
  Select,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  TextInput,
} from "flowbite-react";
import { useState,useEffect } from "react";
import {  showErrors } from "../helper/helper";
import type { Book } from "../types/Book";
import { FaEdit, FaPlus } from "react-icons/fa";
import { api } from "../helper/api";
import { toast } from "sonner";
import type {Category} from "../types/Category";
interface Props {
  fetchBooks: () => void;
  book: Book | null;
  categories: Category[];
}

export const BooksFormModal = ({ fetchBooks, book }: Props) => {
  const [show, setShow] = useState(false);
  const [name, setName] = useState(book ? book.title : "");
  const [author, setauthor] = useState(book ? book.author : "");
  const [category, setcategory] = useState(book == null ? "" : book.category?.id);
  const [categories, setCategories] = useState<Category[]>([]);

function fetchCategories() {
  api.get("categories").then((res) => setCategories(res.data));
}

useEffect(() => {
  fetchBooks();
  fetchCategories();
}, []);





  function handleSave() {
    let body = { title:name,author: author ,categoryId: Number(category)};

     const token = localStorage.getItem("token");
     const headers = token
    ? { Authorization: `Bearer ${token}` }
    : {}; // token yoksa boş, ama 401 alırsın
    if (book) {
      api
        .request({
          url: "books/" + book.id,
          method: "patch",
          data: body,
          headers,
        })
        .then(() => {
          fetchBooks();
          toast.success("Book updated successfuly");
          setShow(false);
        })
        .catch((error) => showErrors(error));
    } else {
      api
        .request({ url: "books", method: "post", data: body,headers ,})
        .then(() => {
          fetchBooks();
          toast.success("Book added successfuly");
          
          setName("");
          setauthor("");
          setShow(false);
        })
        .catch((error) => showErrors(error));
    }
  }

  function getButton() {
    if (book == null)
      return (
        <Button className=" ml-auto mb-2" onClick={() => setShow(true)}>
          <FaPlus /> Add New Book
        </Button>
      );
    return (
      <Button size="xs" color="green" onClick={() => setShow(true)}>
        <FaEdit />
      </Button>
    );
  }

  return (
    <>
      <div className="flex">{getButton()}</div>
      <Modal show={show} size="md" onClose={() => setShow(false)} popup>
        <ModalHeader>
          <h3>{book == null ? "Add New Book" : "Update Book"}</h3>
        </ModalHeader>
        <ModalBody>
          <div className="space-y-6">

            <div>
              <div className="mb-2 block">
                <Label htmlFor="name">Name</Label>
              </div>
              <TextInput
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="grade">Author</Label>
              </div>
              <TextInput
                id="author"
                value={author}
                onChange={(e) => {
                  setauthor(e.target.value)
                }}
              />
            </div>
           <Select
  id="category"
  value={category}          // state
  onChange={(e) => setcategory(e.target.value)}
  required
>
  <option value="">Seçiniz</option>
    {categories.map((cat) => (
    <option key={cat.id} value={cat.id}>
      {cat.name}
    </option>
  ))}


</Select>
            <div className="w-full">
              <Button onClick={handleSave}>Save</Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};