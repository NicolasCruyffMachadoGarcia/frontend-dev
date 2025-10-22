// src/features/posts/PostsList.tsx
import { Link } from "react-router-dom";
import { useGetPostsQuery, useDeletePostMutation } from "./postsApi";
import { toast } from "react-hot-toast";
// import { Button } from "../../components/ui/Button"; // <- opcional, comentar si da errores
import type { Post } from "../../types";

export default function PostsList() {
  const { data: posts, isLoading, isError } = useGetPostsQuery();
  const [deletePost, { isLoading: isDeleting }] = useDeletePostMutation();

  if (isLoading) return <p className="text-slate-400 text-center mt-6">Cargando posts...</p>;
  if (isError) return <p className="text-red-400 text-center mt-6">Error al cargar los posts.</p>;
  if (!posts || posts.length === 0) return <p className="text-slate-400 text-center mt-6">No hay posts aún.</p>;

  const handleDelete = (id: number, title: string) => {
    if (!window.confirm(`¿Seguro que deseas eliminar el post "${title}"?`)) return;
    const promise = deletePost(id as any).unwrap(); // cast si la mutation espera otra firma
    toast.promise(promise, {
      loading: "Eliminando...",
      success: "Post eliminado con éxito",
      error: "No se pudo eliminar el post",
    });
  };

  return (
    <div className="grid gap-4">
      {posts.map((post: Post) => (
        <div
          key={post.id}
          className="bg-slate-800 p-4 rounded-lg shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center"
        >
          <div>
            <h3 className="text-lg font-semibold text-blue-400">{post.title}</h3>
            <p className="text-slate-300 text-sm line-clamp-2">{post.body}</p>
            <p className="text-xs text-slate-500 mt-1">Por: {post.email}</p>
          </div>

          <div className="flex gap-3 mt-3 sm:mt-0">
            <Link
              to={`/posts/${post.id}`}
              className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded text-white text-sm"
            >
              Ver detalle
            </Link>

            <Link
              to={`/posts/edit/${post.id}`}
              className="bg-yellow-500 hover:bg-yellow-400 px-3 py-1 rounded text-white text-sm"
            >
              Editar
            </Link>

            <button
              onClick={() => handleDelete(post.id, post.title)}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-500 px-3 py-1 rounded text-white text-sm disabled:opacity-50"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}