import React, { useEffect, useState } from "react";
import ProductGrid from "./components/ProductGrid";
import TopDeals from "./components/TopDeals";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <div className="banner">
        <div className="container">
          <div className="title">FAIR-FOOD</div>
          <p className="subtitle">Gute Produkte. Ehrliche Preise. Lokal & fair.</p>

          <div style={{ textAlign: "center", marginTop: 16 }}>
            <button className="cta" type="button" onClick={() => document.getElementById("grid")?.scrollIntoView({ behavior: "smooth" })}>
              Zu den Angeboten
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Top Deals ÜBER Detailsuche */}
      <TopDeals products={products} />

      {/* Detailsuche + Filter + Grid */}
      <ProductGrid products={products} />
    </>
  );
}

export default App;
