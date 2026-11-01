import { State } from "../state.js";

export async function commandMap(state: State) {
  const { pokeapi, prevLocationsURL, nextLocationsURL } = state;

  const shallowLocations = await pokeapi.fetchLocations(nextLocationsURL);
  shallowLocations.results.map((l) => console.log(l.name));
  state.nextLocationsURL = shallowLocations.next;
  state.prevLocationsURL = shallowLocations.previous ?? "";
}

export async function commandMapB(state: State) {
  const { pokeapi, prevLocationsURL, nextLocationsURL } = state;

  const shallowLocations = await pokeapi.fetchLocations(prevLocationsURL);
  shallowLocations.results.map((l) => console.log(l.name));
  state.nextLocationsURL = shallowLocations.next;
  state.prevLocationsURL = shallowLocations.previous ?? "";
}
