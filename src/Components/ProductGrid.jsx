import React, { useContext, useState } from "react";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";
import { ThemeContext } from "../Store/ThemeProvider";
import UseProducts from "../Hooks/UseProducts";

const ProductGrid = () => {
  const { theme } = useContext(ThemeContext);
  const [currentPage, setCurrentPage] = useState(1);
  const { productData, loading, error } = UseProducts(currentPage);

  if (loading) {
    return <ProductCardSkeleton />;
  }
  if (error) {
    return <p>...api failing </p>;
  }
 const checkedBtn =
    "join-item btn btn-square bg-blue-500 border-none text-white";

  const uncheckedBtnLight =
    "join-item btn btn-square bg-white text-black border-black";

  const uncheckedBtnDark =
    "join-item btn btn-square bg-gray-700 text-white border-gray-400";

  const light =
    "flex bg-white justify-center items-center w-screen flex-col z-10 text-black";
  const dark =
    "flex bg-gray-500 justify-center items-center w-screen flex-col z-10 text-white";


  return (
    <div className={theme == "light" ? light : dark}>
      <div className="flex justify-evenly w-screen min-h-screen flex-wrap gap-5 mt-7 z-10">
        {productData.map((pObj) => (
          <ProductCard key={pObj.id} data={pObj} />
        ))}
      </div>
        {/* Pagination */}
      <div className="join mt-10 mb-10">
        {[1, 2, 3, 4].map((page) => (
          <input
            key={page}
            type="radio"
            name="options"
            aria-label={page}
            checked={currentPage === page}
            onChange={() => setCurrentPage(page)}
            className={
              currentPage === page
                ? checkedBtn
                : theme === "light"
                ? uncheckedBtnLight
                : uncheckedBtnDark
            }
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;