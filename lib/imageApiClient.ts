import { VehicleRecommendation } from "@/app/types/vehicleRecommendation";

export default async function GetImages(
	vehicleRecommendations: VehicleRecommendation[]
): Promise<void> {
	const API_KEY = process.env.GOOGLE_API_KEY;
	const SEARCH_ENGINE_ID = process.env.GOOGLE_CSE_ID;

	try {
		vehicleRecommendations.forEach(async (x) => {
			debugger;
			const searchQuery = `${x.year}+${x.make}+${x.model}+stock+exterior`;
			const url = `https://www.googleapis.com/customsearch/v1?q=${searchQuery}&cx=${SEARCH_ENGINE_ID}&searchType=image&imgType=photo&gl=GB&key=${API_KEY}`;
			const response = await fetch(url);
			const data = await response.json();
			x.image = data.items[0].link;
		});
	} catch (error) {
		throw error;
	}
}
