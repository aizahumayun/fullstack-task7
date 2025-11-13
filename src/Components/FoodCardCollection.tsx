import { useState } from "react";
import FoodCard from "./FoodCard";
import type { FoodItemType } from "../types/types";
interface FoodCardCollectionProps {
  data: FoodItemType[];
}
const FoodCardCollection = ({ data }: FoodCardCollectionProps) => {
  const [addToCart, setAddToCart] = useState(0);

  return (
    <div className="pt-5 m-7">
        <div className="mb-3 text-center">Total: Rs. {addToCart}</div>
        <div className="flex gap-1.5  h-50 w-full p-0.5 items-center flex-wrap">
          {data.map((foodCard) => (
            <FoodCard
              key={foodCard.id}
              data={foodCard}
              setAddToCart={setAddToCart}
            />
          ))}
        </div>
      </div>
  );
};

export default FoodCardCollection;
