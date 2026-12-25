import { BrowserRouter, Route, Routes } from "react-router";
import { Layout } from "@/components/Layout";
import { Footer } from "@/components/Footer";

// import pages
import { Home } from "@/pages/Home";
import { Builds } from "@/pages/Builds";
import { Writings } from "@/pages/Writings";
import { Page404 } from "@/pages/Page404";
import ScrollToTop from "./ScrollToTop";

export const App = () => {
  return (
    <div className="app min-h-screen">
      <div className="app__layout flex flex-col items-center justify-center">
        <BrowserRouter>
          <Layout>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/builds" element={<Builds />} />
              <Route path="/writings" element={<Writings />} />
              <Route path="*" element={<Page404 />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </div>

      <div className="app_footer">
        <Footer />
      </div>
    </div>
  );
};
