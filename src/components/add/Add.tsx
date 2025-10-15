import type { FC } from "react";
import type { IItem } from "../../types/types";
import scss from "./Add.module.scss";

interface IProps {
  handleAddItem: (item: IItem) => void;
}

const Add: FC<IProps> = ({ handleAddItem }) => {
  const items = [
    {
      name: "Hamburger",
      price: 80,
    },
    {
      name: "Cheeseburger",
      price: 90,
    },
    {
      name: "Fries",
      price: 45,
    },
    {
      name: "Coffee",
      price: 70,
    },
    {
      name: "Tea",
      price: 50,
    },
    {
      name: "Cola",
      price: 40,
    },
  ];
  return (
    <div className={scss.add}>
      <div className={scss.addTitle}>
        <h1>Add Items</h1>
      </div>
      <div className={scss.content}>
        {items.map((item, index) => (
          <div
            onClick={() => handleAddItem(item)}
            key={index}
            className={scss.box}
          >
            <h1>{item.name}</h1>
            <p>
              Price: <span>{item.price} KGS</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Add;
