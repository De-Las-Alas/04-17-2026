import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
    it('renders footer element', () => {
        const { container } = render(<Footer />);
        expect(container.querySelector('.app-footer')).toBeInTheDocument();
    });

    it('displays copyright text', () => {
        render(<Footer />);
        expect(screen.getByText(/© 2025 The Daily Harvest/i)).toBeInTheDocument();
    });

    it('displays rights reserved text', () => {
        render(<Footer />);
        expect(screen.getByText(/all rights reserved/i)).toBeInTheDocument();
    });

    it('renders as footer element', () => {
        const { container } = render(<Footer />);
        expect(container.querySelector('footer')).toBeInTheDocument();
    });
});
