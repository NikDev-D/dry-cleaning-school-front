import { Outlet } from "react-router-dom";
import { Sidebar } from "../../../widgets/sidebar";

export function ProtectedLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <section className="flex-1 p-2">
        <Outlet />
      </section>
    </div>
  );
}
