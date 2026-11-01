import { commandCatch } from "./commands/command_catch.js";
import { commandExit } from "./commands/command_exit.js";
import { commandExplore } from "./commands/command_explore.js";
import { commandHelp } from "./commands/command_help.js";
import { commandMap, commandMapB } from "./commands/command_map.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Get Location Areas for Pokemon",
      callback: commandMap,
    },
    mapb: {
      name: "mapB",
      description: "Get Previous Location Areas for Pokemon",
      callback: commandMapB,
    },
    explore: {
      name: "explore",
      description: "Explope an area from the map for pokemon",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Throw a pokeball to attempt to catch the pokemon",
      callback: commandCatch,
    },
    // can add more commands here
  };
}
