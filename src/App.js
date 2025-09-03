import React, { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import ProductDetail from "./pages/ProductDetail";
import PurchasePage from "./pages/PurchasePage";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("LoginPage");
  const [pageProps, setPageProps] = useState({});

  const navigate = (pageName, props = {}) => {
    setPage(pageName);
    setPageProps(props);
  };

  const pages = {
    LoginPage: <LoginPage navigate={navigate} setUser={setUser} />,
    HomePage: <HomePage navigate={navigate} user={user} />,
    ProductDetail: <ProductDetail navigate={navigate} user={user} {...pageProps} />,
    PurchasePage: <PurchasePage navigate={navigate} user={user} {...pageProps} />,
  };

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: 20 }}>
      {pages[page]}
    </div>
  );
}
