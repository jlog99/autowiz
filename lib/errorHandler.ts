import { NextResponse } from "next/server";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const errorHandler = (error: any) => {
	console.error("Error:", error);
	return NextResponse.json(
		{ error: error || "Internal Server Error" },
		{ status: 500 }
	);
};
