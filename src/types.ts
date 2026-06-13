export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "premium" | "super_premium" | "toppings" | "sizes";
  badges?: string[];
  image: string;
  calories: number;
  ingredients: string[];
  isPopular?: boolean;
}

export interface ServingChoice {
  type: "cup" | "cone" | "waffle";
  size: "regular" | "large" | "double";
}

export interface CartItem {
  cartId: string; // unique cart entry identifier
  menuItem: MenuItem;
  quantity: number;
  serving: ServingChoice;
  selectedToppings: string[];
  specialInstructions?: string;
  pricePerItem: number;
}

export type PaymentMethod = "card" | "upi" | "wallet" | "cod";

export interface DeliveryDetails {
  method: "delivery" | "pickup";
  address: {
    fullName: string;
    street: string;
    city: string;
    zipCode: string;
    phone: string;
    instructions?: string;
  };
  pickupTime: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  paymentMethod: PaymentMethod;
  deliveryDetails: DeliveryDetails;
  status: "received" | "preparing" | "scooping" | "delivering" | "ready_for_pickup" | "completed";
  createdAt: string;
  upiVerified?: boolean;
  paymentReferenceId?: string;
  upiIdUsed?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}
