import { describe, it, expect } from 'vitest';
import { formatPrice, calculateTotal, validateEmail } from './helpers';

describe('helpers', () => {
    describe('formatPrice', () => {
        it('formats a number as USD currency', () => {
            expect(formatPrice(99.99)).toBe('$99.99');
            expect(formatPrice(1000)).toBe('$1,000.00');
        });

        it('handles zero', () => {
            expect(formatPrice(0)).toBe('$0.00');
        });

        it('handles decimal values', () => {
            expect(formatPrice(19.5)).toBe('$19.50');
        });

        it('handles large numbers', () => {
            expect(formatPrice(999999.99)).toBe('$999,999.99');
        });
    });

    describe('calculateTotal', () => {
        it('calculates total for single item', () => {
            const items = [{ price: 10, quantity: 2 }];
            expect(calculateTotal(items)).toBe(20);
        });

        it('calculates total for multiple items', () => {
            const items = [
                { price: 10, quantity: 2 },
                { price: 20, quantity: 3 }
            ];
            expect(calculateTotal(items)).toBe(80);
        });

        it('returns 0 for empty array', () => {
            expect(calculateTotal([])).toBe(0);
        });

        it('handles decimal prices', () => {
            const items = [{ price: 19.99, quantity: 2 }];
            expect(calculateTotal(items)).toBeCloseTo(39.98, 2);
        });

        it('handles quantity of 1', () => {
            const items = [{ price: 99.99, quantity: 1 }];
            expect(calculateTotal(items)).toBeCloseTo(99.99, 2);
        });
    });

    describe('validateEmail', () => {
        it('validates correct email format', () => {
            expect(validateEmail('test@example.com')).toBe(true);
            expect(validateEmail('user.name@company.co.uk')).toBe(true);
            expect(validateEmail('john+tag@domain.com')).toBe(true);
        });

        it('rejects invalid email format', () => {
            expect(validateEmail('notanemail')).toBe(false);
            expect(validateEmail('missing@domain')).toBe(false);
            expect(validateEmail('@nodomain.com')).toBe(false);
            expect(validateEmail('spaces in@email.com')).toBe(false);
        });

        it('rejects empty string', () => {
            expect(validateEmail('')).toBe(false);
        });

        it('rejects email without domain', () => {
            expect(validateEmail('user@')).toBe(false);
        });
    });
});
