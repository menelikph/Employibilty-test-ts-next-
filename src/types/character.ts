// Represents a single character entity returned by the Rick and Morty API
export interface Character {
  id: number;
  name: string;
  // Limited to known API values for better type safety
  status: "Alive" | "Dead" | "unknown";
  species: string;
  image: string;
}

// Represents the API response structure for the characters endpoint
export interface CharactersResponse {
  // Array of characters returned by the API
  results: Character[];
}
