// src/features/posts/PostDetail.tsx
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useGetPostByIdQuery, useDeletePostMutation } from "./postsApi";
import { Button } from "../../components/ui/Button"; // 👈 1. Importa tu botón

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: post, isLoading, isError } = useGetPostByIdQuery(Number(id!));
  const [deletePost, { isLoading: isDeleting }] = useDeletePostMutation();

  if (isLoading) {
    return <p className="text-center text-slate-300 mt-10">Cargando post...</p>;
  }
  if (isError || !post) {
    return <p className="text-center text-red-400 mt-10">Post no encontrado 😢</p>;
  }

  const handleDelete = () => {
    if (window.confirm(`¿Seguro que deseas eliminar "${post.title}"?`)) {
      const promise = deletePost(post.id).unwrap();
      toast.promise(promise, {
        loading: 'Eliminando...',
        success: () => {
          navigate("/posts");
          return "Post eliminado con éxito.";
        },
        error: "No se pudo eliminar el post.",
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-slate-800 p-6 rounded-lg shadow-lg text-slate-100">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-slate-300 mb-4 whitespace-pre-wrap">{post.body}</p>
      <p className="text-sm text-slate-500 mb-2">Categoría: {post.category}</p>
      <p className="text-sm text-slate-500">Autor: {post.email}</p>

      {/* 👇 2. Reemplaza los botones con el componente reutilizable 👇 */}
      <div className="flex gap-3 mt-6">
        <Button as={Link} to={`/posts/edit/${post.id}`} intent="warning">
          Editar
        </Button>
        <Button onClick={handleDelete} disabled={isDeleting} intent="danger">
          {isDeleting ? "Eliminando..." : "Eliminar"}
        </Button>
        <Button onClick={() => navigate(-1)} intent="secondary">
          Volver
        </Button>
      </div>
    </div>
  );
}