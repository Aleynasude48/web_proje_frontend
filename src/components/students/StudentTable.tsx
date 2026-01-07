import {
  Table,
  TableBody,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import type { Student } from "../../types/Student";
import { useEffect, useState } from "react";
import { api } from "../../helper/api";
import { StudentFormModal } from "./StudentFormModal";
import { StudentRow } from "./StudentRow";

const StudentTable = () => {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, studentNo: "123124123", name: "Andrew", grade: 65 },
    { id: 2, studentNo: "12432123", name: "Maria", grade: 87 },
  ]);

  function fetchStudents() {
    api.get("students").then((res) => setStudents(res.data));
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  function handleClick(student: Student) {
    console.log(student);
  }

  return (
    <>
      <StudentFormModal fetchStudents={fetchStudents} student={null} />
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Id</TableHeadCell>
            <TableHeadCell>Student No</TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Grade</TableHeadCell>
            <TableHeadCell>Options</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map((s) => (
            <StudentRow
              key={s.id}
              fetchStudents={fetchStudents}
              student={s}
              handleClick={handleClick}
            />
          ))}
        </TableBody>
      </Table>
    </>
  );
};

export default StudentTable;
