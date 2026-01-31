// components/UI/LoadingSpinner.tsx
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "primary" | "secondary";
  className?: string;
}

export default function LoadingSpinner({
  size = "md",
  variant = "default",
  className,
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  const variantClasses = {
    default: "text-gray-400",
    primary: "text-[#00D2BE]",
    secondary: "text-[#FF0000]",
  };

  return (
    <div className="flex items-center justify-center">
      <svg
        className={cn(
          "animate-spin",
          sizeClasses[size],
          variantClasses[variant],
          className,
        )}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
}

// Skeleton Loader Component
export function SkeletonLoader({
  count = 1,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "animate-pulse bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 rounded-lg",
            className,
          )}
          style={{
            animationDelay: `${i * 100}ms`,
            backgroundSize: "200% 100%",
            animation: "pulse 1.5s ease-in-out infinite",
          }}
        />
      ))}
    </div>
  );
}

// Mercedes F1 Inspired Loading
export function MercedesLoading() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className="h-16 w-16 border-4 border-[#00D2BE] rounded-full animate-spin">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="h-8 w-8 border-2 border-[#FF0000] rounded-full"></div>
          </div>
        </div>
        <div className="absolute -top-2 -right-2 h-4 w-4 bg-[#FF0000] rounded-full animate-ping"></div>
      </div>
      <div className="text-sm text-gray-400 animate-pulse">
        Analyzing with AI...
      </div>
    </div>
  );
}
