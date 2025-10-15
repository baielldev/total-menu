import { useState } from "react";
import Add from "./components/add/Add";
import Order from "./components/order/Order";
import type { IItem, OrderItem } from "./types/types";

const App = () => {
  const [order, setOrder] = useState<OrderItem[]>([]);

  const handleAddItem = (item: IItem) => {
    setOrder((price) => {
      const check = price.find((i) => i.name === item.name);
      if (check) {
        return price.map((i) =>
          i.name === item.name ? { ...i, total: i.total + 1 } : i
        );
      } else {
        return [...price, { ...item, total: 1 }];
      }
    });
  };
  return (
    <div
      className="container"
      style={{ display: "flex", paddingBlock: "20px", gap: "20px" }}
    >
      <Order order={order} />
      <Add handleAddItem={handleAddItem} />
    </div>
  );
};

export default App;
