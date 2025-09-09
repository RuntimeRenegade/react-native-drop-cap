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
export declare const estimateTextWidth: (text: string, fontSize?: number, fontFamily?: string) => number;
/**
 * Calculates the number of lines needed for text within a given width
 */
export declare const calculateTextLines: (text: string, maxWidth: number, fontSize?: number, lineHeight?: number) => string[];
/**
 * Gets platform-specific line height for consistent text rendering
 */
export declare const getPlatformLineHeight: (fontSize: number) => number;
/**
 * Calculates drop cap character dimensions
 */
export declare const getDropCapDimensions: (character: string, fontSize: number, fontFamily?: string) => {
    width: number;
    height: number;
};
