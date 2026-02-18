import {wc} from './wc';

async function main() {
  const result = await wc(process.argv, process.stdin);
  console.log(result);
}

void main();
