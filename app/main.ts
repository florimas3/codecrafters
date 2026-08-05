import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});

const handleCMDdNotFound = (command) => {
  console.log(`${command}: command not found`);
};

const handleEcho = (command) => {
  console.log(command.slice(5));
};

const handleType = (command) => {
  console.log(`${command.slice(5)} is a shell builtin`);
}

rl.on('line', (command) => {
  switch (command) {
    case 'exit':
      rl.close();
      break;
    default:
      if (command.startsWith("echo ")) {
        handleEcho(command);
      } else if (command.startsWith("type")) {
        handleType(command);
      } else {
        handleCMDdNotFound(command);
      }
      rl.prompt();
  }
});

rl.prompt();
