import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AccountList from './AccountList';

describe('AccountList', () => {
    it('renders account names', () => {
        const accounts = [
            { id: 1, name: 'John Doe', branch: 'Downtown', balance: 1000 },
            { id: 2, name: 'Jane Smith', balance: 500 },
        ];

        render(<AccountList accounts={accounts} onSelectAccount={vi.fn()} />);

        expect(screen.getByText('John Doe - Downtown')).toBeInTheDocument();
        expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    });

    it('shows empty message when no accounts', () => {
        render(<AccountList accounts={[]} onSelectAccount={vi.fn()} />);

        expect(screen.getByText('No accounts found')).toBeInTheDocument();
    });

    it('calls onSelectAccount when account clicked', () => {
        const onSelectAccount = vi.fn();
        const accounts = [{ id: 1, name: 'John Doe', balance: 1000 }];

        render(<AccountList accounts={accounts} onSelectAccount={onSelectAccount} />);

        fireEvent.click(screen.getByText('John Doe'));

        expect(onSelectAccount).toHaveBeenCalledWith(accounts[0]);
    });

    it('highlights selected account', () => {
        const accounts = [
            { id: 1, name: 'John Doe', balance: 1000 },
            { id: 2, name: 'Jane Smith', balance: 500 },
        ];

        render(
            <AccountList
                accounts={accounts}
                selectedAccountId={1}
                onSelectAccount={vi.fn()}
            />
        );

        const selectedButton = screen.getByText('John Doe');
        expect(selectedButton.className).toContain('bg-blue-100');
    });
});
