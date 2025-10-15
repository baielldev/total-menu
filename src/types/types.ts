export interface IItem {
  name: string;
  price: number;
}

export interface OrderItem extends IItem {
  total: number;
}
