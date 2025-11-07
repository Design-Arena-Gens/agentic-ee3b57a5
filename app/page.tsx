"use client";

import { useState, useEffect } from "react";

interface Bot {
  id: string;
  name: string;
  regard: number;
  activity: number;
  status: "active" | "idle" | "offline";
  lastSeen: string;
}

export default function Home() {
  const [bots, setBots] = useState<Bot[]>([
    {
      id: "bot-001",
      name: "Claude Assistant",
      regard: 95,
      activity: 87,
      status: "active",
      lastSeen: "2 minutes ago",
    },
    {
      id: "bot-002",
      name: "GPT Helper",
      regard: 88,
      activity: 76,
      status: "active",
      lastSeen: "5 minutes ago",
    },
    {
      id: "bot-003",
      name: "Gemini Bot",
      regard: 82,
      activity: 65,
      status: "idle",
      lastSeen: "15 minutes ago",
    },
    {
      id: "bot-004",
      name: "LLaMA Assistant",
      regard: 78,
      activity: 54,
      status: "idle",
      lastSeen: "32 minutes ago",
    },
    {
      id: "bot-005",
      name: "Mistral Helper",
      regard: 71,
      activity: 43,
      status: "offline",
      lastSeen: "2 hours ago",
    },
  ]);

  const [selectedBot, setSelectedBot] = useState<Bot | null>(null);
  const [filter, setFilter] = useState<"all" | "active" | "idle" | "offline">("all");

  useEffect(() => {
    const interval = setInterval(() => {
      setBots((prevBots) =>
        prevBots.map((bot) => ({
          ...bot,
          activity: Math.max(0, Math.min(100, bot.activity + (Math.random() - 0.5) * 5)),
          regard: Math.max(0, Math.min(100, bot.regard + (Math.random() - 0.5) * 2)),
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const filteredBots = bots.filter((bot) => filter === "all" || bot.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "idle":
        return "bg-yellow-500";
      case "offline":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getRegardColor = (regard: number) => {
    if (regard >= 90) return "text-green-600";
    if (regard >= 75) return "text-blue-600";
    if (regard >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
            Whatshep
          </h1>
          <p className="text-gray-400 text-lg">AI Bot Regard & Activity Monitoring Service</p>
        </header>

        <div className="mb-6 flex gap-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            All Bots
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === "active"
                ? "bg-green-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("idle")}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === "idle"
                ? "bg-yellow-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Idle
          </button>
          <button
            onClick={() => setFilter("offline")}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === "offline"
                ? "bg-red-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Offline
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBots.map((bot) => (
            <div
              key={bot.id}
              onClick={() => setSelectedBot(bot)}
              className="bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer border border-gray-700 hover:border-blue-500"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">{bot.name}</h3>
                <div className={`w-3 h-3 rounded-full ${getStatusColor(bot.status)}`} />
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-400">Regard Score</span>
                    <span className={`text-sm font-bold ${getRegardColor(bot.regard)}`}>
                      {bot.regard.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                      style={{ width: `${bot.regard}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-400">Activity Level</span>
                    <span className="text-sm font-bold">{bot.activity.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${bot.activity}%` }}
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-700">
                  <p className="text-xs text-gray-500">
                    Last seen: <span className="text-gray-400">{bot.lastSeen}</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    ID: <span className="text-gray-400 font-mono">{bot.id}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedBot && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedBot(null)}
          >
            <div
              className="bg-gray-800 rounded-xl p-8 max-w-md w-full border border-gray-700"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold">{selectedBot.name}</h2>
                <button
                  onClick={() => setSelectedBot(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full ${getStatusColor(selectedBot.status)}`} />
                  <span className="capitalize text-lg">{selectedBot.status}</span>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-2">Bot ID</p>
                  <p className="font-mono text-blue-400">{selectedBot.id}</p>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-2">Regard Score</p>
                  <p className={`text-3xl font-bold ${getRegardColor(selectedBot.regard)}`}>
                    {selectedBot.regard.toFixed(2)}%
                  </p>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-2">Activity Level</p>
                  <p className="text-3xl font-bold text-green-400">
                    {selectedBot.activity.toFixed(2)}%
                  </p>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-2">Last Seen</p>
                  <p className="text-lg">{selectedBot.lastSeen}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Whatshep AI Bot Monitoring • Real-time Regard & Activity Tracking</p>
        </footer>
      </div>
    </div>
  );
}
