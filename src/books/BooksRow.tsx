import {
  Button,
  Modal,
  ModalBody,
  ModalHeader,
  TableCell,
  TableRow,
} from "flowbite-react";
import type { Book } from "../types/Book";
import { BooksFormModal } from "./BooksFormModal";
import { FaTrash } from "react-icons/fa";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { useState } from "react";
import { api } from "../helper/api";
import { toast } from "sonner";

interface Props {
  fetchBooks: () => void;
  book: Book;
  handleClick: (book: Book) => void;
}

export const BooksRow = ({ fetchBooks, book, handleClick }: Props) => {
  const [showDelete, setShowDelete] = useState(false);
  return (
    <>
      <Modal
        show={showDelete}
        size="md"
        onClose={() => setShowDelete(false)}
        popup
      >
        <ModalHeader />
        <ModalBody>
          <div className="text-center">
            <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              Are you sure you want to delete this book?
            </h3>
            <div className="flex justify-center gap-4">
              <Button
                color="red"
                onClick={() => {
                  api
                    .request({
                      url: "books/" + book.id,
                      method: "delete",
                    })
                    .then(() => {
                      fetchBooks();
                      setShowDelete(false);
                      toast.success("Book deleted successfuly");
                    })
                    .catch(() => toast.error("Something went wrong"));
                }}
              >
                Yes, I'm sure
              </Button>
              <Button color="alternative" onClick={() => setShowDelete(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>

      <TableRow key={book.id} onClick={() => handleClick(book)}>
        <TableCell>{book.id}</TableCell>
        {/* <TableCell>{student.studentNo}</TableCell> */}
        <TableCell>{book.title}</TableCell>
        <TableCell>{book.author}</TableCell>
        <TableCell>{book.category?.name}</TableCell>
        <TableCell>
          <div className="flex">
            <BooksFormModal fetchBooks={fetchBooks} book={book} />
            <Button
              className="ml-2"
              size="xs"
              color="red"
              onClick={() => setShowDelete(true)}
            >
              <FaTrash />
            </Button>
          </div>
        </TableCell>
      </TableRow>
    </>
  );
};