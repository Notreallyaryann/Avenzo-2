// src/app/page.tsx
import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";

export default async function HomePage() {
  // Get the current session on the server
  const session = await getServerSession();

  if (!session) {
    // User not logged in → redirect to login page
    redirect("/auth/login");
  }

  // User logged in → redirect to products page
  redirect("/products");
}

