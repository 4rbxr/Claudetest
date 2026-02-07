import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { prompt } = body;

  if (!prompt || typeof prompt !== "string") {
    return NextResponse.json(
      { error: "A prompt describing the website is required" },
      { status: 400 }
    );
  }

  // TODO: Integrate with AI model (e.g., OpenAI, Anthropic) to generate website HTML
  // For now, return a placeholder response
  return NextResponse.json({
    success: true,
    html: `<!DOCTYPE html><html><head><title>Generated Site</title></head><body><h1>Generated from: ${prompt}</h1></body></html>`,
    message: "Website generated successfully",
  });
}
