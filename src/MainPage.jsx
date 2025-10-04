import React, { useState } from "react";
import { CiLocationArrow1 } from "react-icons/ci";
import { FiArrowUpRight } from "react-icons/fi";
import { axiosInstance } from "./lib/axios";

const sampleMessage = [
  {
    type: "event",
    title: "Team Meeting",
    time: "2025-10-03T14:00:00Z",
    duration: 60,
    attendees: ["john@example.com", "jane@example.com"],
    description: "Discuss project updates",
    isCompleted: false,
  },
  {
    type: "event",
    title: "Code Review",
    time: "2025-09-30T10:00:00Z",
    duration: 45,
    attendees: ["dev@example.com"],
    description: null,
    isCompleted: true,
  },
  {
    type: "message",
    message: "Don't forget to send the meeting notes.",
  },
];

const MainPage = () => {
    const [prompt, setPrompt] = useState("")
  const [messages, setMessages] = useState(sampleMessage);

  const handleMessgaes = async () => {
    try {
        const res = await axiosInstance.post(`/chat?${prompt}`)
        console.log(res);
        
    } catch (error) {
        console.log(error);
    }
  }

  // Split events and messages for display order
  const events = messages.filter((m) => m.type === "event");
  const messageCards = messages.filter((m) => m.type === "message");

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="bg-neutral-900 min-h-screen px-12 py-8 text-white font-serif">
      <h1 className="text-5xl font-bold mb-10">Welcome</h1>

      {/* Events Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-2xl border font-sans ${
              event.isCompleted
                ? "border-green-700/30 bg-neutral-800/20 shadow-black/40 shadow-sm"
                : "border-blue-700/30 bg-neutral-800/20 shadow-black/40 shadow-sm"
            } shadow-md hover:shadow-xl transition`}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-semibold">{event.title}</h2>
              <span
                className={`text-sm px-3 py-1 rounded-full ${
                  event.isCompleted
                    ? "bg-green-700/40 text-green-300"
                    : "bg-blue-700/40 text-blue-300"
                }`}
              >
                {event.isCompleted ? "Completed" : "Upcoming"}
              </span>
            </div>

            <div className="text-sm text-gray-300">
              <p>
                <strong>Time:</strong> {formatDate(event.time)}
              </p>
              <p>
                <strong>Duration:</strong> {event.duration} mins
              </p>
              {event.attendees?.length > 0 && (
                <p>
                  <strong>Attendees:</strong> {event.attendees.join(", ")}
                </p>
              )}
              {event.description && (
                <p className="mt-2 text-gray-400 italic">
                  “{event.description}”
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Messages Section */}
      {messageCards.length > 0 && (
        <div className="mt-10 space-y-4">
          {messageCards.map((msg, idx) => (
            <div
              key={idx}
              className="bg-neutral-800 border border-neutral-700 rounded-xl px-5 py-3 text-gray-200 shadow-sm hover:shadow-md transition"
            >
              💬 {msg.message}
            </div>
          ))}
        </div>
      )}

      <div className="flex">
        <input onChange={(e) => setPrompt(e.target.value)} value={prompt} type="text" className=" absolute -bottom-12 border p-4 w-[88%] rounded-xl border-neutral-700 placeholder:text-neutral-400 text-lg" placeholder="Enter your message" />
        <button  className=" absolute right-14 -bottom-12 border border-neutral-400 p-4 rounded-full bg-white text-neutral-800"><FiArrowUpRight size={24} /></button>
      </div>
    </div>
  );
};

export default MainPage;
