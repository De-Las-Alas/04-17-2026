import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import AdminPage from './AdminPage';

vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

const renderAdminPage = () => {
    return render(
        <BrowserRouter>
            <AdminPage />
        </BrowserRouter>
    );
};

describe('AdminPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders header and footer', () => {
        renderAdminPage();
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('displays admin portal heading', () => {
        renderAdminPage();
        expect(screen.getByText(/welcome to the admin portal/i)).toBeInTheDocument();
    });

    it('displays sale percent input label', () => {
        renderAdminPage();
        expect(screen.getByLabelText(/set sale percent/i)).toBeInTheDocument();
    });

    it('has sale percent input field', () => {
        renderAdminPage();
        expect(screen.getByDisplayValue('0')).toBeInTheDocument();
    });

    it('displays submit button', () => {
        renderAdminPage();
        expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
    });

    it('displays end sale button', () => {
        renderAdminPage();
        expect(screen.getByRole('button', { name: /end sale/i })).toBeInTheDocument();
    });

    it('updates input value when user types', () => {
        renderAdminPage();
        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        fireEvent.change(input, { target: { value: '25' } });
        expect(input.value).toBe('25');
    });

    it('displays error message for invalid input', () => {
        renderAdminPage();
        const input = screen.getByDisplayValue('0');
        const submitBtn = screen.getByRole('button', { name: /submit/i });

        fireEvent.change(input, { target: { value: 'invalid' } });
        fireEvent.click(submitBtn);

        expect(screen.getByText(/invalid input/i)).toBeInTheDocument();
    });

    it('clears sale and resets input when end sale is clicked', () => {
        renderAdminPage();
        const input = screen.getByDisplayValue('0') as HTMLInputElement;
        const submitBtn = screen.getByRole('button', { name: /submit/i });
        const endSaleBtn = screen.getByRole('button', { name: /end sale/i });

        fireEvent.change(input, { target: { value: '15' } });
        fireEvent.click(submitBtn);
        fireEvent.click(endSaleBtn);

        expect(input.value).toBe('0');
    });

    it('renders main content area', () => {
        const { container } = renderAdminPage();
        expect(container.querySelector('.main-content')).toBeInTheDocument();
    });

    it('renders app container', () => {
        const { container } = renderAdminPage();
        expect(container.querySelector('.app')).toBeInTheDocument();
    });
});
