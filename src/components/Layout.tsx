// import pages
import { Navbar } from "./Navbar";
import type { ReactNode } from "react";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="layout">
      <div className="layout__navbar">
        <Navbar />
      </div>

      <div className="layout__pages">{children}</div>
    </div>
  );
};
