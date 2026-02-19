import { useEffect } from "react";
import { useRouter } from "next/router";

export default function useRequireAuth() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/");
      return;
    }

    try {
      const base64 = token.split(".")[1];
      const payload = JSON.parse(atob(base64));

      if (!payload || !payload.username) {
        router.replace("/");
      }
    } catch {
      router.replace("/");
    }
  }, []);
}
