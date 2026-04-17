import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import CartPage from './CartPage';
import { CartContext, CartItem } from '../context/CartContext';

// Mock components
vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('./CheckoutModal', () => ({
    default: ({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) => (
        <div data-testid="checkout-modal">
            <h2>Are you sure?</h2>
            <p>Do you want to proceed with the checkout?</p>
            <button onClick={onConfirm}>Continue Checkout</button>
            <button onClick={onCancel}>Return to cart</button>
        </div>
    )
}));

const mockCartItems: CartItem[] = [
    {
        id: '1',
        name: 'Test Product 1',
        price: 29.99,
        quantity: 2,
        image: 'test1.jpg',
        reviews: [],
        inStock: true
    },
    {
        id: '2',
        name: 'Test Product 2',
        price: 49.99,
        quantity: 1,
        image: 'test2.jpg',
        reviews: [],
        inStock: true
    }
];

const mockCartContext = {
    cartItems: mockCartItems,
    addToCart: vi.fn(),
    clearCart: vi.fn(),
    removeFromCart: vi.fn(),
    increaseQuantity: vi.fn(),
    decreaseQuantity: vi.fn()
};

const renderWithCartContext = (cartContext = mockCartContext) => {
    return render(
        <CartContext.Provider value={cartContext}>
            <CartPage />
        </CartContext.Provider>
    );
};

describe('CartPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('displays cart items when cart has items', () => {
        renderWithCartContext();
        
        expect(screen.getByText('Your Cart')).toBeInTheDocument();
        expect(screen.getByText('Test Product 1')).toBeInTheDocument();
        expect(screen.getByText('Test Product 2')).toBeInTheDocument();
        expect(screen.getByText('Price: $29.99')).toBeInTheDocument();
        expect(screen.getByText('Price: $49.99')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
        expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
    });

    // Verify that an empty cart message is displayed when the cart is empty.
    it('displays empty cart message when cart is empty', () => {
        const emptyCartContext = {
            ...mockCartContext,
            cartItems: []
        };
        renderWithCartContext(emptyCartContext);
        
        expect(screen.getByText('Your Cart')).toBeInTheDocument();
        expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    });

    it('displays checkout button when cart has items', () => {
        renderWithCartContext();
        
        const checkoutBtn = screen.getByRole('button', { name: /checkout/i });
        expect(checkoutBtn).toBeInTheDocument();
    });

    it('does not display checkout button when cart is empty', () => {
        const emptyCartContext = {
            ...mockCartContext,
            cartItems: []
        };
        renderWithCartContext(emptyCartContext);
        
        const checkoutBtn = screen.queryByRole('button', { name: /checkout/i });
        expect(checkoutBtn).not.toBeInTheDocument();
    });

    it('renders checkout modal when checkout button is clicked', async () => {
        renderWithCartContext();
        
        const checkoutBtn = screen.getByRole('button', { name: /checkout/i });
        fireEvent.click(checkoutBtn);
        
        expect(screen.getByTestId('checkout-modal')).toBeInTheDocument();
    });

    it('closes checkout modal when cancel button is clicked', async () => {
        renderWithCartContext();
        
        const checkoutBtn = screen.getByRole('button', { name: /checkout/i });
        fireEvent.click(checkoutBtn);
        
        expect(screen.getByTestId('checkout-modal')).toBeInTheDocument();
        
        const cancelBtn = screen.getByRole('button', { name: /return to cart/i });
        fireEvent.click(cancelBtn);
        
        expect(screen.queryByTestId('checkout-modal')).not.toBeInTheDocument();
    });

    it('clears cart and shows order processed message on successful checkout', async () => {
        renderWithCartContext();
        
        const checkoutBtn = screen.getByRole('button', { name: /checkout/i });
        fireEvent.click(checkoutBtn);
        
        const confirmBtn = screen.getByRole('button', { name: /continue checkout/i });
        fireEvent.click(confirmBtn);
        
        expect(screen.getByText('Your order has been processed!')).toBeInTheDocument();
        expect(mockCartContext.clearCart).toHaveBeenCalled();
    });

    it('displays processed items after order confirmation', async () => {
        renderWithCartContext();
        
        const checkoutBtn = screen.getByRole('button', { name: /checkout/i });
        fireEvent.click(checkoutBtn);
        
        const confirmBtn = screen.getByRole('button', { name: /continue checkout/i });
        fireEvent.click(confirmBtn);
        
        expect(screen.getByText('Your order has been processed!')).toBeInTheDocument();
        expect(screen.queryByTestId('checkout-modal')).not.toBeInTheDocument();
    });

    it('calls removeFromCart when remove button is clicked', () => {
        renderWithCartContext();
        
        const removeButtons = screen.getAllByRole('button', { name: /remove from cart/i });
        fireEvent.click(removeButtons[0]);
        
        expect(mockCartContext.removeFromCart).toHaveBeenCalledWith('1');
    });

    it('calls increaseQuantity when increase button is clicked', () => {
        renderWithCartContext();
        
        const increaseButtons = screen.getAllByRole('button', { name: '+' });
        fireEvent.click(increaseButtons[0]);
        
        expect(mockCartContext.increaseQuantity).toHaveBeenCalledWith('1');
    });

    it('calls decreaseQuantity when decrease button is clicked', () => {
        renderWithCartContext();
        
        const decreaseButtons = screen.getAllByRole('button', { name: '-' });
        fireEvent.click(decreaseButtons[0]);
        
        expect(mockCartContext.decreaseQuantity).toHaveBeenCalledWith('1');
    });
});
