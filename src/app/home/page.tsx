'use client'

import { getCharacters } from "@/services/api";
import { useEffect, useState } from "react";
import { Character } from "@/types/character";
import CharacterCard from "@/components/CharacterCard";

// Responsible for fetching and displaying a list of Rick and Morty characters
export default function Home() {

  // State to store the list of characters retrieved from the API
  const [characters, setCharacters] = useState<Character[]>([]);

  // State to handle possible error messages during data fetching
  const [error, setError] = useState<string | null>(null);

  // State to control loading behavior while fetching data
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    // Async function to fetch characters data
    const loadCharacters = async () => {
      try {
        // Enable loading state before making the request
        setLoading(true);

        // Fetch characters from the API service
        const data = await getCharacters();

        // Store the characters results in state
        setCharacters(data.results);
      } catch (err) {
        // Handle errors during API call
        setError("No se pudieron cargar los personajes");
      } finally {
        // Disable loading state once the process finishes
        setLoading(false);
      }
    };

    loadCharacters();
  }, []);

  // Display loading state
  if (loading) return <p>Cargando...</p>;

  // Display error message if request fails
  if (error) {
    return <p className="text-center mt-20 text-red-500">{error}</p>;
  }

  // Handle empty state when no characters are available
  if (!loading && characters.length === 0) {
    return <p>No hay personajes para mostrar.</p>;
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      {/* Page title */}
      <h1 className="text-3xl font-bold text-center mb-8">
        Rick and Morty Characters
      </h1>

      {/* Characters grid layout */}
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
