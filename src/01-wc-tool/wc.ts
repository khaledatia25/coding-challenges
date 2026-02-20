import {byteCount, byteCountFromBuffer} from './byte-count';
import {lineCount, lineCountFromContent} from './line-count';
import {wordCount, wordCountFromContent} from './word-count';
import {charLength, charLengthFromContent} from './char-length';

function pad(n: number, width = 7): string {
  return String(n).padStart(width);
}

function readStream(
  stream: NodeJS.ReadStream | import('fs').ReadStream,
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    stream.on('data', (chunk: Buffer) => chunks.push(chunk));
    stream.on('end', () => resolve(Buffer.concat(chunks)));
    stream.on('error', reject);
  });
}

export async function wc(
  argv: string[],
  stream?: NodeJS.ReadStream | import('fs').ReadStream,
): Promise<string> {
  const flag = argv[2];
  const path = argv[3];
  const hasPath = !!path || (!!flag && flag[0] !== '-');
  const p = hasPath ? (path ?? flag) : undefined;
  const fromStdin = !p && stream;

  if (fromStdin && stream) {
    const buffer = await readStream(stream);
    const content = buffer.toString('utf-8');
    const suffix = '';

    switch (flag) {
      case '-c':
        return pad(byteCountFromBuffer(buffer)) + suffix;
      case '-l':
        return pad(lineCountFromContent(content)) + suffix;
      case '-w':
        return pad(wordCountFromContent(content)) + suffix;
      case '-m':
        return pad(charLengthFromContent(content)) + suffix;
      default:
        return (
          [
            pad(lineCountFromContent(content)),
            pad(wordCountFromContent(content)),
            pad(byteCountFromBuffer(buffer)),
          ]
            .join(' ')
            .trim() + suffix
        );
    }
  }

  const suffix = ' ' + p;
  let filePath: string;
  switch (flag) {
    case '-c':
      return pad(byteCount(p!)) + suffix;
    case '-l':
      return pad(lineCount(p!)) + suffix;
    case '-w':
      return pad(wordCount(p!)) + suffix;
    case '-m':
      return pad(charLength(p!)) + suffix;
    default:
      filePath = path ?? flag!;
      return (
        [
          pad(lineCount(filePath)),
          pad(wordCount(filePath)),
          pad(byteCount(filePath)),
        ].join(' ') + suffix
      );
  }
}
