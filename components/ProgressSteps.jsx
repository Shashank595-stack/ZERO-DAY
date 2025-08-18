export default function ProgressSteps({ current }) {
  const steps = ["Transaction", "Processing", "Settled", "Refunded"];
  return (
    <div className="flex items-center justify-between mt-6 gap-2">
      {steps.map((step) => {
        const active = step === current || (current === "Refunded" && step === "Refunded");
        return (
          <div key={step} className="flex flex-col items-center w-1/4">
            <div className={`h-6 w-6 rounded-full mb-1 ${active ? "bg-green-500" : "bg-gray-300"}`} />
            <span className="text-xs">{step}</span>
          </div>
        );
      })}
    </div>
  );
}
