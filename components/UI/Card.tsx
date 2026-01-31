import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = false,
  gradient = false,
}: CardProps) {
  return (
    <div
      className={`
      rounded-xl border border-gray-800 
      ${
        gradient
          ? "bg-gradient-to-br from-gray-900/90 to-black/90"
          : "bg-gray-900/50 backdrop-blur-sm"
      }
      ${
        hover
          ? "hover:border-[#00D2BE]/50 hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#00D2BE]/10"
          : ""
      }
      transition-all duration-300
      ${className}
    `}
    >
      {children}
    </div>
  );
}
