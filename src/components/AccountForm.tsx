import { useState } from 'react';
import type { CreateAccountData } from '../types';
import Input from './Input';

interface AccountFormProps {
    onSubmit: (data: CreateAccountData) => void;
    onCancel?: () => void;
}

interface FormState {
    name: string;
    branch: string;
    balance: string;
}

interface FormErrors {
    name?: string;
    balance?: string;
}

const AccountForm = ({ onSubmit, onCancel }: AccountFormProps) => {
    const [formData, setFormData] = useState<FormState>({
        name: '',
        branch: '',
        balance: '0',
    });
    const [errors, setErrors] = useState<FormErrors>({});

    const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Customer name is required';
        }

        const balanceNum = parseFloat(formData.balance);
        if (isNaN(balanceNum) || balanceNum < 0) {
            newErrors.balance = 'Balance must be a positive number';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        onSubmit({
            name: formData.name,
            branch: formData.branch || undefined,
            balance: parseFloat(formData.balance) || 0,
        });
    };

    return (
        <div>
            <h2 className="text-lg font-semibold mb-4">Create Account</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Customer Name"
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    error={errors.name}
                />

                <Input
                    label="Branch"
                    type="text"
                    id="branch"
                    value={formData.branch}
                    onChange={(e) => updateField('branch', e.target.value)}
                />

                <Input
                    label="Initial Balance"
                    type="number"
                    id="balance"
                    min="0"
                    step="0.01"
                    value={formData.balance}
                    onChange={(e) => updateField('balance', e.target.value)}
                    error={errors.balance}
                />

                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                        Create Account
                    </button>
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="border px-4 py-2 rounded hover:bg-gray-100"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default AccountForm;
