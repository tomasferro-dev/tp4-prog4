import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Participante } from "../models/Participante";

const API_URL = "http://localhost:3000/participantes";

interface ContextType {
  participantes: Participante[];
  agregar: (p: Participante) => void;
  eliminar: (id: number) => void;
  resetear: () => void;
}

const ParticipantesContext = createContext<ContextType | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export function ParticipantesProvider({ children }: Props) {
  const [participantes, setParticipantes] = useState<Participante[]>([]);

  // Al montar el provider, traemos los participantes desde el backend
  useEffect(() => {
    const cargarParticipantes = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Error al obtener participantes");
        const data = await res.json();
        setParticipantes(data);
      } catch (error) {
        console.error(error);
      }
    };
    cargarParticipantes();
  }, []);

  const agregar = async (p: Participante) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p),
      });
      if (!res.ok) throw new Error("Error al agregar participante");
      const nuevo = await res.json();
      setParticipantes((prev) => [...prev, nuevo]);
    } catch (error) {
      console.error(error);
    }
  };

  const eliminar = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Error al eliminar participante");
      setParticipantes((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const resetear = async () => {
    try {
      const res = await fetch(API_URL, { method: "DELETE" });
      if (!res.ok) throw new Error("Error al resetear participantes");
      setParticipantes([]);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ParticipantesContext.Provider
      value={{ participantes, agregar, eliminar, resetear }}
    >
      {children}
    </ParticipantesContext.Provider>
  );
}

// Hook personalizado para consumir el contexto de forma segura
export function useParticipantes(): ContextType {
  const ctx = useContext(ParticipantesContext);
  if (!ctx) {
    throw new Error(
      "useParticipantes debe usarse dentro de un ParticipantesProvider"
    );
  }
  return ctx;
}
