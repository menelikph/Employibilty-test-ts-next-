'use client'
import { getCharacters } from "@/services/api"
import { useEffect, useState } from "react"
import { Character } from "@/types/character";
import CharacterCard from "@/components/CharacterCard";

export default function Home() {
 const [characters, setCharacters] = useState<Character[]>([]);
 const [error, setError] = useState<string | null>(null);

  const [loading, setLoading] = useState(false)

useEffect(() => {
  const loadCharacters = async () => {
    try {
      setLoading(true);
      const data = await getCharacters();
      setCharacters(data.results);
    } catch (err) {
      setError("No se pudieron cargar los personajes");
    } finally {
      setLoading(false);
    }
  };

  loadCharacters();
}, []);


  if (loading) return <p>Cargando...</p>

  if (error) {
    return <p className="text-center mt-20 text-red-500">{error}</p>;
  }

  if (!loading && characters.length === 0) {
    return <p>No hay personajes para mostrar.</p>;
  }

return (
  <main className="min-h-screen bg-gray-100 p-6">
    <h1 className="text-3xl font-bold text-center mb-8">
      Rick and Morty Characters
    </h1>

    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
        />
      ))}
    </section>
  </main>
);


}
