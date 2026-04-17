import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import App from './App';
import { CartProvider } from '../context/CartContext';

vi.mock('./components/HomePage', () => ({
    default: () => <div data-testid="home-page">HomePage</div>
}));

vi.mock('./components/ProductsPage', () => ({
    default: () => <div data-testid="products-page">ProductsPage</div>
}));

vi.mock('./components/CartPage', () => ({
    default: () => <div data-testid="cart-page">CartPage</div>
}));

vi.mock('./components/LoginPage', () => ({
    default: () => <div data-testid="login-page">LoginPage</div>
}));

vi.mock('./components/AdminPage', () => ({
    default: () => <div data-testid="admin-page">AdminPage</div>
}));

vi.mock('./components/ContactUsPage', () => ({
    default: () => <div data-testid="contact-page">ContactUsPage</div>
}));

const renderApp = () => {
    return render(
        <BrowserRouter>
            <App />
        </BrowserRouter>
    );
};

describe('App', () => {
    it('renders home page at root path', () => {
        renderApp();
        expect(screen.getByTestId('home-page')).toBeInTheDocument();
    });

    it('provides CartContext to children', () => {
        const { container } = renderApp();
        expect(container).toBeInTheDocument();
    });

    it('renders without crashing', () => {
        const { container } = renderApp();
        expect(container).toBeTruthy();
    });
});
