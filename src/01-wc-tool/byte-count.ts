import {statSync} from 'fs';

export function byteCount(path: string): number {
  return statSync(path).size;
}

export function byteCountFromBuffer(buffer: Buffer): number {
  return buffer.length;
}
