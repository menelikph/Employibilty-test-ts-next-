import { redirect } from "next/navigation";

// Root page component
// Automatically redirects users to the /home route

export default function Page() {
  // Perform a client-side redirect to the Home page
  redirect("/home");
}
