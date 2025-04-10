import { Outlet } from "react-router";
import { NavigationBar } from "../NavigationBar";
import { Footer } from "../Footer";

export function Layout() {
  return (
    <>
      <NavigationBar />
      <div className="flex-col place-self-center pt-11 text-center">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
