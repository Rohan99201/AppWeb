import React, { useEffect } from "react";
import { logEvent, hashUserId } from "../utils/analytics";

export default function ProductDetail({ navigate, user, product }) {
  const userId = user?.id || hashUserId("guest");

  useEffect(() => {
    if (!window.hasFiredProductDetail) {
      // Custom screen view
      logEvent("custom_screen_view", {
        screen_name: "ProductDetail",
        page_name: "Product Detail Page",
        page_type: "screen",
        user_id: userId,
        login_status: user?.isLoggedIn ? "logged_in" : "guest",
      });

      // View item event
      logEvent("view_item", {
        screen_name: "ProductDetail",
        page_name: "Product Detail Page",
        user_id: userId,
        login_status: user?.isLoggedIn ? "logged_in" : "guest",
        items: [{
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
        }],
      });

      window.hasFiredProductDetail = true;
    }
  }, [product, userId, user?.isLoggedIn]);

  const handleBuyNow = () => {
    // Only navigate to PurchasePage, do NOT fire purchase event here
    navigate("PurchasePage", { product });
  };

  return (
    <div style={{ textAlign: "center", marginTop: 30 }}>
      <h1>{product.name}</h1>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: 200, height: 200, objectFit: "cover", marginBottom: 20 }}
      />
      <p>Category: {product.category}</p>
      <p>Price: ${product.price}</p>
      <button
        onClick={handleBuyNow}
        style={{
          padding: "10px 20px",
          backgroundColor: "green",
          color: "#fff",
          border: "none",
          borderRadius: 5,
          marginTop: 10,
        }}
      >
        Buy Now
      </button>
      <br /><br />
      <button
        onClick={() => navigate("HomePage")}
        style={{ padding: "8px 16px" }}
      >
        Back to Home
      </button>
    </div>
  );
}
