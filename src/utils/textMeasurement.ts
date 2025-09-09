import { TextStyle, Platform } from 'react-native';

/**
 * Text measurement utilities for drop cap calculations
 * Based on iOS UITextView exclusionPaths behavior
 */

export interface TextMetrics {
  width: number;
  height: number;
  lines: number;
}

/**
 * Estimates text width based on font properties
 * More accurate measurement would require native text measurement
 */
export const estimateTextWidth = (
  text: string,
  fontSize: number = 18,
  fontFamily?: string
): number => {
  // Character width estimation based on common font metrics
  const baseCharWidth = fontSize * 0.5; // Approximate character width ratio
  const spaceWidth = fontSize * 0.25; // Space character width
  
  let width = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text.charAt(i);
    if (char === ' ') {
      width += spaceWidth;
    } else if (/[iIlj1]/.test(char)) {
      width += baseCharWidth * 0.4; // Narrow characters
    } else if (/[mMwW]/.test(char)) {
      width += baseCharWidth * 1.2; // Wide characters
    } else {
      width += baseCharWidth;
    }
  }
  
  return Math.ceil(width);
};

/**
 * Calculates the number of lines needed for text within a given width
 */
export const calculateTextLines = (
  text: string,
  maxWidth: number,
  fontSize: number = 18,
  lineHeight: number = 28
): string[] => {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const testWidth = estimateTextWidth(testLine, fontSize);

    if (testWidth <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        // Single word is longer than max width, add it anyway
        lines.push(word);
        currentLine = '';
      }
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
};

/**
 * Gets platform-specific line height for consistent text rendering
 */
export const getPlatformLineHeight = (fontSize: number): number => {
  if (Platform.OS === 'android') {
    return fontSize * 1.4; // Android needs more line spacing
  }
  return fontSize * 1.2; // iOS standard
};

/**
 * Calculates drop cap character dimensions
 */
export const getDropCapDimensions = (
  character: string,
  fontSize: number,
  fontFamily?: string
): { width: number; height: number } => {
  // Character-specific width adjustments
  let widthMultiplier = 0.7; // Default width ratio
  
  if (/[mMwW]/.test(character)) {
    widthMultiplier = 0.9; // Wide characters
  } else if (/[iIlj1]/.test(character)) {
    widthMultiplier = 0.4; // Narrow characters
  } else if (/[ABCDEFGHKNOPQRSTUVXYZ]/.test(character)) {
    widthMultiplier = 0.75; // Most uppercase letters
  }

  return {
    width: Math.ceil(fontSize * widthMultiplier),
    height: Math.ceil(fontSize * 0.9), // Drop cap height is slightly less than font size
  };
};
