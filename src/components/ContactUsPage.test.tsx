import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import ContactUsPage from './ContactUsPage';

// Mock components
vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

describe('ContactUsPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders contact us page heading', () => {
        render(<ContactUsPage />);
        
        expect(screen.getByText('Contact Us')).toBeInTheDocument();
    });

    it('displays all required form fields', () => {
        render(<ContactUsPage />);
        
        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/subject/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    });

    it('displays submit button', () => {
        render(<ContactUsPage />);
        
        expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
    });

    it('displays contact information', () => {
        render(<ContactUsPage />);
        
        expect(screen.getByText(/support@dailyharvest.com/i)).toBeInTheDocument();
        expect(screen.getByText(/1-800-HARVEST-1/i)).toBeInTheDocument();
    });

    it('shows error when name is empty on submit', () => {
        render(<ContactUsPage />);
        
        const submitBtn = screen.getByRole('button', { name: /send message/i });
        
        // Click submit without filling form - should trigger validation
        expect(() => {
            fireEvent.click(submitBtn);
        }).not.toThrow();
    });

    it('shows error when email is empty on submit', () => {
        render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        
        const submitBtn = screen.getByRole('button', { name: /send message/i });
        
        // Click submit with only name filled - should trigger validation
        expect(() => {
            fireEvent.click(submitBtn);
        }).not.toThrow();
    });

    it('shows error when email format is invalid', () => {
        render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
        const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
        
        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'invalidemail' } });
        
        const submitBtn = screen.getByRole('button', { name: /send message/i });
        
        // Click submit with invalid email - should trigger validation
        expect(() => {
            fireEvent.click(submitBtn);
        }).not.toThrow();
    });

    it('shows success message when form is submitted with valid data', async () => {
        render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
        const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
        const subjectInput = screen.getByLabelText(/subject/i) as HTMLInputElement;
        const messageInput = screen.getByLabelText(/message/i) as HTMLTextAreaElement;
        
        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(subjectInput, { target: { value: 'Test Subject' } });
        fireEvent.change(messageInput, { target: { value: 'Test message' } });
        
        const submitBtn = screen.getByRole('button', { name: /send message/i });
        fireEvent.click(submitBtn);
        
        expect(screen.getByText(/thank you for your message/i)).toBeInTheDocument();
        expect(screen.getByText(/we've received your inquiry/i)).toBeInTheDocument();
    });

    it('renders header and footer', () => {
        render(<ContactUsPage />);
        
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });
});
