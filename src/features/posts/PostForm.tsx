// src/features/posts/PostForm.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-hot-toast";
import { useAddPostMutation } from "./postsApi";
import { CATEGORIES } from "../../types";

// 👇 1. Importa TODOS tus nuevos componentes de UI 👇
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { Select } from "../../components/ui/Select";

// (El schema de Zod no cambia, está perfecto)
const postSchema = z.object({
  title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  body: z.string().min(10, "El contenido debe tener al menos 10 caracteres"),
  email: z.string().email("Debe ser un email válido"),
  category: z.enum(CATEGORIES),
  userId: z.coerce.number().min(1, "El ID de usuario es requerido"),
  agree: z.boolean().refine((v) => v, { message: "Debes aceptar los términos" }),
});

type PostFormValues = z.infer<typeof postSchema>;

export default function PostForm() {
  const [addPost, { isLoading }] = useAddPostMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<PostFormValues>({
    resolver: zodResolver(postSchema) as any,
  });

const onSubmit = async (values: PostFormValues) => {
    const promise = addPost(values).unwrap();
    
    toast.promise(promise, {
      loading: "Creando el nuevo post...", // El mensaje obligatorio
      success: (newPost) => {
        reset(); // Limpiamos el formulario
        return `¡Post "${newPost.title}" creado con éxito!`; // El mensaje de éxito
      },
      error: (err) => `Error: ${err.data?.message || "No se pudo crear el post."}`, // El mensaje de error
    });
};

  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-800 rounded-2xl p-6 shadow-lg">
      <h3 className="text-2xl font-bold mb-4 text-white">Crear nuevo post</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* 👇 2. Reemplaza todos los elementos del formulario por tus componentes 👇 */}
        <div>
          <label className="block text-sm text-gray-300 mb-1">Título</label>
          <Input {...register("title")} placeholder="Ej: Mi fanpost sobre Rick" />
          {errors.title && <p className="text-sm text-red-400 mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Contenido</label>
          <Textarea {...register("body")} placeholder="Escribe aquí el contenido del post..." />
          {errors.body && <p className="text-sm text-red-400 mt-1">{errors.body.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">User ID</label>
            <Input type="number" {...register("userId")} />
            {errors.userId && <p className="text-sm text-red-400 mt-1">{errors.userId.message}</p>}
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <Input {...register("email")} placeholder="tu@email.com" />
            {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Categoría</label>
            <Select {...register("category")}>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </Select>
            {errors.category && <p className="text-sm text-red-400 mt-1">{errors.category.message}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Input type="checkbox" {...register("agree")} id="agree" className="w-4 h-4" />
          <label htmlFor="agree" className="text-sm text-gray-300">Acepto los términos y condiciones</label>
        </div>
        {errors.agree && <p className="text-sm text-red-400">{errors.agree.message}</p>}

        <div className="flex gap-3 pt-2">
          <Button type="submit" intent="primary" disabled={isLoading}>
            {isLoading ? "Creando..." : "Crear Post"}
          </Button>
          <Button type="button" intent="secondary" onClick={() => reset()} disabled={!isDirty || isLoading}>
            Limpiar
          </Button>
        </div>
      </form>
    </div>
  );
}