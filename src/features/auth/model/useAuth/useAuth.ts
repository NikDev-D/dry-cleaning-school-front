import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export function useAuth() {
  const [isAuth, setIsAuth] = useState(localStorage.getItem("auth") === "true");

  const location = useLocation();

  useEffect(() => {
    setIsAuth(localStorage.getItem("auth") === "true");
  }, [location.pathname]);

  return { isAuth };
}
