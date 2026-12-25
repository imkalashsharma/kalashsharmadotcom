// import pages
import { Navbar } from "./Navbar";
import type { ReactNode } from "react";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="layout bg-amber-400 w-full md:w-4/6 py-5">
      <div className="layout__navbar mb-10">
        <Navbar />
      </div>

      <div className="layout__pages">{children}</div>
    </div>
  );
};
