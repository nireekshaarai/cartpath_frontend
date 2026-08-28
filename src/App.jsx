

// // import { Routes, Route } from "react-router-dom";
// // import { useState, useEffect } from "react";
// // import axios from "axios";

// // import Navbar from "./components/Navbar";
// // import ProductCard from "./components/ProductCard";

// // import Login from "./pages/Login";
// // import Signup from "./pages/Signup";
// // import Cart from "./pages/Cart";
// // import Favorites from "./pages/Favorites";
// // import Orders from "./pages/Orders";

// // import { useAuth } from "./context/AuthContext";

// // const API = import.meta.env.VITE_API_URL;

// // function Home() {
// //   const { user } = useAuth();

// //   const [products, setProducts] = useState([]);
// //   const [selected, setSelected] = useState(null);
// //   const [recs, setRecs] = useState([]);
// //   const [favoriteNames, setFavoriteNames] = useState([]);

// //   // Search
// //   const [searchText, setSearchText] = useState("");

// //   // Category
// //   const [selectedCategory, setSelectedCategory] = useState("All");

// //   const authHeaders = () => ({
// //     headers: {
// //       Authorization: `Bearer ${user?.token}`,
// //     },
// //   });

// //   // Load products
// //   const loadProducts = async () => {
// //     try {
// //       const res = await axios.get(`${API}/products`);
// //       setProducts(res.data);
// //     } catch (error) {
// //       console.error("Error loading products:", error);
// //     }
// //   };

// //   // Load favorites
// //   const loadFavorites = async () => {
// //     if (!user) {
// //       setFavoriteNames([]);
// //       return;
// //     }

// //     try {
// //       const res = await axios.get(
// //         `${API}/favorites`,
// //         authHeaders()
// //       );

// //       setFavoriteNames(
// //         res.data.map((f) => f.name)
// //       );
// //     } catch (error) {
// //       console.error("Error loading favorites:", error);
// //     }
// //   };

// //   // Load products when page loads
// //   useEffect(() => {
// //     loadProducts();
// //   }, []);

// //   // Load favorites when user changes
// //   useEffect(() => {
// //     loadFavorites();
// //   }, [user]);

// //   // Select product
// //   const selectProduct = async (name) => {
// //     setSelected(name);

// //     try {
// //       const res = await axios.get(
// //         `${API}/recommendations/${encodeURIComponent(name)}`
// //       );

// //       setRecs(res.data);
// //     } catch (error) {
// //       console.error(
// //         "Error loading recommendations:",
// //         error
// //       );

// //       setRecs([]);
// //     }
// //   };

// //   // Get unique categories
// //   const categories = [
// //     "All",
// //     ...new Set(
// //       products
// //         .map((product) => product.category)
// //         .filter(Boolean)
// //     ),
// //   ];

// //   // Filter products by search and category
// //   const filteredProducts = products.filter((product) => {
// //     const matchesSearch = product.name
// //       .toLowerCase()
// //       .includes(searchText.toLowerCase());

// //     const matchesCategory =
// //       selectedCategory === "All" ||
// //       product.category === selectedCategory;

// //     return matchesSearch && matchesCategory;
// //   });

// //   return (
// //     <div className="page-padding">

// //       <h3>Products</h3>

// //       <div className="filters">

// //         {/* Search */}
// //         <input
// //           type="text"
// //           placeholder="Search products..."
// //           value={searchText}
// //           onChange={(e) => setSearchText(e.target.value)}
// //           className="search-input"
// //         />

// //         {/* Category */}
// //         <select
// //           value={selectedCategory}
// //           onChange={(e) =>
// //             setSelectedCategory(e.target.value)
// //           }
// //           className="category-select"
// //         >
// //           {categories.map((category) => (
// //             <option
// //               key={category}
// //               value={category}
// //             >
// //               {category}
// //             </option>
// //           ))}
// //         </select>

// //       </div>

// //       {/* Products */}
// //       <div className="product-grid">

// //         {filteredProducts.map((p) => (
// //           <ProductCard
// //             key={p.name}
// //             product={p}
// //             onSelect={selectProduct}
// //             isFavorited={favoriteNames.includes(p.name)}
// //             onFavoriteChange={loadFavorites}
// //           />
// //         ))}

// //       </div>

// //       {/* No results */}
// //       {filteredProducts.length === 0 && (
// //         <p className="no-results">
// //           No products found.
// //         </p>
// //       )}

// //       {/* Recommendations */}
// //       {selected && (
// //         <div className="recs">

// //           <h3>
// //             Customers who bought "{selected}" also bought:
// //           </h3>

// //           {recs.length === 0 && (
// //             <p>
// //               No related purchases found.
// //             </p>
// //           )}

// //           {recs.map((r) => (
// //             <div
// //               key={r.name}
// //               className="rec-item"
// //             >
// //               {r.name} — {r.score} shared customers
// //             </div>
// //           ))}

// //         </div>
// //       )}

// //     </div>
// //   );
// // }

// // function App() {
// //   return (
// //     <>
// //       <Navbar />

// //       <Routes>

// //         <Route
// //           path="/"
// //           element={<Home />}
// //         />

// //         <Route
// //           path="/login"
// //           element={<Login />}
// //         />

// //         <Route
// //           path="/signup"
// //           element={<Signup />}
// //         />

// //         <Route
// //           path="/cart"
// //           element={<Cart />}
// //         />

// //         <Route
// //           path="/favorites"
// //           element={<Favorites />}
// //         />

// //         <Route
// //           path="/orders"
// //           element={<Orders />}
// //         />

// //       </Routes>
// //     </>
// //   );
// // }

// // export default App;

// import { Routes, Route } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";

// import Navbar from "./components/Navbar";
// import ProductCard from "./components/ProductCard";

// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Cart from "./pages/Cart";
// import Favorites from "./pages/Favorites";
// import Orders from "./pages/Orders";

// import { useAuth } from "./context/AuthContext";

// const API = import.meta.env.VITE_API_URL;

// function Home() {
//   const { user } = useAuth();

//   const [products, setProducts] = useState([]);
//   const [selected, setSelected] = useState(null);
//   const [recs, setRecs] = useState([]);
//   const [favoriteNames, setFavoriteNames] = useState([]);

//   // Search
//   const [searchText, setSearchText] = useState("");

//   // Category
//   const [selectedCategory, setSelectedCategory] = useState("All");

//   const authHeaders = () => ({
//     headers: {
//       Authorization: `Bearer ${user?.token}`,
//     },
//   });

//   // Load products
//   const loadProducts = async () => {
//     try {
//       const res = await axios.get(`${API}/products`);
//       setProducts(res.data);
//     } catch (error) {
//       console.error("Error loading products:", error);
//     }
//   };

//   // Load favorites
//   const loadFavorites = async () => {
//     if (!user) {
//       setFavoriteNames([]);
//       return;
//     }

//     try {
//       const res = await axios.get(`${API}/favorites`, authHeaders());

//       setFavoriteNames(res.data.map((f) => f.name));
//     } catch (error) {
//       console.error("Error loading favorites:", error);
//     }
//   };

//   // Load products when page loads
//   useEffect(() => {
//     loadProducts();
//   }, []);

//   // Load favorites when user changes
//   useEffect(() => {
//     loadFavorites();
//   }, [user]);

//   // Select product
//   const selectProduct = async (name) => {
//     setSelected(name);

//     try {
//       const res = await axios.get(
//         `${API}/recommendations/${encodeURIComponent(name)}`
//       );

//       setRecs(res.data);
//     } catch (error) {
//       console.error("Error loading recommendations:", error);

//       setRecs([]);
//     }
//   };

//   // Get unique categories
//   const categories = [
//     "All",
//     ...new Set(products.map((product) => product.category).filter(Boolean)),
//   ];

//   // Filter products by search and category
//   const filteredProducts = products.filter((product) => {
//     const matchesSearch = product.name
//       .toLowerCase()
//       .includes(searchText.toLowerCase());

//     const matchesCategory =
//       selectedCategory === "All" || product.category === selectedCategory;

//     return matchesSearch && matchesCategory;
//   });

//   const hasActiveFilters = searchText.trim() !== "" || selectedCategory !== "All";

//   const clearFilters = () => {
//     setSearchText("");
//     setSelectedCategory("All");
//   };

//   const categoryCount = Math.max(categories.length - 1, 0);

//   return (
//     <div className="page-padding">
//       {/* Header / control bar */}
//       <div className="catalog-header">
//         <p className="catalog-eyebrow">
//           {products.length} products &middot; {categoryCount} categories
//         </p>
//         <h1 className="catalog-title">Browse the catalog</h1>
//         <p className="catalog-subtitle">
//           Electronics, fitness, and kitchen essentials — cross-referenced by
//           what real customers buy together.
//         </p>

//         <div className="filters">
//           {/* Search */}
//           <div className="search-wrap">
//             <svg
//               className="search-icon"
//               viewBox="0 0 20 20"
//               fill="none"
//               aria-hidden="true"
//             >
//               <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.6" />
//               <line
//                 x1="13.6"
//                 y1="13.6"
//                 x2="18"
//                 y2="18"
//                 stroke="currentColor"
//                 strokeWidth="1.6"
//                 strokeLinecap="round"
//               />
//             </svg>
//             <input
//               type="text"
//               placeholder="Search products..."
//               value={searchText}
//               onChange={(e) => setSearchText(e.target.value)}
//               className="search-input"
//             />
//           </div>

//           {/* Category */}
//           <div className="select-wrap">
//             <select
//               value={selectedCategory}
//               onChange={(e) => setSelectedCategory(e.target.value)}
//               className="category-select"
//             >
//               {categories.map((category) => (
//                 <option key={category} value={category}>
//                   {category}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {hasActiveFilters && (
//             <button className="clear-filters-btn" onClick={clearFilters}>
//               Clear filters
//             </button>
//           )}
//         </div>

//         <p className="results-meta">
//           Showing {filteredProducts.length} of {products.length}
//         </p>
//       </div>

//       {/* Products */}
//       {filteredProducts.length > 0 ? (
//         <div className="product-grid">
//           {filteredProducts.map((p, i) => (
//             <div
//               className="product-card-enter"
//               key={p.name}
//               style={{ "--enter-delay": `${Math.min(i, 10) * 40}ms` }}
//             >
//               <ProductCard
//                 product={p}
//                 onSelect={selectProduct}
//                 isFavorited={favoriteNames.includes(p.name)}
//                 onFavoriteChange={loadFavorites}
//               />
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="empty-state">
//           <p className="empty-state-title">No matches in the catalog</p>
//           <p className="empty-state-text">
//             Try a different search term, or clear your filters to see
//             everything again.
//           </p>
//           {hasActiveFilters && (
//             <button className="clear-filters-btn" onClick={clearFilters}>
//               Clear filters
//             </button>
//           )}
//         </div>
//       )}

//       {/* Recommendations */}
//       {selected && (
//         <div className="recs-panel">
//           <div className="recs-header">
//             <p className="recs-title">Pairs well with {selected}</p>
//             <p className="recs-sub">
//               Based on what shoppers actually bought alongside it.
//             </p>
//           </div>

//           {recs.length === 0 ? (
//             <p className="recs-empty">
//               No shared purchases yet — this one hasn't been paired with
//               anything else.
//             </p>
//           ) : (
//             <ul className="rec-graph">
//               <li className="rec-source">
//                 <span className="rec-source-marker" />
//                 {selected}
//               </li>
//               {recs.map((r) => (
//                 <li key={r.name} className="rec-node">
//                   <span className="rec-node-marker" />
//                   <span className="rec-node-name">{r.name}</span>
//                   <span className="rec-node-score">
//                     {r.score} shared {r.score === 1 ? "customer" : "customers"}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// function App() {
//   return (
//     <>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/favorites" element={<Favorites />} />
//         <Route path="/orders" element={<Orders />} />
//       </Routes>
//     </>
//   );
// }

// export default App;

import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Orders from "./pages/Orders";

import { useAuth } from "./context/AuthContext";

const API = import.meta.env.VITE_API_URL;
const ITEMS_PER_PAGE = 8;

function Home() {
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [recs, setRecs] = useState([]);
  const [favoriteNames, setFavoriteNames] = useState([]);

  // Search
  const [searchText, setSearchText] = useState("");

  // Category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  const authHeaders = () => ({
    headers: {
      Authorization: `Bearer ${user?.token}`,
    },
  });

  // Load products
  const loadProducts = async () => {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };

  // Load favorites
  const loadFavorites = async () => {
    if (!user) {
      setFavoriteNames([]);
      return;
    }

    try {
      const res = await axios.get(`${API}/favorites`, authHeaders());

      setFavoriteNames(res.data.map((f) => f.name));
    } catch (error) {
      console.error("Error loading favorites:", error);
    }
  };

  // Load products when page loads
  useEffect(() => {
    loadProducts();
  }, []);

  // Load favorites when user changes
  useEffect(() => {
    loadFavorites();
  }, [user]);

  // Reset to page 1 whenever the search term or category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchText, selectedCategory]);

  // Select product
  const selectProduct = async (name) => {
    setSelected(name);

    try {
      const res = await axios.get(
        `${API}/recommendations/${encodeURIComponent(name)}`
      );

      setRecs(res.data);
    } catch (error) {
      console.error("Error loading recommendations:", error);

      setRecs([]);
    }
  };

  // Get unique categories
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  // Filter products by search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Pagination math
  const totalPages = Math.max(
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
    1
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const goToPage = (page) => {
    const clamped = Math.min(Math.max(page, 1), totalPages);
    setCurrentPage(clamped);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Build a compact page-number list: 1 ... 4 5 [6] 7 8 ... 20
  const getPageNumbers = () => {
    const pages = [];
    const windowSize = 1;

    for (let p = 1; p <= totalPages; p++) {
      const isEdge = p === 1 || p === totalPages;
      const isNearCurrent = Math.abs(p - safePage) <= windowSize;

      if (isEdge || isNearCurrent) {
        pages.push(p);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }

    return pages;
  };

  const hasActiveFilters = searchText.trim() !== "" || selectedCategory !== "All";

  const clearFilters = () => {
    setSearchText("");
    setSelectedCategory("All");
  };

  const categoryCount = Math.max(categories.length - 1, 0);

  return (
    <div className="page-padding">
      {/* Header / control bar */}
      <div className="catalog-header">
        <p className="catalog-eyebrow">
          {products.length} products &middot; {categoryCount} categories
        </p>
        {/* <h1 className="catalog-title">Cart Path</h1>
         <h2 className="catalog-subtitle">Find products that fit your everyday life!!Discover. Choose. Enjoy.</h2> */}
         <h1 className="catalog-title">Cart Path</h1>
<h2 className="catalog-subtitle">
  Everything you need, just a click away.
  <span>Discover. Choose. Enjoy.</span>
</h2>

        <p className="catalog-subtitle">
          Electronics, fitness, and kitchen essentials — cross-referenced by
          what real customers buy together.
        </p>

        <div className="filters">
          {/* Search */}
          <div className="search-wrap">
            <svg
              className="search-icon"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.6" />
              <line
                x1="13.6"
                y1="13.6"
                x2="18"
                y2="18"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Category */}
          <div className="select-wrap">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-select"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>

        <p className="results-meta">
          {filteredProducts.length === 0
            ? `Showing 0 of ${products.length}`
            : `Showing ${startIndex + 1}–${Math.min(
                startIndex + ITEMS_PER_PAGE,
                filteredProducts.length
              )} of ${filteredProducts.length}`}
        </p>
      </div>

      {/* Products */}
      {paginatedProducts.length > 0 ? (
        <>
          <div className="product-grid">
            {paginatedProducts.map((p, i) => (
              <div
                className="product-card-enter"
                key={p.name}
                style={{ "--enter-delay": `${Math.min(i, 10) * 40}ms` }}
              >
                <ProductCard
                  product={p}
                  onSelect={selectProduct}
                  isFavorited={favoriteNames.includes(p.name)}
                  onFavoriteChange={loadFavorites}
                />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="pagination" aria-label="Product pages">
              <button
                className="page-btn page-nav"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                aria-label="Previous page"
              >
                &larr; Prev
              </button>

              {getPageNumbers().map((p, i) =>
                p === "..." ? (
                  <span key={`ellipsis-${i}`} className="page-ellipsis">
                    &hellip;
                  </span>
                ) : (
                  <button
                    key={p}
                    className={`page-btn ${p === safePage ? "active" : ""}`}
                    onClick={() => goToPage(p)}
                    aria-current={p === safePage ? "page" : undefined}
                  >
                    {p}
                  </button>
                )
              )}

              <button
                className="page-btn page-nav"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                aria-label="Next page"
              >
                Next &rarr;
              </button>
            </nav>
          )}
        </>
      ) : (
        <div className="empty-state">
          <p className="empty-state-title">No matches in the catalog</p>
          <p className="empty-state-text">
            Try a different search term, or clear your filters to see
            everything again.
          </p>
          {hasActiveFilters && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Recommendations */}
      {selected && (
        <div className="recs-panel">
          <div className="recs-header">
            <p className="recs-title">Pairs well with {selected}</p>
            <p className="recs-sub">
              Based on what shoppers actually bought alongside it.
            </p>
          </div>

          {recs.length === 0 ? (
            <p className="recs-empty">
              No shared purchases yet — this one hasn't been paired with
              anything else.
            </p>
          ) : (
            <ul className="rec-graph">
              <li className="rec-source">
                <span className="rec-source-marker" />
                {selected}
              </li>
              {recs.map((r) => (
                <li key={r.name} className="rec-node">
                  <span className="rec-node-marker" />
                  <span className="rec-node-name">{r.name}</span>
                  <span className="rec-node-score">
                    {r.score} shared {r.score === 1 ? "customer" : "customers"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </>
  );
}

export default App;