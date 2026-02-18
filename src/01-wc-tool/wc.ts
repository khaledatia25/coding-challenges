import {byteCount} from './byte-count';
import {ReadStream} from 'fs';
import {lineCount} from './line-count';
import {wordCount} from './word-count';
import {charLength} from './char-length';

export async function wc(
  argv: string[],
  stream?: NodeJS.ReadStream | ReadStream,
): Promise<string> {
  const flag = argv[2];
  const path = argv[3];
  switch (flag) {
    case '-c':
      return String(byteCount(path)) + ' ' + path;
    case '-l':
      return String(lineCount(path)) + ' ' + path;
    case '-w':
      return String(wordCount(path)) + ' ' + path;
    case '-m':
      return String(charLength(path)) + ' ' + path;
    default:
      const p = path ? path : flag;
      return [
        String(lineCount(p)),
        String(wordCount(p)),
        String(charLength(p)),
        String(byteCount(p)),
        p,
      ].join(' ');
  }
}
