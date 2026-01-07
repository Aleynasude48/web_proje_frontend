import {
  Button,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  TextInput,
} from "flowbite-react";
import { useState } from "react";
import { isDigit, showErrors } from "../../helper/helper";
import type { Student } from "../../types/Student";
import { FaEdit, FaPlus } from "react-icons/fa";
import { api } from "../../helper/api";
import { toast } from "sonner";

interface Props {
  fetchStudents: () => void;
  student: Student | null;
}

export const StudentFormModal = ({ fetchStudents, student }: Props) => {
  const [show, setShow] = useState(false);
  const [studentNo, setStudentNo] = useState(
    student == null ? "" : student.studentNo
  );
  const [name, setName] = useState(student ? student.name : "");
  const [grade, setGrade] = useState(student ? student.grade.toString() : "");

  function handleSave() {
    let body = { studentNo, name, grade: +grade };
    if (student) {
      api
        .request({
          url: "students/" + student.id,
          method: "patch",
          data: body,
        })
        .then(() => {
          fetchStudents();
          toast.success("Student updated successfuly");
          setShow(false);
        })
        .catch((error) => showErrors(error));
    } else {
      api
        .request({ url: "students", method: "post", data: body })
        .then(() => {
          fetchStudents();
          toast.success("Student added successfuly");
          setStudentNo("");
          setName("");
          setGrade("");
          setShow(false);
        })
        .catch((error) => showErrors(error));
    }
  }

  function getButton() {
    if (student == null)
      return (
        <Button className=" ml-auto mb-2" onClick={() => setShow(true)}>
          <FaPlus /> Add New Student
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
          <h3>{student == null ? "Add New Student" : "Update Student"}</h3>
        </ModalHeader>
        <ModalBody>
          <div className="space-y-6">
            <div>
              <div className="mb-2 block">
                <Label htmlFor="studentNo">Student No</Label>
              </div>
              <TextInput
                id="studentNo"
                value={studentNo}
                onChange={(e) => setStudentNo(e.target.value)}
              />
            </div>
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
                <Label htmlFor="grade">Grade</Label>
              </div>
              <TextInput
                id="grade"
                value={grade}
                onChange={(e) => {
                  if (isDigit(e.target.value)) setGrade(e.target.value);
                }}
              />
            </div>
            <div className="w-full">
              <Button onClick={handleSave}>Save</Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};
