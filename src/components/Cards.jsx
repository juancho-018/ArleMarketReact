import React from "react";
import { Link } from "react-router-dom";

const Cards = ({ filteredItems }) => {
  return (
    <div className="grid xl:grid-cols-4 gap-6">
      {filteredItems.map((item) => (
        <div key={item.id} className="border rounded-lg shadow-md p-4 hover:shadow-lg transition">
          <Link to={`/product/${item.id}`}>
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-64 object-cover rounded-md"
            />
            <h3 className="mt-2 font-bold text-lg">{item.name}</h3>
            <p className="text-gray-500">{item.category}</p>
            <p className="text-black font-semibold">${item.price}</p>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Cards;