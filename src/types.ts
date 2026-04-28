export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  isNew?: boolean;
  isLimited?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type View = 'home' | 'shop' | 'detail' | 'cart' | 'checkout' | 'profile' | 'auth';
