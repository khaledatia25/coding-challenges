import {readFileSync} from 'fs';

export function wordCount(path: string) {
  const content = readFileSync(path, 'utf-8');
  if (content.length === 0) return 0;
  return content.trim().split(/\s+/).length;
}
