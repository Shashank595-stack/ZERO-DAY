import { useState } from "react";
import ProgressSteps from "../components/ProgressSteps";

export default function Home() {
  const [transactionId, setTransactionId] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");
    setStatus(null);
    if (!transactionId) { setError("Please enter a Transaction ID."); return; }
    try {
      setLoading(true);
      const res = await fetch(`/api/refund/${transactionId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data?.eta || "Not found");
      setStatus(data);
    } catch (e) {
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-orange-500 to-red-600 text-white p-6">
      <h1 className="text-4xl font-bold mb-2">Refund Tracker</h1>
      <p className="opacity-90 mb-6 text-center">Track your refund in real-time with clear stages and ETA.</p>

      <div className="flex gap-2 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter Transaction ID (e.g., TXN1002)"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value.trim())}
          className="border rounded-lg p-3 w-full text-black"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-500 font-semibold disabled:opacity-70"
        >
          {loading ? "Checking..." : "Track"}
        </button>
      </div>

      {error && <div className="mt-4 bg-white/20 px-4 py-2 rounded">{error}</div>}

      {status && (
        <div className="mt-6 p-6 bg-white text-black shadow-lg rounded-lg w-full max-w-md text-center">
          <h2 className="text-xl font-semibold mb-2">Status: {status.stage}</h2>
          <p className="text-gray-700">{status.eta}</p>
          <ProgressSteps current={status.stage} />
          <div className="mt-6 text-left text-sm text-gray-600">
            <p>• Push notifications can be wired to this API so users are informed at each step.</p>
            <p>• Replace the in-file dataset with a real database later.</p>
          </div>
        </div>
      )}
    </div>
  );
}
