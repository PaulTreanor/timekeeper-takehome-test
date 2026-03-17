import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AccountList from './AccountList';

describe('AccountList', () => {
    it('renders account names', () => {
        const accounts = [
            { id: 1, name: 'John Doe', branch: 'Downtown', balance: 1000 },
            { id: 2, name: 'Jane Smith', balance: 500 },
        ];

        render(
            <AccountList
                accounts={accounts}
                onSelectAccount={vi.fn()}
            />
        );

        expect(screen.getByText('John Doe - Downtown')).toBeInTheDocument();
        expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    });
});
