import { forwardRef, ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: LucideIcon;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      icon: Icon,
      error,
      helperText,
      fullWidth = true,
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <div className={`${fullWidth ? "w-full" : ""}`}>
        {label && (
          <label className="block text-sm font-medium text-gray-400 mb-2">
            {label}
          </label>
        )}

        <div className="relative">
          {Icon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <Icon size={20} />
            </div>
          )}

          <input
            ref={ref}
            className={`
              w-full px-4 py-3 bg-gray-900/50 border rounded-lg text-white 
              placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00D2BE]
              transition-all duration-200
              ${Icon ? "pl-11" : ""}
              ${
                error
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/50"
                  : "border-gray-800 focus:border-[#00D2BE]"
              }
              ${className}
            `}
            {...props}
          />
        </div>

        {(error || helperText) && (
          <p
            className={`mt-2 text-sm ${error ? "text-red-400" : "text-gray-400"}`}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
