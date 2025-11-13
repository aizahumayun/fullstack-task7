import { useState } from "react";
import CardComponent from "./CardComponent";
import type { CardType } from "../types/types";

const CardCollection = () => {
  const [num, setNum] = useState(0);

  // initialize cards in state so counts persist per-card
  const [cards, setCards] = useState<CardType[]>(() =>
    Array.from({ length: 6 }, (_, i) => ({ id: i + 1, count: 0 }))
  );

  const handleIncrement = (id: number) => {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, count: c.count + 1 } : c))
      );
    setNum((prev) => prev + 1);
  };

  return (
    <div className="border-2 pt-5 m-7">
      <div className="mb-3 text-center">Total increments: {num}</div>
      <div className="flex gap-3  h-50 w-full p-5 items-center justify-between flex-wrap">
        {cards.map((card) => (
          <CardComponent
            key={card.id}
            data={card}
            onIncrement={() => handleIncrement(card.id)}
            num={num}
          />
        ))}
      </div>
    </div>
  );
};

export default CardCollection;
