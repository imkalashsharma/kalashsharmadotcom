// import pages
import { Navbar } from "./Navbar";
import type { ReactNode } from "react";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="layout w-full md:w-5/6 lg:w-4/6 py-5 px-3 md:px-2">
      <div className="layout__navbar mb-8">
        <Navbar />
      </div>

      <div className="layout__pages">{children}</div>
    </div>
  );
};
