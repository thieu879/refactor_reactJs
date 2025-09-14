import React from "react";

interface FormSelectProps {
  label: string;
  id: string;
  name?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  required?: boolean;
  options: { value: string; label: string }[];
  className?: string;
}

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  id,
  name,
  value,
  onChange,
  required = false,
  options,
  className = "border border-gray-300 px-4 py-2 rounded w-full focus:outline-none focus:border-blue-500",
}) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-800 mb-2" htmlFor={id}>
        {label}:
      </label>
      <select
        className={className}
        id={id}
        name={name || id}
        value={value}
        onChange={onChange}
        required={required}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
