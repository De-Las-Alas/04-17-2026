import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Header from './Header';

const renderHeader = () => {
    return render(
        <BrowserRouter>
            <Header />
        </BrowserRouter>
    );
};

describe('Header', () => {
    it('renders the app title', () => {
        renderHeader();
        expect(screen.getByText('The Daily Harvest')).toBeInTheDocument();
    });

    it('renders navigation links', () => {
        renderHeader();
        expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /products/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /cart/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /contact us/i })).toBeInTheDocument();
    });

    it('renders admin login button', () => {
        renderHeader();
        expect(screen.getByRole('button', { name: /admin login/i })).toBeInTheDocument();
    });

    it('has correct navigation link paths', () => {
        renderHeader();
        const homeLink = screen.getByRole('link', { name: /home/i });
        const productsLink = screen.getByRole('link', { name: /products/i });
        const cartLink = screen.getByRole('link', { name: /cart/i });
        const contactLink = screen.getByRole('link', { name: /contact us/i });

        expect(homeLink).toHaveAttribute('href', '/');
        expect(productsLink).toHaveAttribute('href', '/products');
        expect(cartLink).toHaveAttribute('href', '/cart');
        expect(contactLink).toHaveAttribute('href', '/contact');
    });

    it('has admin login link to login page', () => {
        renderHeader();
        const loginLink = screen.getByRole('link', { name: /admin login/i }).closest('a');
        expect(loginLink).toHaveAttribute('href', '/login');
    });

    it('renders header element', () => {
        const { container } = renderHeader();
        expect(container.querySelector('.app-header')).toBeInTheDocument();
    });

    it('renders navigation element', () => {
        const { container } = renderHeader();
        expect(container.querySelector('nav')).toBeInTheDocument();
    });
});
