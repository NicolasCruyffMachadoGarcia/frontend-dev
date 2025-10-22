// src/features/posts/EditPostForm.tsx
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-hot-toast";
import { useUpdatePostMutation } from "./postsApi";
import { type Post, CATEGORIES } from "../../types";

import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Textarea } from "../../components/ui/Textarea";
import { Select } from "../../components/ui/Select";

// 👇 CORRECCIÓN #1: Usamos z.enum para una validación simple y segura
const schema = z.object({
  title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  body: z.string().min(10, "El contenido debe tener al menos 10 caracteres"),
  email: z.string().email("Email inválido"),
  category: z.enum(CATEGORIES),
  // 👇 ESTE ES EL ÚNICO CAMBIO QUE NECESITAS 👇
  userId: z.number().min(1, "El ID debe ser un número positivo"), 
  agree: z.boolean().refine((v) => v === true, { message: "Debes aceptar los términos" }),
});
type FormValues = z.infer<typeof schema>;

interface Props {
  post: Post;
  onDone: () => void;
}

export default function EditPostForm({ post, onDone }: Props) {
  const [updatePost, { isLoading }] = useUpdatePostMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...post, agree: post.agree ?? false },
  });

  // 👇 CORRECCIÓN #3: Lógica de submit simplificada y segura
  const submit: SubmitHandler<FormValues> = (data) => {
    const promise = updatePost({ id: post.id, ...data }).unwrap();

    toast.promise(promise, {
      loading: "Guardando cambios...",
      success: () => {
        onDone(); // onDone se llama aquí, solo en caso de éxito
        return "Post actualizado ✅";
      },
      error: "Error al actualizar",
    });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="bg-slate-800 p-6 rounded-lg space-y-4">
      {/* Título */}
      <div>
        <label className="block text-sm text-gray-300 mb-1">Título</label>
        <Input {...register("title")} />
        {errors.title && <p className="text-sm text-red-400 mt-1">{errors.title.message}</p>}
      </div>
      
      {/* Contenido */}
      <div>
        <label className="block text-sm text-gray-300 mb-1">Contenido</label>
        <Textarea {...register("body")} />
        {errors.body && <p className="text-sm text-red-400 mt-1">{errors.body.message}</p>}
      </div>
      
      {/* Grilla de campos */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-gray-300 mb-1">User ID</label>
          <Input type="number" {...register("userId")} />
          {errors.userId && <p className="text-sm text-red-400 mt-1">{errors.userId.message}</p>}
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-1">Email</label>
          <Input {...register("email")} />
          {errors.email && <p className="text-sm text-red-400 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-1">Categoría</label>
          <Select {...register("category")}>
            {/* Ya no necesitas el 'as unknown as string[]' */}
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Select>
          {errors.category && <p className="text-sm text-red-400 mt-1">{errors.category.message}</p>}
        </div>
      </div>

      {/* Checkbox */}
      <div className="flex items-center gap-3 pt-2">
        <input type="checkbox" {...register("agree")} id="edit-agree" className="w-4 h-4" />
        <label htmlFor="edit-agree" className="text-sm text-gray-300">
          Acepto los términos y condiciones
        </label>
      </div>
      {errors.agree && <p className="text-sm text-red-400">{errors.agree.message}</p>}

      {/* Botones */}
      <div className="flex gap-3 pt-2">
        <Button type="submit" intent="primary" disabled={isLoading}>
          {isLoading ? "Guardando..." : "Guardar Cambios"}
        </Button>
        <Button type="button" intent="secondary" onClick={onDone}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}