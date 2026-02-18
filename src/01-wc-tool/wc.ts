import {byteCount} from './byte-count';
import {ReadStream} from 'fs';

export async function wc(
  argv: string[],
  stream?: NodeJS.ReadStream | ReadStream,
): Promise<string> {
  const flag = argv[2];
  const path = argv[3];
  switch (flag) {
    case '-c':
      return String(byteCount(path));
    default:
      return 'This flag is not supported';
  }
}
