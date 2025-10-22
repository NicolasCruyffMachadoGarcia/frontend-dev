import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Character } from "../../types";

const API_URL = import.meta.env.VITE_API_URL;

export const charactersApi = createApi({
  reducerPath: "charactersApi",
  baseQuery: fetchBaseQuery({ baseUrl: `${API_URL}/api` }),
  endpoints: (builder) => ({
    getCharacters: builder.query<any, { page?: number; name?: string }>({
      query: ({ page = 1, name = "" } = {}) => `characters?page=${page}&name=${name}`,
    }),

    getCharacterById: builder.query<any, string>({
      query: (id: string) => `characters/${id}`,
    }),

    // Nuevo "súper-endpoint" que trae todos los personajes por IDs en una sola llamada
    getAllCharacters: builder.query<Character[], void>({
      query: () => {
        const allCharacterIds = [...Array(826).keys()].map(i => i + 1);
        return `characters/${allCharacterIds.join(',')}`; 
      },
    }),

  }),
});

export const {
  useGetCharactersQuery,
  useGetCharacterByIdQuery,
  useGetAllCharactersQuery,
} = charactersApi;