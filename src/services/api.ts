import { CharactersResponse } from "@/types/character";

// Base URL for the Rick and Morty characters API
const API_URL = "https://rickandmortyapi.com/api/character";

// Service function to fetch characters from the API

// Returns a typed response using CharactersResponse
export async function getCharacters(): Promise<CharactersResponse> {

  // Perform HTTP request to the external API
  const response = await fetch(API_URL);

  // Validate HTTP response status
  if (!response.ok) {
    throw new Error("Failed to fetch characters");
  }

  // Parse and return the JSON response
  return response.json();
}
