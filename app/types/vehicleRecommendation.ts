export interface VehicleRecommendation {
	make: string;
	model: string;
	year: string;
	image: string;
	engine: string;
	summary: string;
	priceRange: string;
	pros: string;
	cons: string;
	estimatedAnnualRunningCosts: RunningCosts;
	topThreeForums: Links[];
	topThreeMarketplaces: Links[];
	starRating?: number;
}

export interface RunningCosts {
	insuranceGroup: string;
	mpg: string;
	roadTax: string;
	averageCostPerYear: string;
}

export interface Links {
	name: string;
	website: string;
}
