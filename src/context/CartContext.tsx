import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Product } from '../data/statusData';

interface CartItem extends Product {
  quantity: number;
}

interface Address {
  name: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
}

interface CartState {
  items: CartItem[];
  address?: Address;
}

type CartAction =
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'REMOVE_ITEM'; productId: number }
  | { type: 'UPDATE_QUANTITY'; productId: number; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_ADDRESS'; address: Address };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.id === action.product.id);
      let updatedItems;
      if (existingItem) {
        updatedItems = state.items.map(item =>
          item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updatedItems = [...state.items, { ...action.product, quantity: 1 }];
      }
      return { items: updatedItems };
    }
    case 'REMOVE_ITEM': {
      return { items: state.items.filter(item => item.id !== action.productId) };
    }
    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        return { items: state.items.filter(item => item.id !== action.productId) };
      }
      const updatedItems = state.items.map(item =>
        item.id === action.productId ? { ...item, quantity: action.quantity } : item
      );
      return { items: updatedItems };
    }
    case 'CLEAR_CART': {
      return { items: [], address: undefined };
    }
    case 'SET_ADDRESS': {
      return { ...state, address: action.address };
    }
    default:
      return state;
  }
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const initialCart = JSON.parse(localStorage.getItem('cart') || '{}');
  const defaultState = { items: [], address: undefined };
  const savedState = {
    items: initialCart.items || [],
    address: initialCart.address || undefined,
  };
  const [state, dispatch] = useReducer(cartReducer, savedState);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export type { Address };
