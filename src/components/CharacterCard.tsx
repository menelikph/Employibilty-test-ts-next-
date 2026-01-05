import { Character } from "@/types/character";

interface CharacterCardProps {
  character?: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {
  if (!character) return null;

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-4">
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-48 object-cover rounded-md mb-3"
      />

      <h2 className="font-semibold text-lg">{character.name}</h2>

      <p className="text-sm text-gray-600">Species: {character.species}</p>

      <p
        className={`text-sm font-medium mt-1 ${
          character.status === "Alive"
            ? "text-green-600"
            : character.status === "Dead"
            ? "text-red-600"
            : "text-gray-500"
        }`}
      >
        Status: {character.status}
      </p>
    </div>
  );
}
