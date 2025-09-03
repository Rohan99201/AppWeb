import React, { useEffect } from "react";
import { logEvent, hashUserId } from "../utils/analytics";

// Local product images
import product1 from "../assets/images/product1.jpg";
import product2 from "../assets/images/product2.jpg";
import product3 from "../assets/images/product3.jpg";
import product4 from "../assets/images/product4.jpg";
import product5 from "../assets/images/product5.jpg";
import product6 from "../assets/images/product6.jpg";
import product7 from "../assets/images/product7.jpg";
import product8 from "../assets/images/product8.jpg";
import product9 from "../assets/images/product9.jpg";
import product10 from "../assets/images/product10.jpg";

const products = [
  { id:"P1", name:"Red Shirt", category:"Apparel", price:29.99, image: product1 },
  { id:"P2", name:"Blue Jeans", category:"Apparel", price:59.99, image: product2 },
  { id:"P3", name:"White Sneakers", category:"Footwear", price:79.99, image: product3 },
  { id:"P4", name:"Black Hat", category:"Accessories", price:19.99, image: product4 },
  { id:"P5", name:"Leather Belt", category:"Accessories", price:25.99, image: product5 },
  { id:"P6", name:"Green T-Shirt", category:"Apparel", price:22.99, image: product6 },
  { id:"P7", name:"Running Shoes", category:"Footwear", price:89.99, image: product7 },
  { id:"P8", name:"Blue Cap", category:"Accessories", price:15.99, image: product8 },
  { id:"P9", name:"Jeans Jacket", category:"Apparel", price:120.00, image: product9 },
  { id:"P10", name:"Sunglasses", category:"Accessories", price:49.99, image: product10 },
];

export default function HomePage({ navigate, user }) {
  const userId = user?.id || hashUserId("guest");

  useEffect(() => {
    if (!window.hasFiredHomePage) {
      // Custom screen view
      logEvent("custom_screen_view", {
        screen_name: "HomePage",
        page_name: "Home Page",
        page_type: "screen",
        user_id: userId,
        login_status: user?.isLoggedIn ? "logged_in" : "guest",
      });

      // View item list
      logEvent("view_item_list", {
        page_name: "Home Page",
        screen_name: "HomePage",
        page_type: "listing",
        user_id: userId,
        login_status: user?.isLoggedIn ? "logged_in" : "guest",
        items: products.map(p => ({
          item_id: p.id,
          item_name: p.name,
          item_category: p.category,
          price: p.price,
        })),
      });

      window.hasFiredHomePage = true;
    }
  }, [userId, user?.isLoggedIn]);

  const handleSelect = (item) => {
    logEvent("select_item", {
      screen_name: "HomePage",
      page_name: "Home Page",
      user_id: userId,
      login_status: user?.isLoggedIn ? "logged_in" : "guest",
      items: [{ item_id: item.id, item_name: item.name, price: item.price }],
    });
    navigate("ProductDetail", { product: item });
  };

  const handleLogout = () => {
    logEvent("logout", {
      screen_name: "HomePage",
      page_name: "Home Page",
      page_type: "logout",
      user_id: userId,
      login_status: "logged_out",
    });
    navigate("LoginPage");
  };

  return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <h1>Home Page</h1>
      <button onClick={handleLogout} style={{ marginBottom: 20, padding: "10px 20px", backgroundColor: "red", color: "#fff", border: "none", borderRadius: 5 }}>
        Logout
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {products.map(item => (
          <div
            key={item.id}
            style={{
              border:"1px solid #ccc",
              borderRadius:10,
              padding:10,
              margin:5,
              width:150,
              textAlign:"center",
              cursor:"pointer",
              boxShadow:"0 2px 4px rgba(0,0,0,0.2)"
            }}
            onClick={() => handleSelect(item)}
          >
            <img src={item.image} alt={item.name} style={{ width:100, height:100, objectFit:"cover", marginBottom:5 }} />
            <div style={{ fontWeight:"bold" }}>{item.name}</div>
            <div>${item.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
