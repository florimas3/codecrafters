import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

rl.on('line', (command) => {
  switch (command) {
    case 'exit':
      rl.close();
      break;
    default:
      console.log(`${command}: command not found`);
      rl.prompt();
  }
});

rl.prompt();
