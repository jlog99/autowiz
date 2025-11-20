import {
	DriverExperience,
	MaintenanceType,
	PurchaseMethod,
	TransmissionType,
	VehicleForm,
} from "@/app/types/vehicleForm";
import { VehicleRecommendation } from "@/app/types/vehicleRecommendation";

export function getPrompt(form: VehicleForm): string {
	let prompt = `Hi, I am looking to ${
		form.purchaseMethod
	} a vehicle that suits the following criteria:
	- My ${
		form.purchaseMethod !== PurchaseMethod.Buy ? "monthly budget" : "budget"
	} is: ${form.budget}
	- The vehicle will be used for: ${form.usageType.join(", ")} 
	- Usual driving involves: ${form.roadType}
	- Estimated annual mileage: ${form.annualMileage}
	- Desired fuel type: ${form.fuelType}
	- ULEZ compliance required: ${form.ulezRequired ? "true" : "false"}
	- Desired transmission type: ${form.transmissionType}
	- Number of seats needed: ${form.numberOfSeats}
	- Large load space required: ${form.loadSpace ? "true" : "false"}\n`;

	if (form.transmissionType !== TransmissionType.NoPreference) {
		prompt += `- Desired transmission type: ${form.transmissionType}\n`;
	}
	if (form.mostImportantFactor !== null) {
		prompt += `- Most important factor: ${form.mostImportantFactor}\n`;
	}
	if (form.leastImportantFactor !== null) {
		prompt += `- Least important factor: ${form.leastImportantFactor}\n`;
	}
	if (form.maintenanceType !== MaintenanceType.Professional) {
		prompt += `- Easy to DIY & maintain\n`;
	}
	if (form.driverExperience === DriverExperience.New) {
		prompt += "- Suitable for a new driver\n";
	}
	if (form.ownershipDuration !== null) {
		prompt += "- Suitable for a new driver";
	}

	return prompt;
}

export function generateVehicleRecommendationResultJson(): string {
	const recommendation: VehicleRecommendation = {
		make: "",
		model: "",
		year: "",
		image: "",
		engine: "",
		priceRange: "",
		pros: "",
		cons: "",
		summary: "",
		estimatedAnnualRunningCosts: {
			insuranceGroup: "",
			mpg: "",
			averageCostPerYear: "",
			roadTax: "",
		},
		topThreeForums: [
			{
				name: "",
				website: "",
			},
		],
		topThreeMarketplaces: [
			{
				name: "",
				website: "",
			},
		],
	};

	return JSON.stringify(recommendation);
}
