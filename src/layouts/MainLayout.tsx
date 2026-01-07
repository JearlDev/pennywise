import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NavBar from "../components/Navbar";
import SideBar from "../components/Sidebar";

export default function MainLayout() {
  return (
    <>
      <NavBar />
      <div className="flex relative h-[calc(100dvh-81px)] overflow-hidden">
        <SideBar />
        <div className="h-full flex-1 overflow-auto bg-primary">
          <Outlet />
        </div>
      </div>

      <ToastContainer />
    </>
  );
}
