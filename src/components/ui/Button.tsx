// src/components/ui/Button.tsx
import { cva, type VariantProps } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';
import React from 'react';

// (la definición de buttonVariants no cambia, está perfecta)
const buttonVariants = cva(
  'px-4 py-2 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      intent: {
        primary: 'bg-emerald-500 hover:bg-emerald-600 text-white',
        secondary: 'bg-slate-600 hover:bg-slate-500 text-white',
        danger: 'bg-red-600 hover:bg-red-500 text-white',
        action: 'bg-blue-600 hover:bg-blue-500 text-white',
        warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
      },
    },
    defaultVariants: {
      intent: 'secondary',
    },
  }
);

// 👇 1. HACEMOS QUE LAS PROPS SEAN GENÉRICAS 👇
// 'C' será el tipo del componente que le pasemos (ej. 'a', 'button', Link)
type ButtonProps<C extends React.ElementType> = {
  as?: C;
} & React.ComponentPropsWithoutRef<C> & VariantProps<typeof buttonVariants>;

// 👇 2. USAMOS React.forwardRef PARA CREAR EL COMPONENTE POLIMÓRFICO 👇
// Esto es una técnica profesional para construir componentes de UI reutilizables
const Button = React.forwardRef(
  <C extends React.ElementType = 'button'>(
    // 'props' ahora incluye las props del componente 'C' (como 'to' o 'href')
    { as, className, intent, ...props }: ButtonProps<C>,
    ref: React.Ref<any>
  ) => {
    // Si pasamos 'as', Component será ese componente. Si no, será 'button'.
    const Component = as || 'button';
    return (
      <Component
        ref={ref}
        className={twMerge(buttonVariants({ intent, className }))}
        {...props}
      />
    );
  }
);

// TypeScript necesita un pequeño truco para exportar el nombre correctamente
const displayName = 'Button';
Button.displayName = displayName;

export { Button };