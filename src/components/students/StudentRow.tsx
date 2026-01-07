import {
  Button,
  Modal,
  ModalBody,
  ModalHeader,
  TableCell,
  TableRow,
} from "flowbite-react";
import type { Student } from "../../types/Student";
import { StudentFormModal } from "./StudentFormModal";
import { FaTrash } from "react-icons/fa";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { useState } from "react";
import { api } from "../../helper/api";
import { toast } from "sonner";

interface Props {
  fetchStudents: () => void;
  student: Student;
  handleClick: (student: Student) => void;
}

export const StudentRow = ({ fetchStudents, student, handleClick }: Props) => {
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
              Are you sure you want to delete this student?
            </h3>
            <div className="flex justify-center gap-4">
              <Button
                color="red"
                onClick={() => {
                  api
                    .request({
                      url: "students/" + student.id,
                      method: "delete",
                    })
                    .then(() => {
                      fetchStudents();
                      setShowDelete(false);
                      toast.success("Student deleted successfuly");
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

      <TableRow key={student.id} onClick={() => handleClick(student)}>
        <TableCell>{student.id}</TableCell>
        <TableCell>{student.studentNo}</TableCell>
        <TableCell>{student.name}</TableCell>
        <TableCell>{student.grade}</TableCell>
        <TableCell>
          <div className="flex">
            <StudentFormModal fetchStudents={fetchStudents} student={student} />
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
