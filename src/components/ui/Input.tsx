// src/components/ui/Input.tsx
import { twMerge } from 'tailwind-merge';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = ({ className, ...props }: InputProps) => {
  // Estilos base para todos los inputs de la aplicación
const baseStyles = 'w-full px-3 py-2 rounded-lg bg-slate-700 text-white placeholder:text-slate-400 outline-none border border-slate-600 focus:ring-2 focus:ring-blue-500';
  // Combinamos los estilos base con cualquier clase extra que venga de fuera
  return <input className={twMerge(baseStyles, className)} {...props} />;
};

export { Input };