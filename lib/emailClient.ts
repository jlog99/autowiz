import { VehicleRecommendation } from "@/app/types/vehicleRecommendation";
import { Resend } from "resend";
import { getEmailTempalte } from "./emailTemplate";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(
	email: string,
	subject: string,
	recommendations: VehicleRecommendation[]
): Promise<void> {
	const { error } = await resend.emails.send({
		from: "AutoWiz <info@recommendations.autowiz.com>",
		to: [email],
		subject: subject,
		html: getEmailTempalte(recommendations),
	});

	if (error) {
		console.log("Error sending email", error);
	}
}
