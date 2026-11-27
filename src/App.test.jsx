import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer, { addItem, removeItem, updateQuantity } from './CartSlice.jsx';
import App from './App.jsx';

function renderWithFreshStore() {
  const testStore = configureStore({
    reducer: {
      cart: cartReducer,
    },
  });
  window.location.hash = '#/';
  return {
    testStore,
    ...render(
      <Provider store={testStore}>
        <App />
      </Provider>
    ),
  };
}

describe('CartSlice unit tests', () => {
  it('starts with an empty items array', () => {
    const state = cartReducer(undefined, { type: '@@INIT' });
    expect(state.items).toEqual([]);
  });

  it('adds items, increments quantity, prevents negative/invalid quantities, and removes at zero', () => {
    let state = cartReducer(undefined, addItem({ id: 'p1', name: 'Snake Plant', image: 'img.jpg', price: 18 }));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);

    state = cartReducer(state, updateQuantity({ id: 'p1', quantity: 3 }));
    expect(state.items[0].quantity).toBe(3);

    state = cartReducer(state, updateQuantity({ id: 'p1', quantity: 'invalid' }));
    expect(state.items[0].quantity).toBe(3);

    state = cartReducer(state, updateQuantity({ id: 'p1', quantity: -2 }));
    expect(state.items).toHaveLength(0);

    state = cartReducer(state, addItem({ id: 'p2', name: 'Lavender', image: 'lav.jpg', price: 19 }));
    state = cartReducer(state, updateQuantity({ id: 'p2', quantity: 0 }));
    expect(state.items).toHaveLength(0);

    state = cartReducer(state, addItem({ id: 'p3', name: 'Mint', image: 'mint.jpg', price: 12 }));
    state = cartReducer(state, removeItem('p3'));
    expect(state.items).toHaveLength(0);
  });
});

describe('Paradise Nursery full user workflow', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  it('renders landing page, navigates to all 18 plants across 3 categories, and manages cart accurately', () => {
    renderWithFreshStore();

    // 1. Landing Page
    expect(screen.getByRole('heading', { name: 'Paradise Nursery' })).toBeInTheDocument();
    expect(screen.getByText('Where Green Meets Serenity')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Welcome to Paradise Nursery' })).toBeInTheDocument();

    // 2. Navigate via Get Started
    fireEvent.click(screen.getByRole('button', { name: 'Get Started' }));

    // 3. Verify 3 categories and 18 plants
    expect(screen.getByRole('heading', { name: 'Air Purifying Plants' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Aromatic Plants' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Low Maintenance Plants' })).toBeInTheDocument();

    const expectedPlants = [
      'Snake Plant', 'Spider Plant', 'Peace Lily', 'Rubber Plant', 'Boston Fern', 'Areca Palm',
      'Lavender', 'Rosemary', 'Mint', 'Jasmine', 'Basil', 'Lemon Balm',
      'Aloe Vera', 'ZZ Plant', 'Jade Plant', 'Pothos', 'Echeveria', 'Christmas Cactus',
    ];
    for (const plantName of expectedPlants) {
      expect(screen.getByRole('heading', { name: plantName })).toBeInTheDocument();
    }
    expect(screen.getAllByRole('button', { name: 'Add to Cart' })).toHaveLength(18);
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');

    // 4. Add Snake Plant ($18) and Lavender ($19) to Cart
    const snakeCard = screen.getByRole('heading', { name: 'Snake Plant' }).closest('article');
    const lavenderCard = screen.getByRole('heading', { name: 'Lavender' }).closest('article');

    const snakeAddBtn = within(snakeCard).getByRole('button', { name: 'Add to Cart' });
    fireEvent.click(snakeAddBtn);
    expect(snakeAddBtn).toBeDisabled();
    expect(snakeAddBtn).toHaveTextContent('Added to Cart');
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');

    const lavenderAddBtn = within(lavenderCard).getByRole('button', { name: 'Add to Cart' });
    fireEvent.click(lavenderAddBtn);
    expect(lavenderAddBtn).toBeDisabled();
    expect(lavenderAddBtn).toHaveTextContent('Added to Cart');
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2');

    // 5. Navigate to Cart
    fireEvent.click(screen.getByRole('link', { name: /Shopping Cart/i }));
    expect(screen.getByTestId('summary-total-plants')).toHaveTextContent('2');
    expect(screen.getByTestId('summary-total-amount')).toHaveTextContent('$37.00');

    // 6. Increment Snake Plant (+1 -> qty 2, subtotal $36.00, total $55.00, navbar 3)
    fireEvent.click(screen.getByRole('button', { name: 'Increase quantity of Snake Plant' }));
    expect(screen.getByTestId('qty-air-snake-plant')).toHaveTextContent('2');
    expect(screen.getByTestId('summary-total-plants')).toHaveTextContent('3');
    expect(screen.getByTestId('summary-total-amount')).toHaveTextContent('$55.00');
    expect(screen.getByTestId('cart-count')).toHaveTextContent('3');

    // 7. Decrement Snake Plant (-1 -> qty 1, subtotal $18.00, total $37.00, navbar 2)
    fireEvent.click(screen.getByRole('button', { name: 'Decrease quantity of Snake Plant' }));
    expect(screen.getByTestId('qty-air-snake-plant')).toHaveTextContent('1');
    expect(screen.getByTestId('summary-total-plants')).toHaveTextContent('2');
    expect(screen.getByTestId('summary-total-amount')).toHaveTextContent('$37.00');
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2');

    // 8. Checkout button shows Coming Soon message
    fireEvent.click(screen.getByRole('button', { name: 'Checkout' }));
    expect(
      screen.getByText('Coming Soon! Checkout functionality will be available shortly.')
    ).toBeInTheDocument();

    // 9. Delete Snake Plant
    fireEvent.click(screen.getByRole('button', { name: 'Delete Snake Plant from cart' }));
    expect(screen.queryByRole('heading', { name: 'Snake Plant' })).not.toBeInTheDocument();
    expect(screen.getByTestId('summary-total-plants')).toHaveTextContent('1');
    expect(screen.getByTestId('summary-total-amount')).toHaveTextContent('$19.00');
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');

    // 10. Continue Shopping -> Snake Plant re-enabled, Lavender still disabled
    fireEvent.click(screen.getByRole('button', { name: 'Continue Shopping' }));
    const snakeCardAgain = screen.getByRole('heading', { name: 'Snake Plant' }).closest('article');
    const lavenderCardAgain = screen.getByRole('heading', { name: 'Lavender' }).closest('article');
    expect(within(snakeCardAgain).getByRole('button', { name: 'Add to Cart' })).toBeEnabled();
    expect(within(lavenderCardAgain).getByRole('button', { name: 'Added to Cart' })).toBeDisabled();

    // 11. Go back to Cart and decrement Lavender from 1 to 0 -> empty cart
    fireEvent.click(screen.getByRole('link', { name: /Shopping Cart/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Decrease quantity of Lavender' }));
    expect(screen.getByText('Your shopping cart is empty.')).toBeInTheDocument();
    expect(screen.getByText('Total Amount: $0.00')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Continue Shopping' })).toBeInTheDocument();
  });
});
