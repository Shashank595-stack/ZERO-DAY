// pages/api/refund/[id].js
export default function handler(req, res) {
  const { id } = req.query;

  // Simulated DB (replace with real DB or external PSP webhook updates)
  const refundData = {
    "TXN1001": { stage: "Transaction", eta: "Processing in 1 hour" },
    "TXN1002": { stage: "Processing", eta: "Expected by Tomorrow" },
    "TXN1003": { stage: "Settled", eta: "Refund in 2 days" },
    "TXN1004": { stage: "Refunded", eta: "Amount Credited" },
  };

  if (refundData[id]) {
    res.status(200).json(refundData[id]);
  } else {
    res.status(404).json({ stage: "Not Found", eta: "Invalid Transaction ID" });
  }
}
