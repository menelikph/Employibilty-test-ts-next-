import { CharactersResponse } from "@/types/character";


const API_URL = "https://rickandmortyapi.com/api/character";

export async function getCharacters(): Promise<CharactersResponse> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch characters");
  }

  return response.json();
}
