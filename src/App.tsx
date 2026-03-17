import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import type { Account, CreateAccountData } from './types';
import { getAccounts, createAccount, updateAccount } from './api/accounts';
import AccountList from './components/AccountList';
import AccountDetails from './components/AccountDetails';
import AccountForm from './components/AccountForm';
import TransactionForm from './components/TransactionForm';

const App = () => {
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAccounts = async () => {
        try {
            setError(null);
            const data = await getAccounts();
            setAccounts(data);
        } catch (err) {
            setError('Failed to load accounts');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAccounts();
    }, []);

    const handleSelectAccount = (account: Account) => {
        setSelectedAccount(account);
        setShowCreateForm(false);
    };

    const handleCreateAccount = async (data: CreateAccountData) => {
        try {
            await createAccount(data);
            await fetchAccounts();
            setShowCreateForm(false);
            toast.success('Account created');
        } catch (err) {
            console.error('Failed to create account:', err);
            toast.error('Failed to create account');
        }
    };

    const handleDeposit = async (amount: number) => {
        if (!selectedAccount) return;

        try {
            // Spread full object - json-server PUT replaces entire resource
            const updated = await updateAccount(selectedAccount.id, {
                ...selectedAccount,
                balance: selectedAccount.balance + amount,
            });
            setSelectedAccount(updated);
            await fetchAccounts();
            toast.success(`Deposited £${amount}`);
        } catch (err) {
            console.error('Failed to deposit:', err);
            toast.error('Failed to deposit');
        }
    };

    const handleWithdraw = async (amount: number) => {
        if (!selectedAccount) return;

        try {
            const updated = await updateAccount(selectedAccount.id, {
                ...selectedAccount,
                balance: selectedAccount.balance - amount,
            });
            setSelectedAccount(updated);
            await fetchAccounts();
            toast.success(`Withdrew £${amount}`);
        } catch (err) {
            console.error('Failed to withdraw:', err);
            toast.error('Failed to withdraw');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Toaster position="top-right" />
            <header className="bg-white border-b px-6 py-4">
                <div className="flex justify-between items-center">
                    <h1 className="text-xl font-bold">TimeKeeper Bank</h1>
                    <button
                        onClick={() => setShowCreateForm(true)}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        + New Account
                    </button>
                </div>
            </header>

            <main className="flex">
                <aside className="w-64 bg-white border-r min-h-[calc(100vh-73px)] p-4">
                    {loading ? (
                        <p className="text-gray-500">Loading...</p>
                    ) : error ? (
                        <p className="text-red-500">{error}</p>
                    ) : (
                        <AccountList
                            accounts={accounts}
                            selectedAccountId={selectedAccount?.id}
                            onSelectAccount={handleSelectAccount}
                        />
                    )}
                </aside>

                <section className="flex-1 p-6">
                    {showCreateForm ? (
                        <AccountForm
                            onSubmit={handleCreateAccount}
                            onCancel={() => setShowCreateForm(false)}
                        />
                    ) : (
                        <div className="space-y-6">
                            <AccountDetails account={selectedAccount} />

                            {selectedAccount && (
                                <div className="border-t pt-6">
                                    <TransactionForm
                                        currentBalance={selectedAccount.balance}
                                        onDeposit={handleDeposit}
                                        onWithdraw={handleWithdraw}
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default App;
