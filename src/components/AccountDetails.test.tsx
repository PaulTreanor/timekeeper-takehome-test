import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AccountDetails from './AccountDetails';

describe('AccountDetails', () => {
    it('shows placeholder when no account selected', () => {
        render(<AccountDetails account={null} />);

        expect(screen.getByText('Select an account to view details')).toBeInTheDocument();
    });

    it('displays account details', () => {
        const account = { id: 1, name: 'John Doe', branch: 'Downtown', balance: 1500.5 };

        render(<AccountDetails account={account} />);

        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getByText('Downtown')).toBeInTheDocument();
        expect(screen.getByText('£1500.50')).toBeInTheDocument();
    });

    it('shows N/A when branch is not provided', () => {
        const account = { id: 1, name: 'Jane Smith', balance: 1000 };

        render(<AccountDetails account={account} />);

        expect(screen.getByText('N/A')).toBeInTheDocument();
    });
});
