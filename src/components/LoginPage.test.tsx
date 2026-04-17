import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import LoginPage from './LoginPage';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

const renderLoginPage = () => {
    return render(
        <BrowserRouter>
            <LoginPage />
        </BrowserRouter>
    );
};

describe('LoginPage', () => {
    it('renders header and footer', () => {
        renderLoginPage();
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('displays login form', () => {
        const { container } = renderLoginPage();
        expect(container.querySelector('form')).toBeInTheDocument();
    });

    it('has username input field', () => {
        renderLoginPage();
        expect(screen.getByPlaceholderText(/username/i)).toBeInTheDocument();
    });

    it('has password input field', () => {
        renderLoginPage();
        expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
    });

    it('displays login button', () => {
        renderLoginPage();
        expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    });

    it('renders main content area', () => {
        const { container } = renderLoginPage();
        expect(container.querySelector('.main-content')).toBeInTheDocument();
    });

    it('renders app container', () => {
        const { container } = renderLoginPage();
        expect(container.querySelector('.app')).toBeInTheDocument();
    });
});
