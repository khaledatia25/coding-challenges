import {byteCount} from './byte-count';
import {ReadStream} from 'fs';
import {lineCount} from './line-count';
import {wordCount} from './word-count';

export async function wc(
  argv: string[],
  stream?: NodeJS.ReadStream | ReadStream,
): Promise<string> {
  const flag = argv[2];
  const path = argv[3];
  switch (flag) {
    case '-c':
      return String(byteCount(path));
    case '-l':
      return String(lineCount(path));
    case '-w':
      return String(wordCount(path));
    default:
      return 'This flag is not supported';
  }
}
