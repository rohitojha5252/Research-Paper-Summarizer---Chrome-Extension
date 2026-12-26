export interface TextChunk {
  id: string;
  text: string;
  startIndex: number;
  endIndex: number;
}

/**
 * Splits text into overlapping chunks of a target word length.
 * Tries to align chunk boundaries with paragraph or sentence endings where possible.
 */
export function chunkText(
  text: string,
  targetSizeWords = 250,
  overlapWords = 50
): TextChunk[] {
  if (!text) return [];

  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) || [text];
  const chunks: TextChunk[] = [];
  
  let currentWords: string[] = [];
  let currentText = '';
  let chunkIndex = 0;

  for (let i = 0; i < sentences.length; i++) {
    const sentence = sentences[i];
    const sentenceWords = sentence.trim().split(/\s+/).filter(Boolean);
    
    if (sentenceWords.length === 0) continue;

    currentWords.push(...sentenceWords);
    currentText += (currentText ? ' ' : '') + sentence.trim();

    // Check if we reached target size or it's the last sentence
    if (currentWords.length >= targetSizeWords || i === sentences.length - 1) {
      const id = `${chunkIndex}`;
      const startIndex = text.indexOf(currentText);
      const endIndex = startIndex + currentText.length;

      chunks.push({
        id,
        text: currentText,
        startIndex,
        endIndex,
      });

      chunkIndex++;

      // Retain the overlap for the next chunk
      const wordCount = currentWords.length;
      if (wordCount > overlapWords) {
        const overlapStart = wordCount - overlapWords;
        // Reconstruct overlap text from sentence tokens
        const overlapSlice = currentWords.slice(overlapStart);
        currentWords = [...overlapSlice];
        // For simplicity, we just rebuild text from the words
        currentText = currentWords.join(' ');
      } else {
        currentWords = [];
        currentText = '';
      }
    }
  }

  return chunks;
}
