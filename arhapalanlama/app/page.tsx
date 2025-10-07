"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LayoutApp from "./components/LayoutApp";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
    }
  }, [router]);

  const user = localStorage.getItem("user");
  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <LayoutApp>
      <div>Dashboard Content</div>
    </LayoutApp>
  );
}
