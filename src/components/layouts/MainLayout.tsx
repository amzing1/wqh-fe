import { Outlet } from "react-router";
import PageRootHeader from "../business/header";
import PageRootAside from "../business/aside";

const MainLayout = () => {
  return (
    <>
      <PageRootHeader />
      <div className="h-[calc(100vh-40px)] flex">
        <PageRootAside />
        <div className="flex-1 h-full overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default MainLayout;
