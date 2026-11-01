import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./registry.js";
import { PokeAPI, PokemonType } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string;
  prevLocationsURL: string;
  pokedex: Map<string, PokemonType>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
  const commands = getCommands();
  const pokeapi = new PokeAPI();
  const pokedex = new Map<string, PokemonType>();
  return {
    rl,
    commands,
    pokeapi,
    nextLocationsURL: "",
    prevLocationsURL: "",
    pokedex,
  };
}
