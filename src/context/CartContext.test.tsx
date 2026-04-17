import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { CartContext, CartProvider } from '../context/CartContext';
import { ReactNode } from 'react';

describe('CartContext', () => {
    it('provides cart items through context', () => {
        let contextValue: any;
        const TestComponent = () => {
            contextValue = React.useContext(CartContext);
            return null;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(contextValue).toBeDefined();
        expect(contextValue.cartItems).toBeDefined();
    });

    it('provides addToCart function', () => {
        let contextValue: any;
        const TestComponent = () => {
            contextValue = React.useContext(CartContext);
            return null;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(typeof contextValue.addToCart).toBe('function');
    });

    it('provides clearCart function', () => {
        let contextValue: any;
        const TestComponent = () => {
            contextValue = React.useContext(CartContext);
            return null;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(typeof contextValue.clearCart).toBe('function');
    });

    it('provides removeFromCart function', () => {
        let contextValue: any;
        const TestComponent = () => {
            contextValue = React.useContext(CartContext);
            return null;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(typeof contextValue.removeFromCart).toBe('function');
    });

    it('provides increaseQuantity function', () => {
        let contextValue: any;
        const TestComponent = () => {
            contextValue = React.useContext(CartContext);
            return null;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(typeof contextValue.increaseQuantity).toBe('function');
    });

    it('provides decreaseQuantity function', () => {
        let contextValue: any;
        const TestComponent = () => {
            contextValue = React.useContext(CartContext);
            return null;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(typeof contextValue.decreaseQuantity).toBe('function');
    });

    it('starts with empty cart items', () => {
        let contextValue: any;
        const TestComponent = () => {
            contextValue = React.useContext(CartContext);
            return null;
        };

        render(
            <CartProvider>
                <TestComponent />
            </CartProvider>
        );

        expect(Array.isArray(contextValue.cartItems)).toBe(true);
        expect(contextValue.cartItems.length).toBe(0);
    });
});

import React from 'react';
