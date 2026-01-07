import {
  createContext,
  useContext,
  useState,
  useEffect,
  type Dispatch,
  type ReactNode,
} from "react";
import Cookies from "universal-cookie";
import { setToken ,api} from "../../helper/api";
import type { Book } from "../../types/Book";
export type LoggedInUser = {
  id: number;
  username: string;
  role: string;
  accessToken: string;
  books?: Book[];
};

export type LoggedInUserContextType = {
  loggedInUser: LoggedInUser | null;
  setLoggedInUser: Dispatch<React.SetStateAction<LoggedInUser | null>>;
};

const LoggedInUserContext = createContext<LoggedInUserContextType | null>(null);

interface Props {
  children: ReactNode;
}

export const LoggedInUserContextProvider = ({ children }: Props) => {
  let initialLoggedInUser: LoggedInUser | null = null;

  const cookies = new Cookies();
  const loggedInUserString = cookies.get("loggedInUser");
  if (loggedInUserString !== undefined) {
    initialLoggedInUser = JSON.parse(JSON.stringify(loggedInUserString));
    setToken(initialLoggedInUser!.accessToken);
  }

  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(
    initialLoggedInUser
  );
   useEffect(() => {
    if (loggedInUser?.accessToken) {
      setToken(loggedInUser.accessToken);
    }
  }, [loggedInUser?.accessToken]);

  // 🔹 Backend'den /me ile kullanıcı ve kitaplarını çek
  useEffect(() => {
    const fetchLoggedInUser = async () => {
      if (!loggedInUser?.accessToken) return;
      try {
        const res = await api.get("/me"); // backend /me endpoint
        setLoggedInUser(res.data); // res.data.books array'i burada olacak
      } catch (err) {
        console.error("Kullanıcı bilgisi çekilemedi:", err);
      }
    };

    fetchLoggedInUser();
  }, [loggedInUser?.accessToken]) 

  return (
    <LoggedInUserContext.Provider value={{ loggedInUser, setLoggedInUser }}>
      {children}
    </LoggedInUserContext.Provider>
  );
};

export default LoggedInUserContextProvider;

export function useLoggedInUsersContext() {
  const context = useContext(LoggedInUserContext);
  if (!context)
    throw Error(
      "useLoggedInUserContext must be within LoggedInUserContextProvider"
    );
  return context;
}
