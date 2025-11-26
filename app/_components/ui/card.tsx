import React, { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = "", ...props }: CardProps) => (
  <div
    className={`rounded-xl border border-slate-200 bg-white text-slate-950 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-50 ${className}`}
    {...props}
  >
    {children}
  </div>
);

interface CardHeaderProps {
  title: string;
  description?: string;
}

export const CardHeader = ({ title, description }: CardHeaderProps) => (
  <div className="flex flex-col space-y-1.5 p-6">
    <h3 className="font-semibold leading-none tracking-tight text-lg">
      {title}
    </h3>
    {description && (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>
    )}
  </div>
);

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export const CardContent = ({ children, className = "" }: CardContentProps) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);
