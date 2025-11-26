import React, { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  id: string;
}

export const Input = ({
  label,
  error,
  id,
  className = "",
  ...props
}: InputProps) => (
  <div className="space-y-2">
    {label && (
      <label
        htmlFor={id}
        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        {label}
      </label>
    )}
    <input
      id={id}
      className={`flex h-10 w-full rounded-md border bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200
        ${
          error
            ? "border-red-500 focus:ring-red-500"
            : "border-slate-200 dark:border-slate-800 focus:ring-blue-500 dark:focus:ring-blue-400"
        } ${className}
      `}
      {...props}
    />
    {error && (
      <p className="text-sm text-red-500 animate-in slide-in-from-top-1">
        {error}
      </p>
    )}
  </div>
);
