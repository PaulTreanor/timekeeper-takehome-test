interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

const Input = ({ label, error, id, required, ...props }: InputProps) => {
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium mb-1">
                {label}
                {required && ' *'}
            </label>
            <input
                id={id}
                {...props}
                className={`w-full border rounded p-2 ${
                    error ? 'border-red-500' : 'border-gray-300'
                }`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
    );
};

export default Input;
