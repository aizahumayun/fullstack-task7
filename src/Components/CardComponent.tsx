import type { CardType } from "../types/types";

interface CardComponentProps {
  data: CardType;
  onIncrement: () => void;
  num: number;
}

const CardComponent = ({ data, onIncrement, num }: CardComponentProps) => {
  return (
    <div className="h-25 w-30 border-2 flex flex-col items-center justify-center rounded-md">
      <h1 className="pl-20">{num}</h1>
      <h1>{data.count}</h1>
      <button className="bg-pink-300 p-2 rounded-md" onClick={onIncrement}>
        Increment
      </button>
    </div>
  );
};

export default CardComponent;
