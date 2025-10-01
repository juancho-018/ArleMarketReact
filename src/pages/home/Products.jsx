import React, { useEffect, useState } from "react";
import { FaFilter } from "react-icons/fa";
import Cards from "../../components/Cards";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/products.json");
        const data = await response.json();
        setProducts(data);
        setFilteredItems(data);
      } catch (error) {
        console.log("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  // Filtrar
  const filterItems = (category) => {
    const filtered =
      category === "all"
        ? products
        : products.filter((item) => item.category === category);

    setFilteredItems(filtered);
    setSelectedCategory(category);
  };

  // Mostrar todos
  const showAll = () => {
    setFilteredItems(products);
    setSelectedCategory("all");
  };

  // Ordenar
  const handleSortChange = (option) => {
    setSortOption(option);

    let sortedItems = [...filteredItems];
    switch (option) {
      case "A-Z":
        sortedItems.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "Z-A":
        sortedItems.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case "low-to-high":
        sortedItems.sort((a, b) => a.price - b.price);
        break;
      case "high-to-low":
        sortedItems.sort((a, b) => b.price - a.price);
        break;
      default:
        sortedItems = [...products];
        break;
    }
    setFilteredItems(sortedItems);
  };

  return (
    <div className="max-w-screen-2x1 container mx-auto xl:px-28 px-4 mb-12">

      {/* Botones categorías */}
      <div className="flex flex-col md:flex-row flex-wrap md:justify-between items-center space-y-3 mb-8">
        <div className="flex flex-row justify-start md:items-center md:gap-8 gap-4 flex-wrap">
          <button
            onClick={showAll}
            className={`px-3 py-1 rounded ${
              selectedCategory === "all" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            All Products
          </button>
          <button
            onClick={() => filterItems("Dress")}
            className={`px-3 py-1 rounded ${
              selectedCategory === "Dress" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Clothing
          </button>
          <button
            onClick={() => filterItems("Hoodies")}
            className={`px-3 py-1 rounded ${
              selectedCategory === "Hoodies" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Hoodies
          </button>
          <button
            onClick={() => filterItems("Bag")}
            className={`px-3 py-1 rounded ${
              selectedCategory === "Bag" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Bag
          </button>
          <button
            onClick={() => filterItems("Shoes")}
            className={`px-3 py-1 rounded ${
              selectedCategory === "Shoes" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Shoes
          </button>
          <button
            onClick={() => filterItems("Glasses")}
            className={`px-3 py-1 rounded ${
              selectedCategory === "Glasses" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Glasses
          </button>
        </div>

        {/* Opciones de filtrado */}
        <div className="flex justify-end mb-4 rounded-sm">
          <div className="bg-black p-2">
            <FaFilter className="text-white h-4 w-4" />
          </div>
          <select
            id="sort"
            onChange={(e) => handleSortChange(e.target.value)}
            value={sortOption}
            className="bg-black text-white px-2 rounded-sm"
          >
            <option value="default">Default</option>
            <option value="A-Z">A-Z</option>
            <option value="Z-A">Z-A</option>
            <option value="low-to-high">Low to High</option>
            <option value="high-to-low">High to Low</option>
          </select>
        </div>
      </div>

      {/* Cards */}
      <Cards filteredItems={filteredItems} />
    </div>
  );
};

export default Products;
