import type {Category} from "./Category"

export type Book = {
  id: number;
  title: string;
  author: string;
  category: Category | null;
};