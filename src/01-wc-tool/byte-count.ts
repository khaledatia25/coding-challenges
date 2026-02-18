import {statSync} from 'fs';

export function byteCount(path: string) {
  return statSync(path).size;
}
