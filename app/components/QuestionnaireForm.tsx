import React, { useState } from "react";
import { Button } from "./Button";
import { Progress } from "./Progress";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VehicleForm, FormStep, INITIAL_FORM_DATA } from "../types/vehicleForm";
import { Questions } from "./Questions";
import { VehicleRecommendation } from "../types/vehicleRecommendation";
import { RecommendationsList } from "./RecommendationsList";
import { Spinner } from "@/components/ui/spinner";

const STEPS: FormStep[] = Object.keys(INITIAL_FORM_DATA) as FormStep[];

export const QuestionnaireForm: React.FC = () => {
	const [formData, setFormData] = useState<VehicleForm>(INITIAL_FORM_DATA);
	const [currentStepIndex, setCurrentStepIndex] = useState(0);
	const [errors, setErrors] = useState<Partial<Record<FormStep, string>>>({});
	const [recommendations, setRecommendations] = useState<
		VehicleRecommendation[]
	>([]);
	const [loading, setLoading] = useState(false);

	const updateField = (
		field: keyof VehicleForm,
		value: VehicleForm[keyof VehicleForm]
	) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
		setErrors((prev) => ({ ...prev, [field]: undefined }));
	};

	const questions = Questions(formData, updateField);
	const currentStep = STEPS[currentStepIndex];
	const currentQuestion = questions[currentStep];

	const handleNext = () => {
		const error = currentQuestion.validate?.(formData[currentStep]);
		if (error) {
			setErrors((prev) => ({ ...prev, [currentStep]: error }));
			return;
		}

		if (currentStepIndex < STEPS.length - 1) {
			setCurrentStepIndex((prev) => prev + 1);
		} else {
			handleSubmit();
		}
	};

	const handlePrevious = () => {
		if (currentStepIndex > 0) {
			setCurrentStepIndex((prev) => prev - 1);
		}
	};

	const handleSubmit = async () => {
		setLoading(true);
		try {
			const response = await fetch("/api/submit", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(formData),
			});

			const data = await response.json();
			setRecommendations(data);
		} catch (error) {
			console.error("Error submitting form:", error);
		} finally {
			setLoading(false);
		}
	};

	const resetQuestionnaire = () => {
		setRecommendations([]);
		setCurrentStepIndex(0);
		const data = INITIAL_FORM_DATA;
		data.email = formData.email; // preserve email from previous request
		setFormData(data);
	};

	return (
		<div className="mx-auto">
			{loading ? (
				<Spinner
					size="xLarge"
					className="text-blue-600">
					<span className="pt-2">Abra cadabra!</span>
				</Spinner>
			) : recommendations.length === 0 ? (
				<>
					<h1 className="text-3xl font-bold text-gray-900 mb-6">
						Not sure what car to buy?
					</h1>
					<p className="text-xl mb-12 max-w-2xl mx-auto">
						Fill in the questionnaire below and AutoWiz will do the rest.
					</p>
					<div className="bg-white rounded-lg shadow-lg p-6 text-left">
						<h2 className="text-2xl font-semibold mb-2 items-start">
							{currentQuestion.title}
						</h2>

						{currentQuestion.description && (
							<p className="text-gray-600 mb-6">
								{currentQuestion.description}
							</p>
						)}

						<div className="mb-8">
							{currentQuestion.component}
							{errors[currentStep] && (
								<p className="mt-2 text-red-500 text-sm">
									{errors[currentStep]}
								</p>
							)}
						</div>

						<div className="flex justify-between">
							<Button
								variant="outline"
								onClick={handlePrevious}
								disabled={currentStepIndex === 0}>
								<ChevronLeft className="w-4 h-4 mr-2" />
								Previous
							</Button>

							<Button onClick={handleNext}>
								{currentStepIndex === STEPS.length - 1 ? "Submit" : "Next"}
								{currentStepIndex !== STEPS.length - 1 && (
									<ChevronRight className="w-4 h-4 ml-2" />
								)}
							</Button>
						</div>
					</div>
					<Progress
						value={currentStepIndex + 1}
						max={STEPS.length}
					/>
				</>
			) : (
				<RecommendationsList
					recommendations={recommendations}
					resetQuestionnaire={resetQuestionnaire}
				/>
			)}
		</div>
	);
};
