import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import HomePage from './HomePage';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

describe('HomePage', () => {
    it('renders header and footer', () => {
        render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('displays welcome heading', () => {
        render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );
        expect(screen.getByText(/welcome to the the daily harvest/i)).toBeInTheDocument();
    });

    it('displays call to action text', () => {
        render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );
        expect(screen.getByText(/check out our products page/i)).toBeInTheDocument();
    });

    it('renders main content area', () => {
        const { container } = render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );
        expect(container.querySelector('.main-content')).toBeInTheDocument();
    });

    it('renders app container', () => {
        const { container } = render(
            <BrowserRouter>
                <HomePage />
            </BrowserRouter>
        );
        expect(container.querySelector('.app')).toBeInTheDocument();
    });
});
