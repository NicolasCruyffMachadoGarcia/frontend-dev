// src/features/characters/CharacterDetail.tsx
import { useParams, Link } from 'react-router-dom';
import { useGetCharacterByIdQuery } from './charactersApi';
import { Button } from '../../components/ui/Button'; // 👈 1. Importa tu botón

export default function CharacterDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: character, isLoading, isError } = useGetCharacterByIdQuery(id!);

  if (isLoading) {
    return <p className="text-center text-slate-300 mt-10">Cargando personaje...</p>;
  }
  if (isError || !character) {
    return <p className="text-center text-red-400 mt-10">Personaje no encontrado.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4 text-slate-100">
      <div className="bg-slate-800 rounded-lg shadow-lg p-6 flex flex-col md:flex-row gap-8 items-center">
        <img 
          src={character.image} 
          alt={character.name} 
          className="w-48 h-48 rounded-full border-4 border-cyan-400" 
        />
        <div className='text-center md:text-left'>
          <h1 className="text-4xl font-bold">{character.name}</h1>
          <p className="text-xl text-slate-400">{character.species} - {character.status}</p>
          <p className="text-md mt-2">
            <span className='font-semibold'>Origen:</span> {character.origin.name}
          </p>
          <p className="text-md">
            <span className='font-semibold'>Ubicación actual:</span> {character.location.name}
          </p>
        </div>
      </div>
      
      <Button as={Link} to="/" intent="secondary" className="mt-8">
        &larr; Volver a la lista
      </Button>
    </div>
  );
}