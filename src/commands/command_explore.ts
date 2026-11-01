import { State } from "../state.js";

export async function commandExplore(state: State, locationName: string) {
  const { pokeapi } = state;
  console.log(`Exploring ${locationName}...`);
  const location = await pokeapi.fetchLocation(locationName);
  console.log("Found Pokemon:");
  location.pokemon_encounters.map((pe) => console.log(pe.pokemon.name));
}
