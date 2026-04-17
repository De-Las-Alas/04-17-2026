import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import ReviewModal from './ReviewModal';

const mockProduct = {
    id: '1',
    name: 'Test Product',
    price: 29.99,
    image: 'test.jpg',
    description: 'A test product',
    inStock: true,
    reviews: [
        { author: 'John', comment: 'Great product!', date: '2025-01-01T00:00:00Z' }
    ]
};

describe('ReviewModal', () => {
    const mockOnClose = vi.fn();
    const mockOnSubmit = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    const renderModal = (product = mockProduct) => {
        return render(
            <ReviewModal product={product} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );
    };

    it('renders nothing when product is null', () => {
        const { container } = render(
            <ReviewModal product={null} onClose={mockOnClose} onSubmit={mockOnSubmit} />
        );
        expect(container.firstChild).toBeNull();
    });

    it('renders modal backdrop', () => {
        const { container } = renderModal();
        expect(container.querySelector('.modal-backdrop')).toBeInTheDocument();
    });

    it('displays product name in heading', () => {
        renderModal();
        expect(screen.getByText(/reviews for test product/i)).toBeInTheDocument();
    });

    it('displays close button', () => {
        const { container } = renderModal();
        expect(container.querySelector('.close-button')).toBeInTheDocument();
    });

    it('calls onClose when close button is clicked', () => {
        const { container } = renderModal();
        const closeBtn = container.querySelector('.close-button') as HTMLButtonElement;
        fireEvent.click(closeBtn);
        expect(mockOnClose).toHaveBeenCalled();
    });

    it('displays existing reviews', () => {
        renderModal();
        expect(screen.getByText('Great product!')).toBeInTheDocument();
    });

    it('displays review form heading', () => {
        renderModal();
        expect(screen.getByText(/leave a review/i)).toBeInTheDocument();
    });

    it('has author name input field', () => {
        renderModal();
        expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument();
    });

    it('has review textarea field', () => {
        renderModal();
        expect(screen.getByPlaceholderText('Your review')).toBeInTheDocument();
    });

    it('has submit button', () => {
        renderModal();
        expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
    });

    it('displays "No reviews yet" when there are no reviews', () => {
        const productNoReviews = { ...mockProduct, reviews: [] };
        renderModal(productNoReviews);
        expect(screen.getByText(/no reviews yet/i)).toBeInTheDocument();
    });

    it('calls onClose when modal backdrop is clicked', () => {
        const { container } = renderModal();
        const backdrop = container.querySelector('.modal-backdrop') as HTMLDivElement;
        fireEvent.click(backdrop);
        expect(mockOnClose).toHaveBeenCalled();
    });
});
