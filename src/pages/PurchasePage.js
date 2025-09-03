import React, { useEffect } from "react";
import { logEvent, hashUserId } from "../utils/analytics";

export default function PurchasePage({ navigate, user, product }) {
  const userId = user?.id || hashUserId("guest");
  const transactionId = `TXN-${Date.now()}`;

  useEffect(() => {
    if (!window.hasFiredPurchasePage) {
      logEvent("custom_screen_view", {
        screen_name: "PurchasePage",
        page_name: "Purchase Confirmation Page",
        page_type: "screen",
        user_id: userId,
        login_status: user?.isLoggedIn ? "logged_in" : "guest",
      });

      logEvent("purchase", {
        screen_name: "PurchasePage",
        page_name: "Purchase Confirmation Page",
        user_id: userId,
        login_status: user?.isLoggedIn ? "logged_in" : "guest",
        items: [{
          item_id: product.id,
          item_name: product.name,
          item_category: product.category,
          price: product.price,
        }],
        transaction_id: transactionId,
        value: product.price,
        currency: "USD",
      });

      window.hasFiredPurchasePage = true;
    }
  }, [product, userId, user?.isLoggedIn]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: 30,
      backgroundColor: "#f8f8f8",
      textAlign: "center"
    }}>
      <h1 style={{ color: "green", marginBottom: 20 }}>Thank you for your purchase!</h1>
      <img src={product.image} alt={product.name} style={{ width: 200, height: 200, objectFit: "cover", marginBottom: 20 }} />
      <p style={{ fontSize: 18, marginBottom: 5 }}>Product: <b>{product.name}</b></p>
      <p style={{ fontSize: 16, marginBottom: 5 }}>Category: {product.category}</p>
      <p style={{ fontSize: 16, marginBottom: 5 }}>Price: ${product.price}</p>
      <p style={{ fontSize: 16, marginBottom: 20 }}>Transaction ID: <b>{transactionId}</b></p>

      <button
        onClick={() => navigate("HomePage")}
        style={{
          padding: "12px 24px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          fontSize: 16
        }}
      >
        Back to Home
      </button>
    </div>
  );
}
