import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import FilterBar from "./components/FilterSort";
import ProductList from "./components/ProductList";

function App() {
  // State variables
  const [products, setProducts] = useState([]);        // all products
  const [filtered, setFiltered] = useState([]);        // filtered/sorted products
  const [categories, setCategories] = useState([]);    // unique categories
  const [search, setSearch] = useState("");            // search term
  const [selectedCategory, setSelectedCategory] = useState(""); // chosen category
  const [sortOption, setSortOption] = useState("");    // chosen sorting option

  // Fetch products from API on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://fakestoreapi.in/api/products?limit=20");
        const data = await res.json();

        // Normalize API response to match our component needs
        const mapped = data.products.map((p) => ({
          id: p.id,
          name: p.title,     // matches ProductCard prop
          price: p.price,
          category: p.category,
          rating: p.rating,
          image: p.image,
        }));

        setProducts(mapped);
        setFiltered(mapped);

        // Extract unique categories for dropdown
        const allCats = [...new Set(mapped.map((p) => p.category))];
        setCategories(allCats);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchData();
  }, []);

  // Apply search, filter, and sort whenever dependencies change
  useEffect(() => {
    let updated = [...products];

    // Search filter
    if (search) {
      updated = updated.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory) {
      updated = updated.filter((p) => p.category === selectedCategory);
    }

    // Sorting options
    if (sortOption === "priceLow") {
      updated.sort((a, b) => a.price - b.price);
    } else if (sortOption === "priceHigh") {
      updated.sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating") {
      updated.sort((a, b) => b.rating - a.rating);
    }

    setFiltered(updated);
  }, [search, selectedCategory, sortOption, products]);

  // Handle add to cart (later can be extended)
  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar />

      <div className="p-6">
        {/* Filter bar with search, category, sort */}
        <FilterBar
          search={search}
          setSearch={setSearch}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortOption={sortOption}
          setSortOption={setSortOption}
        />

        {/* Product listing */}
        <ProductList products={filtered} onAddToCart={handleAddToCart} />
      </div>
    </div>
  );
}

export default App;
