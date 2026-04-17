import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import ProductsPage from './ProductsPage';
import { CartProvider } from '../context/CartContext';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

vi.mock('./ReviewModal', () => ({
    default: ({ product, onClose }: any) => (
        <div data-testid="review-modal">
            {product && <h3>{product.name}</h3>}
            <button onClick={onClose}>Close</button>
        </div>
    )
}));

const mockProducts = [
    {
        id: '1',
        name: 'Apple',
        price: 2.99,
        image: 'apple.jpg',
        description: 'Fresh apples',
        inStock: true,
        reviews: []
    },
    {
        id: '2',
        name: 'Orange',
        price: 3.99,
        image: 'orange.jpg',
        description: 'Fresh oranges',
        inStock: true,
        reviews: []
    }
];

const renderProductsPage = () => {
    return render(
        <BrowserRouter>
            <CartProvider>
                <ProductsPage />
            </CartProvider>
        </BrowserRouter>
    );
};

describe('ProductsPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        global.fetch = vi.fn();
    });

    it('renders header and footer', async () => {
        (global.fetch as any).mockResolvedValue({
            ok: true,
            json: async () => mockProducts[0]
        });

        renderProductsPage();
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('displays loading state initially', () => {
        (global.fetch as any).mockImplementation(() => new Promise(() => {}));
        renderProductsPage();
        expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

    it('displays products page heading', async () => {
        (global.fetch as any).mockResolvedValue({
            ok: true,
            json: async () => mockProducts[0]
        });

        renderProductsPage();
        await waitFor(() => {
            expect(screen.getByText(/products/i)).toBeInTheDocument();
        });
    });

    it('renders main content area', () => {
        (global.fetch as any).mockResolvedValue({
            ok: true,
            json: async () => mockProducts[0]
        });

        const { container } = renderProductsPage();
        expect(container.querySelector('.main-content')).toBeInTheDocument();
    });

    it('renders app container', () => {
        (global.fetch as any).mockResolvedValue({
            ok: true,
            json: async () => mockProducts[0]
        });

        const { container } = renderProductsPage();
        expect(container.querySelector('.app')).toBeInTheDocument();
    });
});
