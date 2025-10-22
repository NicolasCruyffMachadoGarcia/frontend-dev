import { useParams, useNavigate } from "react-router-dom";
import { useGetPostByIdQuery } from "./postsApi";
import EditPostForm from "./EditPostForm";

export default function EditPostPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: post, isLoading, isError } = useGetPostByIdQuery(Number(id!));

  if (isLoading) {
    return <p className="text-center text-slate-300 mt-10">Cargando datos del post...</p>;
  }

  if (isError || !post) {
    return <p className="text-center text-red-400 mt-10">Error: No se pudo encontrar el post.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 text-slate-100">
      <h1 className="text-2xl font-bold mb-6">Editar Post</h1>
      
      <EditPostForm 
        post={post} 
        onDone={() => navigate("/posts")} 
      />
    </div>
  );
}