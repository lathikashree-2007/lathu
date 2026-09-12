"use client";

import { useEffect, useState } from "react";

type Discussion = {
  id: number;
  question: string;
  userName: string;
  createdAt: string;
};

export default function DiscussionsPage() {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [question, setQuestion] = useState("");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function fetchDiscussions() {
    try {
      const response = await fetch("/api/discussions");
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to load discussions");
        return;
      }

      setDiscussions(data.discussions);
    } catch (error) {
      console.error(error);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDiscussions();
  }, []);

  async function handlePost() {
    setError("");
    setMessage("");

    if (!question.trim() || !userName.trim()) {
      setError("Please enter your name and question");
      return;
    }

    setPosting(true);

    try {
      const response = await fetch("/api/discussions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          userName,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Failed to post question");
        return;
      }

      setMessage("Question posted successfully!");
      setQuestion("");
      await fetchDiscussions();
    } catch (error) {
      console.error(error);
      setError("Something went wrong");
    } finally {
      setPosting(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">

        <a href="/" className="text-blue-600 hover:underline">
          ← Back to Colleges
        </a>

        <h1 className="text-3xl font-bold mt-6">
          Community Discussions 💬
        </h1>

        <p className="text-gray-500 mt-2">
          Ask questions and share your college experiences.
        </p>

        {/* Ask Question */}
        <div className="bg-white rounded-2xl shadow p-6 mt-8">
          <h2 className="text-xl font-bold">
            Ask a Question
          </h2>

          <div className="mt-5">
            <label className="block text-sm font-medium mb-2">
              Your Name
            </label>

            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium mb-2">
              Question
            </label>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask something about colleges..."
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />
          </div>

          {error && (
            <p className="text-red-600 bg-red-50 p-3 rounded-lg mt-4">
              {error}
            </p>
          )}

          {message && (
            <p className="text-green-600 bg-green-50 p-3 rounded-lg mt-4">
              {message}
            </p>
          )}

          <button
            onClick={handlePost}
            disabled={posting}
            className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
          >
            {posting ? "Posting..." : "Post Question"}
          </button>
        </div>

        {/* Discussions */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-5">
            Recent Discussions
          </h2>

          {loading ? (
            <p>Loading discussions...</p>
          ) : discussions.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-8 text-center">
              <p className="text-gray-500">
                No questions yet. Be the first to ask!
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {discussions.map((discussion) => (
                <div
                  key={discussion.id}
                  className="bg-white rounded-xl shadow p-6"
                >
                  <h3 className="text-lg font-bold">
                    {discussion.question}
                  </h3>

                  <p className="text-gray-500 mt-3">
                    Asked by {discussion.userName}
                  </p>

                  <p className="text-gray-400 text-sm mt-1">
                    {new Date(
                      discussion.createdAt
                    ).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}