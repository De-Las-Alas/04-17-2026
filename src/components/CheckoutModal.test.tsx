import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import CheckoutModal from './CheckoutModal';

describe('CheckoutModal', () => {
    const mockOnConfirm = vi.fn();
    const mockOnCancel = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    const renderModal = () => {
        return render(
            <CheckoutModal onConfirm={mockOnConfirm} onCancel={mockOnCancel} />
        );
    };

    it('renders modal backdrop', () => {
        const { container } = renderModal();
        expect(container.querySelector('.modal-backdrop')).toBeInTheDocument();
    });

    it('renders modal content', () => {
        const { container } = renderModal();
        expect(container.querySelector('.modal-content')).toBeInTheDocument();
    });

    it('displays confirmation heading', () => {
        renderModal();
        expect(screen.getByText('Are you sure?')).toBeInTheDocument();
    });

    it('displays checkout confirmation message', () => {
        renderModal();
        expect(screen.getByText(/do you want to proceed with the checkout/i)).toBeInTheDocument();
    });

    it('displays continue checkout button', () => {
        renderModal();
        expect(screen.getByRole('button', { name: /continue checkout/i })).toBeInTheDocument();
    });

    it('displays return to cart button', () => {
        renderModal();
        expect(screen.getByRole('button', { name: /return to cart/i })).toBeInTheDocument();
    });

    it('calls onConfirm when continue button is clicked', () => {
        renderModal();
        const continueBtn = screen.getByRole('button', { name: /continue checkout/i });
        fireEvent.click(continueBtn);
        expect(mockOnConfirm).toHaveBeenCalled();
    });

    it('calls onCancel when return to cart button is clicked', () => {
        renderModal();
        const returnBtn = screen.getByRole('button', { name: /return to cart/i });
        fireEvent.click(returnBtn);
        expect(mockOnCancel).toHaveBeenCalled();
    });

    it('has correct button text', () => {
        renderModal();
        expect(screen.getByText('Continue Checkout')).toBeInTheDocument();
        expect(screen.getByText('Return to cart')).toBeInTheDocument();
    });
});
