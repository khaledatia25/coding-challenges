import {readFileSync} from 'fs';

export function lineCount(path: string): number {
  const content = readFileSync(path, 'utf-8');
  return lineCountFromContent(content);
}

export function lineCountFromContent(content: string): number {
  return (content.match(/\n/g) || []).length;
}
