import React from "react";
import {
  IncentiviseForm,
  Title,
  StarRatingWrapper,
  Star,
  StarInput,
  StarIcon,
} from "./FormComponents";

function RatingReview({ rating, setRating }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((star) => {
        return (
          <span
            className="start"
            style={{
              backgroundImage:
                rating >= star
                  ? "url(path/to/green-image.png)"
                  : "url(path/to/gray-image.png)",
              backgroundSize: "cover", // Ensure the image covers the entire element
              width: "50px", // Adjust the width as needed
              height: "50px", // Adjust the height as needed
              cursor: "pointer",
              color: rating >= star ? "gold" : "gray",
              fontSize: `35px`,
            }}
            onClick={() => {
              setRating(star);
            }}
          >
            {" "}
            ★{" "}
          </span>
        );
      })}
    </div>
  );
}

export default RatingReview;
