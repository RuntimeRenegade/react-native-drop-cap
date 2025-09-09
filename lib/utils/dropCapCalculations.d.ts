import { TextStyle } from 'react-native';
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
export declare const calculateDropCapLayout: (text: string, containerWidth: number, dropCapChar: string, dropCapSize: number, textFontSize?: number, linesSpanned?: number, margin?: number) => DropCapLayout;
/**
 * Validates drop cap configuration
 */
export declare const validateDropCapConfig: (dropCapChar: string, dropCapSize: number, linesSpanned: number) => {
    isValid: boolean;
    warnings: string[];
};
/**
 * Generates optimized drop cap styles based on character and container
 */
export declare const generateDropCapStyles: (dropCapChar: string, dropCapSize: number, containerWidth: number, customStyle?: TextStyle) => TextStyle;
