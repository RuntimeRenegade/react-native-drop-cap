import { TextStyle } from 'react-native';
import { 
  estimateTextWidth, 
  calculateTextLines, 
  getDropCapDimensions,
  getPlatformLineHeight 
} from './textMeasurement';

/**
 * Drop cap calculation utilities
 * Implements text flow algorithms similar to iOS UITextView exclusionPaths
 */

export interface DropCapLayout {
  dropCapWidth: number;
  dropCapHeight: number;
  affectedLines: number;
  textLines: string[];
}

/**
 * Calculates the complete drop cap layout including text flow
 * This replicates the behavior of UITextView.textContainer.exclusionPaths
 */
export const calculateDropCapLayout = (
  text: string,
  containerWidth: number,
  dropCapChar: string,
  dropCapSize: number,
  textFontSize: number = 18,
  linesSpanned: number = 3,
  margin: number = 8
): DropCapLayout => {
  // Get drop cap dimensions
  const { width: dropCapWidth, height: dropCapHeight } = getDropCapDimensions(
    dropCapChar,
    dropCapSize
  );

  // Calculate line height for text
  const lineHeight = getPlatformLineHeight(textFontSize);

  // Determine how many lines the drop cap affects
  const affectedLines = Math.min(linesSpanned, Math.ceil(dropCapHeight / lineHeight));

  // Calculate available widths
  const widthWithDropCap = containerWidth - dropCapWidth - margin;
  const fullWidth = containerWidth - margin;

  // Split text into lines considering drop cap exclusion
  const words = text.split(' ');
  const textLines: string[] = [];
  let currentLine = '';
  let currentLineIndex = 0;

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    
    // Determine available width for current line
    const availableWidth = currentLineIndex < affectedLines 
      ? widthWithDropCap 
      : fullWidth;

    const testWidth = estimateTextWidth(testLine, textFontSize);

    if (testWidth <= availableWidth || !currentLine) {
      currentLine = testLine;
    } else {
      // Line is full, start new line
      textLines.push(currentLine);
      currentLine = word;
      currentLineIndex++;
    }

    // Add the last line
    if (i === words.length - 1 && currentLine) {
      textLines.push(currentLine);
    }
  }

  return {
    dropCapWidth,
    dropCapHeight,
    affectedLines,
    textLines,
  };
};

/**
 * Validates drop cap configuration
 */
export const validateDropCapConfig = (
  dropCapChar: string,
  dropCapSize: number,
  linesSpanned: number
): { isValid: boolean; warnings: string[] } => {
  const warnings: string[] = [];
  let isValid = true;

  // Check drop cap character
  if (!dropCapChar || dropCapChar.length !== 1) {
    warnings.push('Drop cap should be exactly one character');
    isValid = false;
  }

  // Check drop cap size
  if (dropCapSize < 24 || dropCapSize > 120) {
    warnings.push('Drop cap size should be between 24 and 120 pixels for best results');
  }

  // Check lines spanned
  if (linesSpanned < 2 || linesSpanned > 5) {
    warnings.push('Lines spanned should be between 2 and 5 for optimal typography');
  }

  return { isValid, warnings };
};

/**
 * Generates optimized drop cap styles based on character and container
 */
export const generateDropCapStyles = (
  dropCapChar: string,
  dropCapSize: number,
  containerWidth: number,
  customStyle?: TextStyle
): TextStyle => {
  const baseStyles: TextStyle = {
    fontSize: dropCapSize,
    lineHeight: dropCapSize * 0.9,
    fontWeight: 'bold',
    includeFontPadding: false,
    textAlignVertical: 'top',
  };

  // Character-specific adjustments
  const characterStyles: TextStyle = {};
  
  if (/[AEFHKLTY]/.test(dropCapChar)) {
    // Characters that benefit from tighter spacing
    characterStyles.letterSpacing = -2;
  } else if (/[BCDGOPQR]/.test(dropCapChar)) {
    // Rounded characters
    characterStyles.letterSpacing = -1;
  } else if (/[MW]/.test(dropCapChar)) {
    // Very wide characters
    characterStyles.letterSpacing = -3;
  }

  // Responsive size adjustments
  if (containerWidth < 300) {
    characterStyles.fontSize = Math.max(dropCapSize * 0.8, 48);
  } else if (containerWidth > 500) {
    characterStyles.fontSize = Math.min(dropCapSize * 1.1, 96);
  }

  return {
    ...baseStyles,
    ...characterStyles,
    ...customStyle,
  };
};
