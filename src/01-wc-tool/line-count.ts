import {readFileSync, writeFileSync} from 'fs';

export function lineCount(path: string) {
  const content = readFileSync(path, 'utf-8');
  const lines = content.split(/\r\n|\r|\n/);
  return lines.length - 1;
}
