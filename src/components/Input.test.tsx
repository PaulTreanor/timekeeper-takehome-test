import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Input from './Input';

describe('Input', () => {
    it('renders label and input', () => {
        render(<Input label="Email" id="email" />);

        expect(screen.getByLabelText('Email')).toBeInTheDocument();
    });

    it('shows asterisk for required fields', () => {
        render(<Input label="Name" id="name" required />);

        expect(screen.getByText(/name \*/i)).toBeInTheDocument();
    });

    it('displays error message', () => {
        render(<Input label="Email" id="email" error="Invalid email" />);

        expect(screen.getByText('Invalid email')).toBeInTheDocument();
    });

    it('applies red border when error present', () => {
        render(<Input label="Email" id="email" error="Invalid email" />);

        const input = screen.getByLabelText(/email/i);
        expect(input.className).toContain('border-red-500');
    });
});
