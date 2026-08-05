import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const KNOWN_CMDS = {
  'echo': (str: string) => console.log(str),
  'type': (str: string) => KNOWN_CMDS[str] || str === 'exit' ? console.log(`${str} is a shell builtin`) : console.log(`${str}: not found`),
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