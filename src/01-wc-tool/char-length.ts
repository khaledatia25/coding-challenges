import {readFileSync} from 'fs';

export function charLength(path: string): number {
  const content = readFileSync(path, 'utf-8');
  return content.length;
}

export function charLengthFromContent(content: string): number {
  return content.length;
}
