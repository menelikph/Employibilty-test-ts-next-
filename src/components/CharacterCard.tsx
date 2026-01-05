import { Character } from "@/types/character";

// Props definition for the CharacterCard component
// The character prop is optional to safely handle undefined states
interface CharacterCardProps {
  character?: Character;
}

// Component responsible for rendering a single character card
// Displays character image, name, species and status
export default function CharacterCard({ character }: CharacterCardProps) {
  // Prevent rendering if character data is not available
  if (!character) return null;

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-4">
      {/* Character image */}
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-48 object-cover rounded-md mb-3"
      />

      {/* Character name */}
      <h2 className="font-semibold text-lg">{character.name}</h2>

      {/* Character species */}
      <p className="text-sm text-gray-600">
        Species: {character.species}
      </p>

      {/* Character status with conditional styling */}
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
