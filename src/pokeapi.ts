import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #pokecache = new Cache(5 * 60 * 1000);

  constructor() {}

  async fetchPokemon(pokemonName: string) {
    const pokemonApiUrl = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

    let result: PokemonType | undefined = this.#pokecache.get(pokemonApiUrl);
    if (!result) {
      const response = await fetch(pokemonApiUrl);
      result = await response.json();
      this.#pokecache.add(pokemonApiUrl, result);
    }

    if (!result) {
      throw new Error("Unable to get pokemon Details");
    }

    return result;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    pageURL = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area`;

    let results: ShallowLocations | undefined = this.#pokecache.get(pageURL);
    if (!results) {
      const response = await fetch(pageURL);
      results = await response.json();
      this.#pokecache.add(pageURL, results);
    }

    if (!results) {
      throw new Error("Unable to get Results");
    }

    return results;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const locationAreaURL = `${PokeAPI.baseURL}/location-area/${locationName}`;

    let result: Location | undefined = this.#pokecache.get(locationAreaURL);
    if (!result) {
      const response = await fetch(locationAreaURL);
      result = await response.json();
      this.#pokecache.add(locationAreaURL, result);
    }

    if (!result) {
      throw new Error("Unable to get Location Details");
    }

    return result;
  }
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string | null;
  results: ShallowLocationsDetails[];
};
export type ShallowLocationsDetails = {
  name: string;
  url: string;
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: PokemonEncounter[];
  // add properties here
};

export type PokemonEncounter = {
  pokemon: {
    name: string;
    url: string;
  };
};

export type PokemonType = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
};
