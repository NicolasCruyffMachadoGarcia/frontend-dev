// src/components/ui/Textarea.tsx
import { twMerge } from 'tailwind-merge';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = ({ className, ...props }: TextareaProps) => {
const baseStyles = 'w-full px-3 py-2 rounded-lg bg-slate-700 text-white placeholder:text-slate-400 outline-none border border-slate-600 min-h-[120px] focus:ring-2 focus:ring-blue-500';  return <textarea className={twMerge(baseStyles, className)} {...props} />;
};

export { Textarea };