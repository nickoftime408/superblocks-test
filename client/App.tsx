import { Outlet } from "react-router";

import { App as AppProvider } from "@superblocksteam/library";

import { Toaster } from "./components/common/sonner";
import Sidebar from "./components/Sidebar";

export default function AppComponent() {
  return (
    <>
      {/* Do not remove the AppProvider */}
      <AppProvider className="h-full w-full">
        <div className="flex h-full w-full">
          <Sidebar />
          <div className="flex-1 overflow-auto">
            <Outlet />
          </div>
        </div>
      </AppProvider>
      <Toaster />
    </>
  );
}
