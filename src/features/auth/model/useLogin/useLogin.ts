import { useState } from "react";

export function useLogin() {
  const [error, setError] = useState("");

  async function login(data: { email: string; phone: string }) {
    setError("");

    // очищаем номер от скобок, плюсов, пробелов, дефисов
    const cleanPhone = data.phone.replace(/\D/g, "");

    const res = await fetch("http://localhost:4000/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.email,
        phone: cleanPhone,
      }),
    });

    const result = await res.json();

    if (!res.ok) {
      setError(result.error || "Ошибка авторизации");
      return false;
    }

    localStorage.setItem("auth", "true");
    return true;
  }

  return { login, error };
}
