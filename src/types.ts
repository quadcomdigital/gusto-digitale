export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tags?: string[];
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type Category = {
  id: string;
  name: string;
  icon: string;
};
