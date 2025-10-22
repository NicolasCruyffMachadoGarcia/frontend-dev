// src/features/characters/CharacterList.tsx
import { Link } from "react-router-dom";
import { useState, useEffect, forwardRef } from "react";
import type { HTMLAttributes } from "react"; // Separate type import // 👈 Importa HTMLAttributes
import { useGetCharactersQuery } from "./charactersApi";
import type { Character } from "../../types";
import { Button } from "../../components/ui/Button";
import { VirtuosoGrid } from 'react-virtuoso';

// El ListComponent está bien así
const ListComponent = forwardRef<HTMLDivElement>((props, ref) => (
  <div {...props} ref={ref} />
));

// 👇 ¡AQUÍ ESTÁ LA CORRECCIÓN! Le decimos que acepta props de HTMLDivElement 👇
const ItemComponent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ children, ...props }, ref) => (
    <div {...props} ref={ref}>
      {children}
    </div>
  )
);

interface CharacterListProps {
  search?: string;
}

export default function CharacterList({ search }: CharacterListProps) {
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [search]);
  const { data, error, isLoading } = useGetCharactersQuery({ page, name: search ?? "" });

  if (isLoading) return <p className="text-center my-10">Cargando...</p>;
  if (error) return <p className="text-center my-10 text-red-400">Error al cargar personajes</p>;

  const characters = data?.results || [];
  const info = data?.info || {};

  return (
    <div className="w-full mt-10 px-4">
      <div style={{ height: 'calc(100vh - 250px)' }}>
        {characters.length > 0 ? (
          <VirtuosoGrid
            key={`${search}-${page}`}
            totalCount={characters.length}
            components={{ List: ListComponent, Item: ItemComponent }} // Ahora sí son compatibles
            listClassName="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 my-6"
            itemContent={(index) => {
              const char = characters[index] as Character;
              return (
                <Link to={`/character/${char.id}`}>
                  <div className="bg-slate-700 p-4 rounded-2xl shadow-md cursor-pointer hover:scale-105 hover:shadow-[0_0_20px_#00ff88] transition-all duration-300 h-full">
                    <img src={char.image} alt={char.name} className="w-full h-48 object-cover rounded-xl mb-3" />
                    <h2 className="text-lg font-bold">{char.name}</h2>
                    <p className="text-gray-400">{char.species}</p>
                  </div>
                </Link>
              );
            }}
          />
        ) : (
          <p className="text-gray-400 text-center col-span-full">No se encontraron personajes 😢</p>
        )}
      </div>

      {/* La paginación no cambia */}
      <div className="flex flex-col items-center gap-4 mb-20">
        <div className="flex items-center gap-4">
          <Button onClick={() => setPage(page - 1)} disabled={!info.prev} intent="secondary">
            ← Anterior
          </Button>
          <span className="text-gray-300 font-semibold">Página {page} de {info?.pages ?? "?"}</span>
          <Button onClick={() => setPage(page + 1)} disabled={!info.next} intent="secondary">
            Siguiente →
          </Button>
        </div>
      </div>
    </div>
  );
}