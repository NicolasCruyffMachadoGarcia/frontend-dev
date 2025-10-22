// src/types.ts

// 1. Esta constante define las categorías válidas en un solo lugar.
//    'as const' es clave para que TypeScript sepa que estos valores no cambiarán.
export const CATEGORIES = ["General", "Noticias", "FanArt", "Humor"] as const;

// 2. Creamos un tipo específico a partir de la constante.
//    Esto genera el tipo: "General" | "Noticias" | "FanArt" | "Humor"
export type PostCategory = typeof CATEGORIES[number];

// 3. Actualizamos tu interfaz 'Post' para usar el nuevo tipo.
export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
  email: string;
  agree: boolean;
  category: PostCategory; // 👈 Este es el cambio principal
}
export interface Character {
  id: number;
  name: string;
  status?: "Alive" | "Dead" | "unknown" | string;
  species?: string;
  type?: string;
  gender?: string;
  origin?: { name: string; url?: string } | null;
  location?: { name: string; url?: string } | null;
  image?: string;
  episode?: string[]; // <-- agregado: lista de episodios (URLs)
  url?: string;
  created?: string;
}

export interface ApiCharacterResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}