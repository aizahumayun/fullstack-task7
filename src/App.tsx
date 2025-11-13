import "./App.css";
import FoodCardCollection from "./Components/FoodCardCollection";
import CardCollection from "./Components/CardCollection";
import { useEffect, useState } from "react";
import type { ButtonBarType, FoodItemType } from "./types/types";
import ButtonComponent from "./Components/ButtonComponent";

function App() {
  const [foodItem, setFoodItem] = useState<FoodItemType[]>([]);
  const [buttons, setButtons] = useState<ButtonBarType[]>([]);
  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        const response = await fetch("foodData.json");
        if (!response.ok)
          throw new Error(`${response.status} ${response.statusText}`);
        const data = (await response.json()) as FoodItemType[];
        setFoodItem(data);
      } catch (err) {
        console.error("Failed to fetch food items:", err);
      }
    };

    fetchFoodItems();
  }, []);

  useEffect(() => {
    const fetchButtons = async () => {
      try {
        const response = await fetch("buttonData.json");
        if (!response.ok)
          throw new Error(`${response.status} ${response.status}`);
        const data = (await response.json()) as ButtonBarType[];
        setButtons(data);
      } catch (err) {
        console.error("Failed to fetch food items:", err);
      }
    };
    fetchButtons();
  }, []);
  return (
    <>
      <div className="flex flex-col items-center justify-start gap-5 p-6 bg-gray-900 min-h-screen overflow-x-hidden">
        <CardCollection />
        <ButtonComponent data={buttons} />
        <FoodCardCollection data={foodItem} />
      </div>
    </>
  );
}

export default App;
