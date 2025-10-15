import type { FC } from "react";
import type { OrderItem } from "../../types/types";
import scss from "./Order.module.scss";

interface IProps {
  order: OrderItem[];
}

const Order: FC<IProps> = ({ order }) => {
  const totalPrice = order.reduce(
    (acc, item) => acc + item.price * item.total,
    0
  );
  return (
    <div className={scss.order}>
      <div className={scss.orderTitle}>
        <h1>Order Details</h1>
      </div>
      <div className={scss.content}>
        {order.length === 0 ? (
          <p style={{ color: "white", paddingBlock: "15px" }}>
            Сначала добавьте элементы!!!
          </p>
        ) : (
          <div className={scss.list}>
            <ul>
              {order.map((item, index) => (
                <li key={index}>
                  {item.name} x {item.total} = {item.price * item.total} KGS
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={scss.totalPrice}>
          <h1>
            Total price: <span>{totalPrice} KGS</span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Order;
