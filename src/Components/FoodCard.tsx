import type { Dispatch, SetStateAction } from "react";
import type { FoodItemType } from "../types/types";
import { FaPlus } from "react-icons/fa6";

interface FoodCardProps {
  data: FoodItemType;
  setAddToCart: Dispatch<SetStateAction<number>>;
}

const FoodCard = ({ data, setAddToCart }: FoodCardProps) => {
  return (
   <div className="bg-white text-black  w-[430px] flex flex-col p-3 rounded-lg shadow-lg">
      <img src={data.imgSrc} alt={data.title} className="mb-2" />

      <div className="text-left pl-2.5 mb-2">
        <h1 className="font-bold">{data.title}</h1>
        <p className="text-sm">{data.description}</p>
        <h2 className="font-bold mt-2">Rs. {data.price}</h2>
      </div>

      <button
        onClick={() => setAddToCart((p) => p + data.price)}
        className="bg-red-600 px-4 py-2 mt-auto flex items-center gap-2 justify-center text-white font-extrabold uppercase w-52  self-center rounded-lg relative top-[29px]"
      >
        <FaPlus />
        <span>Add to Bucket</span>
      </button>
    </div>
  );
};

export default FoodCard;
