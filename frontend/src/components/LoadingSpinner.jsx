// LoadingSpinner.jsx
import React from "react";
import { Loader2 } from "lucide-react";

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-75">
      <Loader2 size={32} className="text-primary animate-spin" />
    </div>
  );
}

export default LoadingSpinner;