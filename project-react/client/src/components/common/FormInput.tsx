import React from "react";

interface FormInputProps {
  label: string;
  type: string;
  id: string;
  name?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
  placeholder?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  type,
  id,
  name,
  value,
  onChange,
  required = false,
  className = "border border-gray-300 px-4 py-2 rounded w-full focus:outline-none focus:border-blue-500",
  placeholder,
}) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-800 mb-2" htmlFor={id}>
        {label}:
      </label>
      <input
        className={className}
        type={type}
        id={id}
        name={name || id}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
      />
    </div>
  );
};
