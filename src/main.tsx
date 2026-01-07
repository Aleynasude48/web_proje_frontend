import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { Toaster } from "sonner";
import { createBrowserRouter, RouterProvider
   } from "react-router-dom";
import LoggedInUserContextProvider from "./components/auth/LoggedInUserContext.tsx";
import Login from "./components/auth/Login.tsx";
import Register from "./components/auth/Register.tsx";
import AnonymousLayout from "./components/layouts/AnonymousLayout.tsx";
import AuthenticationLayout from "./components/layouts/AuthenticationLayout.tsx";
import Homepage from "./components/homepage/Homepage.tsx";
import AdminLayout from "./components/layouts/AdminLayout.tsx";
import BookList from "./components/auth/BookList.tsx";
import BookLibrary from "./components/auth/BookLibrary.tsx";
import BooksTable from "../src/books/BooksTable.tsx";
import NotFound from "./components/errors/NotFound.tsx";
const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <NotFound />,
    children: [
      {
        element: <AnonymousLayout />,
        children: [
          { path: "login", element: <Login /> },
          { path: "register", element: <Register /> },
        ],
      },
      {
        element: <AuthenticationLayout />,
        children: [
          { index: true, element: <Homepage /> },
          { path: "books", element: <BookList /> },
          { path: "my-library", element: <BookLibrary /> },
          {
            path: "admin",
            element: <AdminLayout />,
            children: [
              { path: "books", element: <BooksTable /> },
            ],
          },
        ],
      },
    ],
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LoggedInUserContextProvider>
      <Toaster richColors position="top-center" />
      <RouterProvider router={router} />
    </LoggedInUserContextProvider>
  </StrictMode>
);


