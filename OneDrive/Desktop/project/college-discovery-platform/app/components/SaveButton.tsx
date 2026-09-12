"use client";

import { useState } from "react";

type SaveButtonProps = {
  collegeId: number;
};

export default function SaveButton({ collegeId }: SaveButtonProps) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login first");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const response = await fetch("/api/saved-colleges", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          collegeId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 409) {
          setSaved(true);
        } else {
          setError(data.error || "Failed to save college");
        }
        return;
      }

      setSaved(true);
    } catch (error) {
      console.error(error);
      setError("Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleSave}
        disabled={saving || saved}
        className={`px-4 py-2 rounded-lg font-semibold ${
          saved
            ? "bg-green-100 text-green-700"
            : "bg-pink-600 text-white hover:bg-pink-700"
        }`}
      >
        {saving ? "Saving..." : saved ? "♥ Saved" : "♡ Save"}
      </button>

      {error && (
        <p className="text-red-500 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  );
}