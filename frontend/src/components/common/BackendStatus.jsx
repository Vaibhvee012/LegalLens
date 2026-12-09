
import { useEffect, useState } from "react";
import { checkBackendHealth } from "../../services/healthService";

function BackendStatus() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const verifyBackend = async () => {
      try {
        const data = await checkBackendHealth();
        setStatus(data.success ? "connected" : "disconnected");
      } catch (error) {
        console.error("Backend connection failed:", error);
        setStatus("disconnected");
      }
    };

    verifyBackend();
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm">
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          status === "connected"
            ? "bg-green-500"
            : status === "checking"
            ? "bg-yellow-500"
            : "bg-red-500"
        }`}
      />

      <span className="text-gray-600">
        {status === "connected"
          ? "Backend Connected"
          : status === "checking"
          ? "Checking Backend..."
          : "Backend Disconnected"}
      </span>
    </div>
  );
}

export default BackendStatus;
