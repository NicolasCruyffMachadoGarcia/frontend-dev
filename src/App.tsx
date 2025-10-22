import { useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useDebounce } from "./hooks/useDebounce";

// Componentes y Páginas
import CharacterList from "./features/characters/CharacterList";
import CharacterDetail from "./features/characters/CharacterDetail";
import PostForm from "./features/posts/PostForm";
import PostsList from "./features/posts/PostsList";
import PostDetail from "./features/posts/PostDetail";
import EditPostPage from "./features/posts/EditPostPage";
import DashboardPage from "./features//DashboardPage"; 

export default function App() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  return (
    <>
      <Toaster position="top-center" toastOptions={{
        style: {
          background: '#334155',
          color: '#fff',
        },
      }}/>

      <nav className="bg-slate-800 text-white p-4 shadow-lg flex justify-between items-center sticky top-0 z-10">
        <div className="text-xl font-bold">Rick & Morty App</div>
        <div className="flex gap-6">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-blue-400 font-semibold" : "hover:text-blue-400"}>
            Personajes
          </NavLink>
          <NavLink to="/posts" className={({ isActive }) => isActive ? "text-blue-400 font-semibold" : "hover:text-blue-400"}>
            Posts
          </NavLink>

          {/* 👇 Nuevo link al Dashboard */}
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "text-blue-400 font-semibold" : "hover:text-blue-400"}>
            Dashboard
          </NavLink>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <h1 className="text-3xl font-bold mb-6 text-center text-slate-100">
                  Personajes de Rick & Morty
                </h1>
                <div className="flex justify-center mb-6">
                  <input
                    type="text"
                    placeholder="Buscar personaje..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-80 px-4 py-2 rounded-lg border border-slate-500 bg-slate-700 text-white placeholder-gray-400"
                  />
                </div>
                <CharacterList search={debouncedSearch} />
              </div>
            }
          />
          <Route path="/character/:id" element={<CharacterDetail />} />
          <Route
            path="/posts"
            element={
              <div>
                <div className="mb-10">
                  <h1 className="text-2xl font-bold mb-4 text-slate-100">
                    Crear un Nuevo Post
                  </h1>
                  <PostForm />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-3 text-slate-100">
                    📜 Lista de Posts
                  </h2>
                  <PostsList />
                </div>
              </div>
            }
          />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/posts/edit/:id" element={<EditPostPage />} />

          {/* 👇 Nueva ruta para Dashboard */}
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </div>
    </>
  );
}