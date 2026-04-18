import { useState } from "react";
import Formulario from "./components/Formulario";
import Filtros from "./components/Filtros";
import ParticipanteCard from "./components/ParticipanteCard";
import { useParticipantes } from "./context/ParticipantesContext";

export default function Home() {
  const { participantes } = useParticipantes();

  const [filtros, setFiltros] = useState({
    nombre: "",
    modalidad: "",
    nivel: "",
  });

  const limpiarFiltros = () => {
    setFiltros({ nombre: "", modalidad: "", nivel: "" });
  };

  const participantesFiltrados = participantes.filter((p) => {
    return (
      p.nombre.toLowerCase().includes(filtros.nombre.toLowerCase()) &&
      (filtros.modalidad === "" || p.modalidad === filtros.modalidad) &&
      (filtros.nivel === "" || p.nivel === filtros.nivel)
    );
  });

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Registro de Participantes
      </h1>

      <p className="font-bold text-center mb-6">
        Mostrando {participantesFiltrados.length} de {participantes.length}{" "}
        participantes
      </p>

      <Formulario />

      <Filtros
        filtros={filtros}
        setFiltros={setFiltros}
        onLimpiar={limpiarFiltros}
      />

      {participantesFiltrados.length === 0 ? (
        <p className="text-center text-gray-500 mt-6">No hay participantes</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {participantesFiltrados.map((p) => (
            <ParticipanteCard key={p.id} participante={p} />
          ))}
        </div>
      )}
    </div>
  );
}
