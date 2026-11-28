import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <main>
        {/* home.tsx er content ekhane ashbe */}
        <Outlet />
      </main>
      <Footer />
    </>
  );
}