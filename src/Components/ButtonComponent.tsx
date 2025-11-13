import React, { useState } from "react";
import type { ButtonBarType } from "../types/types";
interface ButtonComponentProps {
  data: ButtonBarType[];
}
const ButtonComponent = ({ data }: ButtonComponentProps) => {
  const [active, setActive] = useState("Desserts");
  return (
    <div className="flex items-center justify-center">
      <div className="flex overflow-x-auto gap-3 w-fit bg-black p-3 rounded-lg items-center justify-center">
        {data.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.btnText)}
            className={`px-5 py-2 rounded-lg font-medium ${
              active === item.btnText
                ? "bg-yellow-500 text-black"
                : "bg-neutral-900 text-gray-200 hover:bg-neutral-800"
            }`}
          >
            {item.btnText}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ButtonComponent;
