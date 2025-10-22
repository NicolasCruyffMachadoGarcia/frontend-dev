// src/components/ui/Select.tsx
import { twMerge } from 'tailwind-merge';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

const Select = ({ className, children, ...props }: SelectProps) => {
const baseStyles = 'w-full px-3 py-2 rounded-lg bg-slate-700 text-white outline-none border border-slate-600 focus:ring-2 focus:ring-blue-500';  return <select className={twMerge(baseStyles, className)} {...props}>{children}</select>;
};

export { Select };