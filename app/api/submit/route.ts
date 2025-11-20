import { VehicleForm } from "@/app/types/vehicleForm";
import { VehicleRecommendation } from "@/app/types/vehicleRecommendation";
import { createRequest } from "@/lib/recommendationApiClient";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/emailClient";
import { errorHandler } from "@/lib/errorHandler";
import { getPrompt } from "@/lib/recommendationApiHelper";
import { NextRequest, NextResponse } from "next/server";
import GetImages from "@/lib/imageApiClient";

export async function POST(req: NextRequest) {
	debugger;
	const vehicleForm: VehicleForm = await req.json();

	if (!vehicleForm || !vehicleForm.email) {
		return errorHandler("No data provided or email missing");
	}

	try {
		const prompt = getPrompt(vehicleForm);
		const vehicleRecommendations = await createRequest(prompt);

		if (vehicleRecommendations.length === 0) {
			return errorHandler("API response was invalid or empty");
		}

		await GetImages(vehicleRecommendations);

		const user =
			(await prisma.user.findUnique({ where: { email: vehicleForm.email } })) ||
			(await prisma.user.create({ data: { email: vehicleForm.email } }));

		await prisma.request.create({
			data: {
				userId: user.id,
				promptText: prompt,
				Recommendations: {
					createMany: {
						data: vehicleRecommendations.map((vehicle) => ({
							json: JSON.stringify(vehicle),
						})),
					},
				},
			},
			include: {
				Recommendations: true,
			},
		});

		await sendEmail(
			vehicleForm.email,
			`Your recommendations for a ${vehicleForm.usageType.join(", ")}`,
			vehicleRecommendations
		);

		return NextResponse.json<VehicleRecommendation[]>(vehicleRecommendations);
	} catch (err) {
		return errorHandler(err);
	}
}
