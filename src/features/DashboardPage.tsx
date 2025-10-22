import { useState, useMemo } from "react";
import { useGetAllCharactersQuery } from "./characters/charactersApi";
import type { Character } from "../types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
} from "recharts";
import { Select } from "../components/ui/Select";

const STATUS_OPTIONS = ["All", "Alive", "Dead", "unknown"] as const;
type StatusOption = typeof STATUS_OPTIONS[number];
const PIE_COLORS = ["#34d399", "#f87171", "#60a5fa", "#a78bfa", "#fbbf24", "#f472b6"];
const INITIAL_SPECIES_OPTIONS = ["All", "Human", "Alien"] as const;
const INITIAL_ORIGIN_OPTIONS = ["All", "Earth (C-137)", "unknown"] as const;

export default function DashboardPage() {
  // --- 1. Hooks de Estado y Datos ---
  const [selectedStatus, setSelectedStatus] = useState<StatusOption>("All");
  const [selectedSpecies, setSelectedSpecies] = useState<string>("All");
  const [selectedOrigin, setSelectedOrigin] = useState<string>("All");

  const { data: allCharacters, error, isLoading } = useGetAllCharactersQuery();

  // --- 2. Opciones dinámicas (dependen solo de allCharacters) ---
  const speciesOptions = useMemo<string[]>(() => {
    if (!allCharacters) return [...INITIAL_SPECIES_OPTIONS];
    const allSpecies = Array.from(new Set(allCharacters.map((c) => c.species || "Unknown")));
    const commonSpecies = allSpecies.sort().slice(0, 10);
    return ["All", ...commonSpecies];
  }, [allCharacters]);

  const originOptions = useMemo<string[]>(() => {
    if (!allCharacters) return [...INITIAL_ORIGIN_OPTIONS];
    const allOrigins = Array.from(new Set(allCharacters.map((c) => c.origin?.name || "Unknown")));
    return ["All", ...allOrigins.sort()];
  }, [allCharacters]);

  // --- 3. Filtrado memoizado (usa allCharacters ?? [] para evitar undefined) ---
  const filteredCharacters: Character[] = useMemo(() => {
    return (allCharacters ?? []).filter(
      (char) =>
        (selectedStatus === "All" || (char.status ?? "unknown") === selectedStatus) &&
        (selectedSpecies === "All" || (char.species ?? "Unknown") === selectedSpecies) &&
        (selectedOrigin === "All" || (char.origin?.name ?? "Unknown") === selectedOrigin)
    );
  }, [allCharacters, selectedStatus, selectedSpecies, selectedOrigin]);

  // --- 4. Datos de los gráficos (memoizados) ---
  const barChartData = useMemo(() => {
    const counts = filteredCharacters.reduce((acc, char) => {
      const status = (char.status || "unknown").toLowerCase();
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(counts).map(([name, count]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      Personajes: count,
    }));
  }, [filteredCharacters]);

  const pieChartData = useMemo(() => {
    const counts = filteredCharacters.reduce((acc, char) => {
      const species = char.species || "Unknown";
      acc[species] = (acc[species] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const sorted = Object.entries(counts).sort(([, a], [, b]) => b - a);
    const top = sorted.slice(0, 5);
    const others = sorted.slice(5).reduce((s, [, c]) => s + c, 0);

    return [
      ...top.map(([name, value]) => ({ name, value })),
      ...(others > 0 ? [{ name: "Otros", value: others }] : []),
    ];
  }, [filteredCharacters]);

  const topOriginsData = useMemo(() => {
    const counts = filteredCharacters.reduce((acc, char) => {
      const originName = char.origin?.name || "Unknown";
      acc[originName] = (acc[originName] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([name, count]) => ({ name, value: count }));
  }, [filteredCharacters]);

  const areaChartData = useMemo(() => {
    const counts = filteredCharacters.reduce((acc, char) => {
      const count = char.episode?.length || 0;
      let range: string;
      if (count === 1) range = "1 episodio";
      else if (count <= 5) range = "2-5 episodios";
      else if (count <= 10) range = "6-10 episodios";
      else if (count <= 20) range = "11-20 episodios";
      else range = "21+ episodios";

      acc[range] = (acc[range] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const order = ["1 episodio", "2-5 episodios", "6-10 episodios", "11-20 episodios", "21+ episodios"];
    return order.map((r) => ({ name: r, Personajes: counts[r] || 0 }));
  }, [filteredCharacters]);

  const scatterChartData = useMemo(() => {
    return filteredCharacters.map((char) => ({
      id: char.id,
      episodes: char.episode?.length || 0,
      name: char.name,
    }));
  }, [filteredCharacters]);

  // --- 5. Comprobaciones de carga / error ---
  if (isLoading) {
    return <p className="text-center text-slate-300 mt-10">Cargando datos para el dashboard...</p>;
  }
  if (error) {
    return <p className="text-center text-red-400 mt-10">Error al cargar los datos del dashboard.</p>;
  }

  // --- 6. Render ---
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Dashboard de Datos</h1>

      {/* Filtros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="flex-1">
          <label htmlFor="status-filter" className="block text-sm font-medium text-gray-300 mb-1">
            Por Estado:
          </label>
          <Select
            id="status-filter"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value as StatusOption)}
            className="bg-slate-700 text-white"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status === "All" ? "Todos" : status === "unknown" ? "Desconocido" : status}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex-1">
          <label htmlFor="species-filter" className="block text-sm font-medium text-gray-300 mb-1">
            Por Especie:
          </label>
          <Select
            id="species-filter"
            value={selectedSpecies}
            onChange={(e) => setSelectedSpecies(e.target.value)}
            className="bg-slate-700 text-white"
          >
            {speciesOptions.map((species) => (
              <option key={species} value={species}>
                {species === "All" ? "Todas" : species}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex-1">
          <label htmlFor="origin-filter" className="block text-sm font-medium text-gray-300 mb-1">
            Por Origen:
          </label>
          <Select
            id="origin-filter"
            value={selectedOrigin}
            onChange={(e) => setSelectedOrigin(e.target.value)}
            className="bg-slate-700 text-white"
          >
            {originOptions.map((origin) => (
              <option key={origin} value={origin}>
                {origin === "All" ? "Todos" : origin}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Grid para los gráficos (ajustado para 5 gráficos) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico 1: Estado */}
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Personajes por Estado</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem" }}
                labelStyle={{ color: "#cbd5e1" }}
                itemStyle={{ color: "#94a3b8" }}
              />
              <Legend wrapperStyle={{ color: "#cbd5e1", paddingTop: "10px" }} />
              <Bar dataKey="Personajes" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico 2: Especie */}
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Distribución por Especie</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }: { name?: string; percent?: number }) =>
                  `${name ?? ""} ${Math.round((percent ?? 0) * 100)}%`
                }
              >
                {pieChartData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", color: "#cbd5e1" }}
                itemStyle={{ color: "#cbd5e1" }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Legend wrapperStyle={{ color: "#cbd5e1", paddingTop: "10px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico 3: Origen */}
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-white mb-4">Top 10 Orígenes de Personajes</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topOriginsData} layout="vertical" margin={{ left: 100 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" width={140} tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem" }}
                itemStyle={{ color: "#cbd5e1" }}
              />
              <Legend wrapperStyle={{ color: "#cbd5e1", paddingTop: "10px" }} />
              <Bar dataKey="value" name="Personajes" fill="#60a5fa" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico 4: Apariciones (ocupa 2 columnas en pantallas grandes) */}
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg lg:col-span-2">
          <h2 className="text-xl font-semibold text-white mb-4">Distribución por Apariciones en Episodios</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={areaChartData}>
              <defs>
                <linearGradient id="colorEpisodes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem" }}
                itemStyle={{ color: "#cbd5e1" }}
              />
              <Legend wrapperStyle={{ color: "#cbd5e1", paddingTop: "10px" }} />
              <Area type="monotone" dataKey="Personajes" stroke="#8884d8" fillOpacity={1} fill="url(#colorEpisodes)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico 5: Scatter (ID vs Apariciones) */}
        <div className="bg-slate-800 p-6 rounded-lg shadow-lg lg:col-span-1">
          <h2 className="text-xl font-semibold text-white mb-4">ID vs Apariciones</h2>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis type="number" dataKey="id" name="ID Personaje" stroke="#94a3b8" />
              <YAxis type="number" dataKey="episodes" name="Episodios" stroke="#94a3b8" />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem" }}
                itemStyle={{ color: "#cbd5e1" }}
                formatter={(value: any, name: any, props: any) => {
                  return [`${props.payload.name}: ${value}`, name];
                }}
              />
              <Legend wrapperStyle={{ color: "#cbd5e1", paddingTop: "10px" }} />
              <Scatter name="Personajes" data={scatterChartData} fill="#a78bfa" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}