import React from 'react';

interface Option {
  value: string;
  label: string;
  description?: string;
}

interface CheckboxGroupProps {
  options: Option[];
  values: string[];
  onChange: (values: string[]) => void;
  name: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  options,
  values,
  onChange,
  name,
}) => {
  const handleChange = (value: string) => {
    const newValues = values.includes(value)
      ? values.filter(v => v !== value)
      : [...values, value];
    onChange(newValues);
  };

  return (
    <div className="space-y-4">
      {options.map((option) => (
        <label
          key={option.value}
          className="flex items-start p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
        >
          <input
            type="checkbox"
            name={name}
            value={option.value}
            checked={values.includes(option.value)}
            onChange={() => handleChange(option.value)}
            className="mt-1"
          />
          <div className="ml-3">
            <div className="font-medium">{option.label}</div>
            {option.description && (
              <div className="text-sm text-gray-500">{option.description}</div>
            )}
          </div>
        </label>
      ))}
    </div>
  );
};