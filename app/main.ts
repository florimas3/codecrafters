import { createInterface } from "readline";
import which from "which";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const BUILTINS = new Set(['echo', 'exit', 'type']);

const KNOWN_CMDS = {
  'echo': (str: string) => console.log(str),
  'type': (str: string) => {
    if (BUILTINS.has(str)) {
      console.log(`${str} is a shell builtin`);
      return;
    }

    const fullPath = which.sync(str, { nothrow: true });

    if (fullPath) {
      console.log(`${str} is ${fullPath}`);
    } else {
      console.log(`${str}: not found`);
    }
  },
  'invalidCmd': (cmd: string) => console.log(`${cmd}: command not found`),
}

function stepRun() {
  rl.question("$ ", (answer) => {

    const [command, ...input] = answer.split(' ')

    const inputString = input.join(' ')

    if (command === 'exit') {
      return rl.close();
    }

    const ansFunction = KNOWN_CMDS[command];

    if (!ansFunction) {
      KNOWN_CMDS['invalidCmd'](command)
    } else {
      ansFunction(inputString)
    }

    stepRun()

  });
}

function main() {
  stepRun()
}

main()