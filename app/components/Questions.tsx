import React from "react";
import { BudgetField } from "./BudgetField";
import { RadioGroup } from "./RadioGroup";
import { CheckboxGroup } from "./CheckboxGroup";
import { Input } from "@/components/ui/input";
import {
	AnnualMileage,
	DriverExperience,
	FuelType,
	MaintenanceType,
	OwnershipDuration,
	PurchaseMethod,
	RoadType,
	TransmissionType,
	UsageType,
	VehicleForm,
	VehicleTrait,
} from "../types/vehicleForm";

interface QuestionConfig {
	title: string;
	description?: string;
	component: React.ReactNode;
	validate?: (
		value: string | number | string[] | boolean | null
	) => string | undefined;
}

interface SelectItem {
	value: string;
	label: string;
	description: string;
}

const validateRequired = (
	value: string | string[] | number | boolean | null
): string | undefined => {
	return value === "" || !value || (Array.isArray(value) && value.length === 0)
		? "Please select a value"
		: undefined;
};

const purchaseMethods: SelectItem[] = [
	{
		value: "Buy",
		label: "Buy",
		description: "Buy outright with either cash or a loan",
	},
	{
		value: "Finance",
		label: "Finance",
		description: "Spread the cost with monthly payments",
	},
	{
		value: "Lease",
		label: "Lease",
		description: "Fixed term contract with lower monthly payments",
	},
];
const usageTypes: SelectItem[] = [
	{
		value: "DailyCommuting",
		label: "Daily Driver",
		description: "Prioritises reliability and fuel efficiency",
	},
	{
		value: "FamilyTransport",
		label: "Family Transport",
		description: "Prioritises space, safety and comfort",
	},
	{
		value: "WeekendFun",
		label: "Weekend Fun",
		description: "Prioritises performance and handling",
	},
	{
		value: "WorkVehicle",
		label: "Work Vehicle",
		description: "Prioritises durability, space and towing",
	},
	{
		value: "OffRoading",
		label: "Off Roading",
		description: "Prioritises 4x4 abilities and ground clearance",
	},
];
const roadTypes: SelectItem[] = [
	{
		value: "City",
		label: "City",
		description: "Driving in a city",
	},
	{
		value: "Motorway",
		label: "Motorway",
		description: "Driving long distance or mainly on the motorway",
	},
	{
		value: "Mix",
		label: "Mix",
		description: "A mix of city and motorway driving",
	},
];
const annualMileages: SelectItem[] = [
	{
		value: "<=5000",
		label: "Upto 5,000 miles",
		description: "Fuel economy may not be so important",
	},
	{
		value: "5001-15000",
		label: "5,000 - 15,000 miles",
		description: "Balance between economy and performance",
	},
	{
		value: ">15000",
		label: "15,001+ miles",
		description: "Efficiency and reliability are important",
	},
];
const fuelTypes: SelectItem[] = [
	{
		value: "Petrol",
		label: "Petrol",
		description: "Best for short journeys and usually cheapest",
	},
	{
		value: "Diesel",
		label: "Diesel",
		description: "Best for long journeys and usually more expensive",
	},
	{
		value: "Hybrid/PHEV",
		label: "Hybrid/PHEV",
		description:
			"Can be more fuel efficient that petrols vehicles and benefit from lower road tax",
	},
	{
		value: "Electric",
		label: "Electric",
		description: "Great for city driving or short distance driving",
	},
	{
		value: "NoPreference",
		label: "No preference",
		description: "Great for city driving or short distance driving",
	},
];
const transmissionTypes: SelectItem[] = [
	{
		value: "Automatic",
		label: "Automatic",
		description: "Easy to drive in heavy traffic",
	},
	{
		value: "Manual",
		label: "Manual",
		description: "More control over the vehicle",
	},
	{
		value: "NoPreference",
		label: "No Preference",
		description: "No specific preference for transmission",
	},
];
const ulezOptions: SelectItem[] = [
	{
		value: "1",
		label: "Yes",
		description: "Select if you drive in ULEZ zones",
	},
	{
		value: "0",
		label: "No",
		description: "Select if you do not drive in ULEZ zones",
	},
];
const loadSpaceOptions: SelectItem[] = [
	{
		value: "1",
		label: "Yes",
		description:
			"This will prioritise cars like large hatchbacks, saloons, estates and SUV's",
	},
	{
		value: "0",
		label: "No",
		description: "This will expand the options to look for",
	},
];
const vehicleTraits: SelectItem[] = [
	{
		value: "Performance",
		label: "Performance",
		description: "Speed, power and handling",
	},
	{
		value: "Comfort",
		label: "Comfort",
		description: "Low road noise and a softer ride",
	},
	{
		value: "Tech & Features",
		label: "Tech & Features",
		description: "Gadgets, SatNav, Bluetooth, Driver aids etc.",
	},
	{
		value: "Value",
		label: "Value",
		description: "Offers a lot of features as standard",
	},
	{
		value: "Aesthetics",
		label: "Aesthetics",
		description: "Luxury, status, curb appeal",
	},
	{
		value: "Reliability",
		label: "Reliability",
		description: "Durable and has low maintenance costs",
	},
];
const maintenanceTypes: SelectItem[] = [
	{
		value: "Owner",
		label: "Owner",
		description: "If you will be maintaining the car yourself",
	},
	{
		value: "Professional",
		label: "Professional",
		description: "You will take the car to a professional garage",
	},
	{
		value: "Mix",
		label: "Owner & Professional",
		description:
			"You will do some maintenance but also take to a garage for bigger jobs",
	},
];
const driverExperiences: SelectItem[] = [
	{
		value: "New",
		label: "New",
		description: "Driving less than 2 years",
	},
	{
		value: "Experienced",
		label: "Experienced",
		description: "Driving more than 2 years",
	},
];
const ownershipDurations: SelectItem[] = [
	{
		value: "<12",
		label: "Upto 12 months",
		description: "Upto 12 months",
	},
	{
		value: "12-48",
		label: "Between 12 and 48 months",
		description: "Between 12 and 48 months",
	},
	{
		value: ">48",
		label: "More than 48 months",
		description: "More than 48 months",
	},
];

export const Questions = (
	formData: VehicleForm,
	updateField: (
		field: keyof VehicleForm,
		value: VehicleForm[keyof VehicleForm]
	) => void
): Record<keyof VehicleForm, QuestionConfig> => {
	return {
		purchaseMethod: {
			title: "How will you purchase the vehicle?",
			component: (
				<RadioGroup
					name="purchaseMethod"
					value={formData.purchaseMethod}
					onChange={(value: PurchaseMethod) =>
						updateField("purchaseMethod", value)
					}
					options={purchaseMethods}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		budget: {
			title: "What's your budget?",
			component: (
				<BudgetField
					value={formData.budget}
					onChange={(value: number) => updateField("budget", value)}
					purchaseMethod={formData.purchaseMethod}
				/>
			),
			validate: (value) =>
				value === 0 ? "Value must be greater than 0" : undefined,
		},
		usageType: {
			title: "How will you use the vehicle?",
			description: "Select all that apply",
			component: (
				<CheckboxGroup
					name="usageType"
					values={formData.usageType}
					onChange={(values: string[]) =>
						updateField("usageType", values as UsageType[])
					}
					options={usageTypes}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		roadType: {
			title: "What types of roads do you mainly drive on?",
			component: (
				<RadioGroup
					name="roadType"
					value={formData.roadType}
					onChange={(value: RoadType) => updateField("roadType", value)}
					options={roadTypes}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		annualMileage: {
			title: "What is your estimated annual mileage?",
			component: (
				<RadioGroup
					name="annualMileage"
					value={formData.annualMileage}
					onChange={(value: AnnualMileage) =>
						updateField("annualMileage", value)
					}
					options={annualMileages}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		fuelType: {
			title: "What is your estimated annual mileage?",
			component: (
				<RadioGroup
					name="fuelType"
					value={formData.fuelType}
					onChange={(value: FuelType) => updateField("fuelType", value)}
					options={fuelTypes}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		ulezRequired: {
			title: "Do you need ULEZ compliance?",
			description:
				"Ultra Low Emission Zone compliance requirement, please Google 'ULEZ' to find out more",
			component: (
				<RadioGroup
					name="ulezRequired"
					value={formData.ulezRequired}
					onChange={(value: boolean) => updateField("ulezRequired", value)}
					options={ulezOptions}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		transmissionType: {
			title: "What type of transmission do you prefer?",
			component: (
				<RadioGroup
					name="transmissionType"
					value={formData.transmissionType}
					onChange={(value: TransmissionType) =>
						updateField("transmissionType", value)
					}
					options={transmissionTypes}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		numberOfSeats: {
			title: "How many seats do you need?",
			component: (
				<Input
					name="numberOfSeats"
					type="numberOfSeats"
					placeholder="numberOfSeats"
					value={formData.numberOfSeats}
					onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
						updateField("numberOfSeats", e.currentTarget.value)
					}
					aria-label="Email input"
				/>
			),
			validate: (value) => validateRequired(value),
		},
		loadSpace: {
			title: "Do you require a lot of boot space?",
			component: (
				<RadioGroup
					name="loadSpace"
					value={formData.loadSpace}
					onChange={(value: boolean) => updateField("loadSpace", value)}
					options={loadSpaceOptions}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		mostImportantFactor: {
			title:
				"Pick the most important factor in chosing a vehicle (you can skip if all are equally important)?",
			component: (
				<RadioGroup
					name="mostImportantFactor"
					value={formData.mostImportantFactor}
					onChange={(value: VehicleTrait) =>
						updateField("mostImportantFactor", value)
					}
					options={vehicleTraits}
				/>
			),
		},
		leastImportantFactor: {
			title:
				"Pick the least important factor in chosing a vehicle (you can skip if all are equally important)?",
			component: (
				<RadioGroup
					name="leastImportantFactor"
					value={formData.leastImportantFactor}
					onChange={(value: VehicleTrait) =>
						updateField("leastImportantFactor", value)
					}
					options={vehicleTraits}
				/>
			),
		},
		maintenanceType: {
			title: "How do you plan to maintain the vehicle?",
			component: (
				<RadioGroup
					name="maintenanceType"
					value={formData.maintenanceType}
					onChange={(value: MaintenanceType) =>
						updateField("maintenanceType", value)
					}
					options={maintenanceTypes}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		driverExperience: {
			title: "What is your driving experience level?",
			component: (
				<RadioGroup
					name="driverExperience"
					value={formData.driverExperience}
					onChange={(value: DriverExperience) =>
						updateField("driverExperience", value)
					}
					options={driverExperiences}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		ownershipDuration: {
			title: "How long do you intend to keep the vehicle (skip if not sure)?",
			component: (
				<RadioGroup
					name="ownershipDuration"
					value={formData.ownershipDuration}
					onChange={(value: OwnershipDuration) =>
						updateField("ownershipDuration", value)
					}
					options={ownershipDurations}
				/>
			),
			validate: (value) => validateRequired(value),
		},
		email: {
			title: "Please provide your email so we can send your results.",
			component: (
				<Input
					name="email"
					type="email"
					placeholder="Email"
					value={formData.email}
					onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
						updateField("email", e.currentTarget.value)
					}
					aria-label="Email input"
				/>
			),
		},
	};
};
