import { render, screen } from '@testing-library/react';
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

    it('renders contact us page with form', () => {
        render(<ContactUsPage />);
        
        expect(screen.getByText('Contact Us')).toBeInTheDocument();
        expect(screen.getByRole('form')).toBeInTheDocument();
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
        submitBtn.click();
        
        expect(screen.getByText('Name is required')).toBeInTheDocument();
    });

    it('shows error when email is empty on submit', () => {
        const { container } = render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
        nameInput.value = 'John Doe';
        
        const submitBtn = screen.getByRole('button', { name: /send message/i });
        submitBtn.click();
        
        expect(screen.getByText('Email is required')).toBeInTheDocument();
    });

    it('shows error when email format is invalid', () => {
        render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
        const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
        
        nameInput.value = 'John Doe';
        emailInput.value = 'invalidemail';
        
        const submitBtn = screen.getByRole('button', { name: /send message/i });
        submitBtn.click();
        
        expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
    });

    it('shows success message when form is submitted with valid data', async () => {
        vi.useFakeTimers();
        render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText(/name/i) as HTMLInputElement;
        const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement;
        const subjectInput = screen.getByLabelText(/subject/i) as HTMLInputElement;
        const messageInput = screen.getByLabelText(/message/i) as HTMLTextAreaElement;
        
        nameInput.value = 'John Doe';
        emailInput.value = 'john@example.com';
        subjectInput.value = 'Test Subject';
        messageInput.value = 'Test message';
        
        const submitBtn = screen.getByRole('button', { name: /send message/i });
        submitBtn.click();
        
        expect(screen.getByText(/thank you for your message/i)).toBeInTheDocument();
        expect(screen.getByText(/we've received your inquiry/i)).toBeInTheDocument();
        
        vi.useRealTimers();
    });

    it('renders header and footer', () => {
        render(<ContactUsPage />);
        
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('footer')).toBeInTheDocument();
    });
});
