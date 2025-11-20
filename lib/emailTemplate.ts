import { VehicleRecommendation } from "@/app/types/vehicleRecommendation";

export function getEmailTempalte(
	recommendations: VehicleRecommendation[]
): string {
	return `
		<div style="padding-bottom: 20px;">
			${recommendations
				.map(
					(recommendation) => `
				<div>
					<h3>Make: ${recommendation.make}</h3>
					<h3>Model: ${recommendation.model}</h3>
					<h3>Year range: ${recommendation.year}</h3>
					<p>Summary: ${recommendation.summary}</p>
					<p>Price range: ${recommendation.priceRange}</p>
					<p>Engine: ${recommendation.engine}</p>
					<p>Pro's: ${recommendation.pros}</p>
					<p>Con's: ${recommendation.cons}</p>
					<div>
						Annual Running Costs (Estimated):
						<ul>
							<li>MPG: ${recommendation.estimatedAnnualRunningCosts.mpg}</li>
							<li>Annual Road Tax: ${recommendation.estimatedAnnualRunningCosts.roadTax}</li>
							<li>Insurance Group: ${
								recommendation.estimatedAnnualRunningCosts.insuranceGroup
							}</li>
							<li>Maintenance/Repairs: ${
								recommendation.estimatedAnnualRunningCosts.averageCostPerYear
							}</li>
						</ul>
					</div>
					<div>
						Best forums:
						<ul>
							${recommendation.topThreeForums
								.map(
									(forum) => `
								<li>${forum.name} - <a href="${forum.website}">${forum.website}</a></li>
							`
								)
								.join("")}
						</ul>
					</div>
					<div>
						Where to buy:
						<ul>
							${recommendation.topThreeMarketplaces
								.map(
									(marketplace) => `
								<li>${marketplace.name} - <a href="${marketplace.website}">${marketplace.website}</a></li>
							`
								)
								.join("")}
						</ul>
					</div>
				</div>
			`
				)
				.join("<hr>")}
		</div>
	`;
}
