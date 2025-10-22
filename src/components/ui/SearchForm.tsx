import { useState } from "react";
import { Button } from './Button'; // 👈 1. Importas tus componentes
import { Input } from './Input';

interface SearchFormProps {
  onSearch: (value: string) => void;
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim().length < 2) {
      setError("Escribe al menos 2 caracteres.");
      return;
    }
    setError("");
    onSearch(input.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md mb-8">
      
      {/* 👇 2. Aquí usas tu nuevo componente Input */}
      <Input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Buscar personaje..."
      />

      {/* 👇 3. Y aquí usas tu nuevo componente Button */}
      <Button type="submit" intent="action">
        Buscar
      </Button>

      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </form>
  );
}