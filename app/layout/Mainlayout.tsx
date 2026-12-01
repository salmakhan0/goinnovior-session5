// @ts-nocheck
import { Outlet } from "react-router";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#F7F6F2]">

      <Navbar />

      <main className="px-4 sm:px-6 lg:px-8 pb-8">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}