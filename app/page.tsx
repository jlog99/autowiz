"use client";

import { QuestionnaireForm } from "./components/QuestionnaireForm";
import Image from "next/image";

export default function Home() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
			<div className="max-w-4xl mx-auto pt-20 px-4">
				<div className="text-center">
					<h1 className="inline-block text-5xl font-bold text-gray-900 mb-6">
						AutoWiz
					</h1>
					<div className="inline-block ml-4">
						<Image
							className="w-12 h-12 text-blue-600"
							width="20"
							height="20"
							src="/wizard-hat.png"
							alt="logo"
						/>
					</div>
					<QuestionnaireForm />
				</div>
			</div>
		</div>
	);
}
