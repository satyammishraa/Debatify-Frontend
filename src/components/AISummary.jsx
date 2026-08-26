import React, { useState } from "react";
import { generateDebateSummary } from "../api/aiApi";

const AISummary = ({ debateId }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerateSummary = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await generateDebateSummary(debateId);

      setSummary(data);
    } catch (err) {
      console.error("AI Summary Error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to generate AI summary"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 my-6">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          🤖 AI Debate Summary
        </h2>

        <p className="text-gray-500 mt-1">
          Get an AI-generated analysis of this debate and its arguments.
        </p>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerateSummary}
        disabled={loading}
        className={`px-6 py-3 rounded-lg font-semibold text-white transition ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "🤖 Generating Summary..." : "Generate AI Summary"}
      </button>

      {/* Error */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg">
          {error}
        </div>
      )}

      {/* AI Result */}
      {summary && (
        <div className="mt-6 space-y-6">

          {/* Summary */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Summary
            </h3>

            <p className="text-gray-700 leading-relaxed">
              {summary.summary}
            </p>
          </div>

          {/* Key Points */}
          {summary.keyPoints?.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                Key Points
              </h3>

              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {summary.keyPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Arguments For */}
          {summary.argumentsFor?.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-green-700 mb-2">
                Arguments For
              </h3>

              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {summary.argumentsFor.map((argument, index) => (
                  <li key={index}>{argument}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Arguments Against */}
          {summary.argumentsAgainst?.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-red-700 mb-2">
                Arguments Against
              </h3>

              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {summary.argumentsAgainst.map((argument, index) => (
                  <li key={index}>{argument}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Disagreements */}
          {summary.disagreements?.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-orange-600 mb-2">
                Key Disagreements
              </h3>

              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                {summary.disagreements.map((disagreement, index) => (
                  <li key={index}>{disagreement}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Conclusion */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Conclusion
            </h3>

            <p className="text-gray-700 leading-relaxed">
              {summary.conclusion}
            </p>
          </div>

        </div>
      )}
    </div>
  );
};

export default AISummary;