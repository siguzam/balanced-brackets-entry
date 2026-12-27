import fs from 'node:fs';
import path from 'node:path';

const OPEN_ROUND = 40;
const CLOSE_ROUND = 41;
const OPEN_SQUARE = 91;
const CLOSE_SQUARE = 93;
const OPEN_CURLY = 123;
const CLOSE_CURLY = 125;

/**
 * Check each LF-delimited segment without decoding its contents.
 * The stack stores the byte required to close each opener.
 */
function checkBuffer(input) {
  const verdicts = [];
  // Store closers directly so each closing byte needs only one comparison.
  const expected = new Uint8Array(input.length);
  let depth = 0;
  let valid = true;

  for (let index = 0; index < input.length; index += 1) {
    const byte = input[index];

    if (byte === 10) {
      // The LF closes exactly one line, then starts a fresh bracket context.
      verdicts.push(valid && depth === 0 ? 'true' : 'false');
      depth = 0;
      valid = true;
      continue;
    }

    if (!valid) {
      // Ignore the rest of this line, but still reach its separator to reset.
      continue;
    }

    // UTF-8 and visual look-alikes have other byte values, so they fall through.
    if (byte === OPEN_ROUND) {
      expected[depth] = CLOSE_ROUND;
      depth += 1;
    } else if (byte === OPEN_SQUARE) {
      expected[depth] = CLOSE_SQUARE;
      depth += 1;
    } else if (byte === OPEN_CURLY) {
      expected[depth] = CLOSE_CURLY;
      depth += 1;
    } else if (byte === CLOSE_ROUND || byte === CLOSE_SQUARE || byte === CLOSE_CURLY) {
      if (depth === 0 || expected[depth - 1] !== byte) {
        valid = false;
      } else {
        depth -= 1;
      }
    }
  }

  if (input.length > 0 && input[input.length - 1] !== 10) {
    verdicts.push(valid && depth === 0 ? 'true' : 'false');
  }

  return verdicts.join('\n') + (verdicts.length === 0 ? '' : '\n');
}

/**
 * Resolve the input location from the task environment, with a useful default.
 */
function getInputDirectory() {
  return process.env.MAKEFUN_INPUT_DIR || '/input';
}

/**
 * Resolve the output location from the task environment, with a useful default.
 */
function getOutputDirectory() {
  return process.env.MAKEFUN_OUTPUT_DIR || '/output';
}

/**
 * Process every matching file while keeping the output name aligned with it.
 */
function runDirectory(inputDirectory, outputDirectory) {
  fs.mkdirSync(outputDirectory, { recursive: true });

  let names;
  try {
    names = fs.readdirSync(inputDirectory);
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return;
    }
    throw error;
  }

  for (const name of names) {
    if (!name.endsWith('.in')) {
      continue;
    }

    const inputPath = path.join(inputDirectory, name);
    const outputName = name.slice(0, -3) + '.out';
    const outputPath = path.join(outputDirectory, outputName);
    const bytes = fs.readFileSync(inputPath);
    const result = checkBuffer(bytes);
    fs.writeFileSync(outputPath, result, 'utf8');
  }
}

/**
 * Keep this entry point quiet: the file outputs are the complete result.
 */
function main() {
  const inputDirectory = getInputDirectory();
  const outputDirectory = getOutputDirectory();
  runDirectory(inputDirectory, outputDirectory);
}

main();
