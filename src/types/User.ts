import type {Book} from "./Book"
export type User = {
  id: number;

  
  username: string;

  
  password: string;

  
  role: string;

  book:Book | null;
};