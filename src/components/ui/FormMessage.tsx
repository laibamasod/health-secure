import React from "react";

interface FormMessageProps {
  type: "success" | "error";
  message: string | null;
  className?: string;
}

const baseStyles =
  "mb-4 text-center rounded px-4 py-2 border text-sm transition-all";

const typeStyles: Record<"success" | "error", string> = {
  success:
    "text-green-700 bg-green-100 border-green-300",
  error:
    "text-red-600 bg-red-100 border-red-300",
};

const FormMessage: React.FC<FormMessageProps> = ({ type, message, className }) => {
  if (!message) return null;
  return (
    <div className={`${baseStyles} ${typeStyles[type]} ${className ?? ""}`.trim()}>
      {message}
    </div>
  );
};

export default FormMessage; 