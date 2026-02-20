import {readFileSync} from 'fs';

export function wordCount(path: string): number {
  const content = readFileSync(path, 'utf-8');
  return wordCountFromContent(content);
}

export function wordCountFromContent(content: string): number {
  return (content.match(/\S+/g) || []).length;
}
