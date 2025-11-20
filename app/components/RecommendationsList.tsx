/* eslint-disable @next/next/no-img-element */
import React from "react";
import { VehicleRecommendation } from "../types/vehicleRecommendation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface RecommendationsListProps {
	recommendations: VehicleRecommendation[];
	resetQuestionnaire: () => void;
}

export const RecommendationsList: React.FC<RecommendationsListProps> = ({
	recommendations,
	resetQuestionnaire: resetQuestionnaire,
}) => {
	return (
		<div className="flex flex-wrap w-full gap-4">
			<h1 className="text-xl mb-12 max-w-2xl mx-auto">
				Your recommendations are below!
			</h1>
			{recommendations.map((recommendation, index) => (
				<div
					key={index}
					className="w-full bg-white rounded-lg p-6 shadow-md hover:shadow-lg text-left">
					<div className="inline-block ml-4">
						<img
							className="w-12 h-12"
							src={recommendation.image.url}
							alt={recommendation.make}
						/>
					</div>
					<h3 className="text-xl font-semibold mb-3">
						Make: {recommendation.make}
					</h3>
					<h3 className="text-xl font-semibold mb-3">
						Model: {recommendation.model}
					</h3>
					<h3 className="text-xl font-semibold mb-3">
						Year: {recommendation.year}
					</h3>
					<p className="text-600">Engine: {recommendation.engine}</p>
					<p className="text-600">Price range: {recommendation.priceRange}</p>
					<p className="text-600">Pro&apos;s: {recommendation.pros}</p>
					<p className="text-600">Con&apos;s: {recommendation.cons}</p>
					<p className="text-600">Summary: {recommendation.summary}</p>
					<div className="text-600">
						Annual Running Costs (Estimated):
						<ul className="list-disc pl-5 mb-2">
							<li>MPG: {recommendation.estimatedAnnualRunningCosts.mpg}</li>
							<li>
								Annual Road Tax:{" "}
								{recommendation.estimatedAnnualRunningCosts.roadTax}
							</li>
							<li>
								Insurance Group:{" "}
								{recommendation.estimatedAnnualRunningCosts.insuranceGroup}
							</li>
							<li>
								Maintenance/Repairs:{" "}
								{recommendation.estimatedAnnualRunningCosts.averageCostPerYear}
							</li>
						</ul>
					</div>
					<div className="text-600">
						Best forums:
						<ul className="list-disc pl-5 mb-2">
							{recommendation.topThreeForums.map((forum, index) => (
								<li key={index}>
									{forum.name} -{" "}
									<a
										href={forum.website}
										target="_blank"
										rel="noopener noreferrer"
										className="text-blue-500 hover:underline">
										{forum.website}
									</a>
								</li>
							))}
						</ul>
					</div>
					<div className="text-600">
						Where to buy:
						<ul className="list-disc pl-5">
							{recommendation.topThreeMarketplaces.map((marketplace, index) => (
								<li key={index}>
									{marketplace.name} -{" "}
									<Link
										href={marketplace.website}
										target="_blank"
										rel="noopener noreferrer"
										className="text-blue-500 hover:underline">
										{marketplace.website}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>
			))}
			<div className="flex justify-end">
				<Button onClick={resetQuestionnaire}>New search</Button>
			</div>
		</div>
	);
};
