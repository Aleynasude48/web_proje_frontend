import { Modal, Button, TextInput , ModalHeader, ModalBody,ModalFooter} from "flowbite-react";
import { useState } from "react";
import { api } from "../helper/api";
import { toast } from "sonner";
type Props = {
  open: boolean;
  onClose: () => void;
  fetchCategories: () => void;
};

export const CategoriesFormModal = ({ open, onClose,fetchCategories }: Props) => {
  const [name, setName] = useState("");

  async function handleSave() {
    await api.post("categories", { name });
    toast.success("category added successfuly");
    fetchCategories();
    setName("");
    onClose();
  }




  return (
    
    <Modal show={open} onClose={onClose}>
      <ModalHeader>Yeni Kategori Ekle</ModalHeader>
      <ModalBody>
        <TextInput
          placeholder="Kategori adı"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </ModalBody>
      <ModalFooter>
        <Button onClick={handleSave}>Kaydet</Button>
        <Button color="gray" onClick={onClose}>
          İptal
        </Button>
      </ModalFooter>
    </Modal>
  );
};
