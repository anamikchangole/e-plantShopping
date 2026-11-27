import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { id, name, image, price } = action.payload;
      const numericPrice = Number(price);
      if (!id || !name || !Number.isFinite(numericPrice) || numericPrice < 0) {
        return;
      }

      const existingItem = state.items.find((item) => item.id === id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          id,
          name,
          image,
          price: numericPrice,
          quantity: 1,
        });
      }
    },

    removeItem: (state, action) => {
      const targetId =
        typeof action.payload === 'object' && action.payload !== null
          ? action.payload.id
          : action.payload;

      state.items = state.items.filter((item) => item.id !== targetId);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload || {};
      const parsedQuantity = Number(quantity);

      if (!id || !Number.isFinite(parsedQuantity)) {
        return;
      }

      const itemIndex = state.items.findIndex((item) => item.id === id);
      if (itemIndex === -1) {
        return;
      }

      if (parsedQuantity <= 0) {
        state.items.splice(itemIndex, 1);
      } else {
        state.items[itemIndex].quantity = Math.floor(parsedQuantity);
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
