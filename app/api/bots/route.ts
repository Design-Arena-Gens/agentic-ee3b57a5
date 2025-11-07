import { NextResponse } from "next/server";

export async function GET() {
  const bots = [
    {
      id: "bot-001",
      name: "Claude Assistant",
      regard: 95,
      activity: 87,
      status: "active",
      lastSeen: new Date().toISOString(),
    },
    {
      id: "bot-002",
      name: "GPT Helper",
      regard: 88,
      activity: 76,
      status: "active",
      lastSeen: new Date().toISOString(),
    },
    {
      id: "bot-003",
      name: "Gemini Bot",
      regard: 82,
      activity: 65,
      status: "idle",
      lastSeen: new Date().toISOString(),
    },
  ];

  return NextResponse.json(bots);
}

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    success: true,
    bot: {
      id: `bot-${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
    },
  });
}
