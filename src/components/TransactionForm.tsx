import { useState } from 'react';
import Input from './Input';

interface TransactionFormProps {
    currentBalance: number;
    onDeposit: (amount: number) => void;
    onWithdraw: (amount: number) => void;
}

const TransactionForm = ({
    currentBalance,
    onDeposit,
    onWithdraw,
}: TransactionFormProps) => {
    const [amount, setAmount] = useState('');
    const [error, setError] = useState<string>();

    const validateAmount = (): number | null => {
        const num = parseFloat(amount);
        if (!amount || isNaN(num) || num <= 0) {
            setError('Please enter a valid amount');
            return null;
        }
        setError(undefined);
        return num;
    };

    const handleDeposit = () => {
        const num = validateAmount();
        if (num === null) return;
        onDeposit(num);
        setAmount('');
    };

    const handleWithdraw = () => {
        const num = validateAmount();
        if (num === null) return;

        if (num > currentBalance) {
            setError('Insufficient funds');
            return;
        }

        onWithdraw(num);
        setAmount('');
    };

    return (
        <div>
            <h3 className="text-md font-semibold mb-3">Make a Transaction</h3>

            <p className="text-sm text-gray-600 mb-3">
                Current Balance: £{currentBalance.toFixed(2)}
            </p>

            <div className="space-y-3">
                <Input
                    label="Amount"
                    type="number"
                    id="amount"
                    min="0.01"
                    step="1"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => {
                        setAmount(e.target.value);
                        setError(undefined);
                    }}
                    error={error}
                />

                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={handleDeposit}
                        className="flex-1 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    >
                        Deposit
                    </button>
                    <button
                        type="button"
                        onClick={handleWithdraw}
                        className="flex-1 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                        Withdraw
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TransactionForm;
