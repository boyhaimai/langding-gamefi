import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    // Chỉ cuộn lên đầu trang khi chuyển từ trang chủ sang bài viết
    // Không cuộn khi quay lại trang chủ
    if (prevPathnameRef.current === "/" && pathname !== "/") {
      window.scrollTo(0, 0);
    } else if (prevPathnameRef.current !== "/" && pathname !== "/") {
      // Cuộn lên đầu khi chuyển giữa các bài viết
      window.scrollTo(0, 0);
    }
    // Không làm gì khi quay về trang chủ (pathname === "/")
    
    prevPathnameRef.current = pathname;
  }, [pathname]);

  return null;
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;
