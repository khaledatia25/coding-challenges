import {readFileSync} from 'fs';

export function charLength(path: string) {
  const content = readFileSync(path, 'utf-8');
  return content.length;
}
