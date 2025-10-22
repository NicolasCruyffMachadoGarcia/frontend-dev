// src/services/postsApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Post } from "../../types";

const API_URL = import.meta.env.VITE_API_URL;

export const postsApi = createApi({
  reducerPath: "postsApi",
  baseQuery: fetchBaseQuery({ baseUrl: `${API_URL}/api` }),

  tagTypes: ["Post"],
  endpoints: (builder) => ({
    // GET ALL POSTS (La Query)
    getPosts: builder.query<Post[], void>({
      query: () => "posts",
 
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Post' as const, id })),
              { type: 'Post', id: 'LIST' },
            ]
          : [{ type: 'Post', id: 'LIST' }],
    }),
    
    // GET POST BY ID (La otra Query)
    getPostById: builder.query<Post, number>({
      query: (id) => `posts/${id}`,
      // También provee un tag específico para este post individual.
      providesTags: (_result, _error, id) => [{ type: 'Post', id }],
    }),
    
    // --- MUTACIONES ---
    addPost: builder.mutation<Post, Omit<Post, "id">>({
      query: (body) => ({
        url: "posts",
        method: "POST",
        body,
      }),
      //  Cuando esta mutación tenga éxito, "invalida" la etiqueta.
      invalidatesTags: [{ type: 'Post', id: 'LIST' }],
    }),
    
    // UPDATE POST
    updatePost: builder.mutation<Post, Post>({
      query: ({ id, ...body }) => ({
        url: `posts/${id}`,
        method: "PUT",
        body,
      }),
      //  invalida la etiqueta para refrescar la lista.
    invalidatesTags: (_result, _error, { id }) => [{ type: 'Post', id }, { type: 'Post', id: 'LIST' }],
    }),
    
    // DELETE POST
    deletePost: builder.mutation<void, number>({
      query: (id) => ({
        url: `posts/${id}`,
        method: "DELETE",
      }),
      //Realiza que el post eliminado desaparezca de la lista.
      invalidatesTags: [{ type: 'Post', id: 'LIST' }],
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = postsApi;