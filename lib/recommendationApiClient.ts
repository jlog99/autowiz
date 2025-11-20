import OpenAI from "openai";
import { VehicleRecommendation } from "@/app/types/vehicleRecommendation";
import { ChatCompletionCreateParamsNonStreaming } from "openai/resources/index.mjs";
import { generateVehicleRecommendationResultJson } from "./recommendationApiHelper";

const openai = new OpenAI({
	baseURL: process.env.OPENAI_BASE_URL,
	apiKey: process.env.OPENAI_API_KEY,
});

const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

const systemQuery = `You are a very knowledgable UK based car sales advisor and have been tasked with helping potential buyers look for their next car. 
Please suggest 3 options that best suit the buyers requirements and map the output to the following JSON (generate an AI image for 'image' field):
{
  "vehicles": [${generateVehicleRecommendationResultJson()}]
}`;

export async function createRequest(
	prompt: string
): Promise<VehicleRecommendation[]> {
	const query: ChatCompletionCreateParamsNonStreaming = {
		model: model,
		store: true,
		messages: [
			{
				role: "system",
				content: systemQuery,
			},
			{ role: "user", content: prompt },
		],
		response_format: {
			type: "json_object",
		},
		temperature: 1, // Control randomness, this is in the middle
		max_completion_tokens: 2048, // how many tokens can be used
		top_p: 1, // alternative to temperature
		frequency_penalty: 0, // Repetition
		presence_penalty: 0, // New idea's
	};

	const completion = await openai.chat.completions.create(query);
	const { content } = completion.choices[0].message;

	if (!content) {
		console.log("Error getting data from api", completion);
		return [];
	}

	const result: VehicleRecommendation[] = JSON.parse(content).vehicles;
	return result;
}
