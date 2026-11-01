import { State } from "./state.js";

export function cleanInput(badInput: string): string[] {
  const words = badInput.split(" ");
  const noWsWords = words.filter((w) => w !== "");
  const lowerCaseWords = noWsWords.map((w) => w.toLowerCase());
  return lowerCaseWords;
}

export function startREPL(state: State) {
  const { rl, commands } = state;

  rl.prompt();

  rl.on("line", async (input) => {
    const replInput = cleanInput(input);
    if (replInput.length === 0) {
      rl.prompt();
      return;
    }
    const commandName = replInput[0];
    const restOfTheArgs = replInput.slice(1);

    if (commandName in commands) {
      try {
        await commands[commandName].callback(state, ...restOfTheArgs);
      } catch (err) {
        console.log(err);
      }
    } else {
      console.log(
        `Unknown command: "${commandName}". Type "help" for a list of commands.`,
      );
      rl.prompt();
      return;
    }

    rl.prompt();
  });
}
