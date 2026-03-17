export interface AccountFormErrors {
    name?: string;
    balance?: string;
}

export interface AccountFormData {
    name: string;
    balance: string;
}

export const validateAccountForm = (formData: AccountFormData): AccountFormErrors => {
    const errors: AccountFormErrors = {};

    if (!formData.name.trim()) {
        errors.name = 'Customer name is required';
    }

    const balanceNum = parseFloat(formData.balance);
    if (isNaN(balanceNum) || balanceNum < 0) {
        errors.balance = 'Balance must be a positive number';
    }

    return errors;
};
