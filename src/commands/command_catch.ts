import { State } from "../state.js";

export async function commandCatch(state: State, pokemonName: string) {
  const { pokeapi, pokedex } = state;

  const pokemonDetails = await pokeapi.fetchPokemon(pokemonName);
  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  const isCaught = Math.random() < 0.5;
  if (isCaught) {
    pokedex.set(pokemonName, pokemonDetails);
    console.log(`${pokemonName} was caught!`);
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
