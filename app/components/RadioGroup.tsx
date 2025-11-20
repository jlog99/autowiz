import React from "react";

interface Option {
	value: string;
	label: string;
	description?: string;
}

interface RadioGroupProps {
	name: string;
	value: string | boolean | null;
	onChange: (value: any) => void;
	options: Option[];
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
	options,
	value,
	onChange,
	name,
}) => {
	return (
		<div className="space-y-4">
			{options.map((option) => (
				<label
					key={option.value}
					className="flex items-start p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
					<input
						type="radio"
						name={name}
						value={option.value}
						checked={value === option.value}
						onChange={(e) => onChange(e.target.value)}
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
