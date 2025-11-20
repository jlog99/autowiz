import React from "react";
import { formatCurrency } from "../../lib/utils";
import { PurchaseMethod } from "../types/vehicleForm";

interface BudgetFieldProps {
	value: number;
	onChange: (value: number) => void;
	purchaseMethod: PurchaseMethod;
}

const maxMonthlyBudget = 1000;
const maxPurchaseBudget = 100000;

export const BudgetField: React.FC<BudgetFieldProps> = ({
	value,
	onChange,
	purchaseMethod,
}) => {
	const isMonthly = purchaseMethod !== "Buy";
	const max = isMonthly ? maxMonthlyBudget : maxPurchaseBudget;
	const step = isMonthly ? 100 : 1000;

	return (
		<div className="space-y-4">
			<div className="flex justify-between items-center">
				<span className="text-lg font-medium">
					{formatCurrency(value)} {isMonthly && "per month"}
				</span>
			</div>
			{isMonthly ? (
				<input
					type="range"
					min={1}
					max={max}
					step={step}
					value={value}
					onChange={(e) => onChange(Number(e.target.value))}
					className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
				/>
			) : (
				<input
					type="number"
					min={1}
					max={max}
					value={value}
					onChange={(e) => onChange(Number(e.target.value))}
					className="w-full h-10 bg-gray-200 rounded-lg cursor-pointer"
				/>
			)}
		</div>
	);
};
