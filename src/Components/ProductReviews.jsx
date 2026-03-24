import React, { useState, useContext } from "react";
import ChevronDown from "../Icons/ChevronDown";
import ChevronUp from "../Icons/ChevronUp";
import { ThemeContext } from "../Store/ThemeProvider";

const ProductReviews = ({ reviews }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const { theme } = useContext(ThemeContext);

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

      <div className="space-y-6">
        {reviews.map((review, index) => {
          return (
            <ReviewAccordian
              key={index}
              review={review}
              index={index}
              setActiveIndex={setActiveIndex}
              activeIndex={activeIndex}
              theme={theme}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProductReviews;

const ReviewAccordian = ({
  review,
  index,
  setActiveIndex,
  activeIndex,
  theme,
}) => {
  let { reviewerName, rating, comment } = review;

  const lightCard = "border rounded-lg p-4 bg-gray-100";
  const darkCard = "border rounded-lg p-4 bg-gray-600";

  const lightText = "text-gray-900";
  const darkText = "text-white";

  return (
    <div
      className={theme === "light" ? lightCard : darkCard}
    >
      <div
        onClick={() => {
          activeIndex === index
            ? setActiveIndex(null)
            : setActiveIndex(index);
        }}
        className="flex justify-between cursor-pointer"
      >
        <div className="flex">
          <h4
            className={`font-bold pr-5 ${
              theme === "light" ? lightText : darkText
            }`}
          >
            {reviewerName}
          </h4>
          <span className="text-yellow-500">⭐ {rating}</span>
        </div>

        {index === activeIndex ? <ChevronUp /> : <ChevronDown />}
      </div>

      {index === activeIndex && (
        <p
          className={`mt-2 ${
            theme === "light" ? "text-gray-800" : "text-gray-200"
          }`}
        >
          {comment}
        </p>
      )}
    </div>
  );
};