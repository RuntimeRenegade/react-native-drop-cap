import React from 'react';
import { ViewStyle, TextStyle } from 'react-native';
export interface AdvancedDropCapTextProps {
    children: string;
    dropCapStyle?: TextStyle;
    textStyle?: TextStyle;
    containerStyle?: ViewStyle;
    dropCapChar?: string;
    dropCapSize?: number;
    textFontSize?: number;
    linesSpanned?: number;
    maxDropCapLines?: number;
    margin?: number;
    onTextLayout?: (lines: number) => void;
    onDropCapLayout?: (width: number, height: number) => void;
    debug?: boolean;
}
/**
 * AdvancedDropCapText - iOS UITextView.exclusionPaths precision implementation
 *
 * This component precisely replicates iOS UITextView with textContainer.exclusionPaths,
 * based on SwiftCodeSamples WrappingTextVC.swift implementation.
 *
 * Swift Features Replicated:
 * - UIBezierPath(rect:) exclusion area calculation
 * - NSLayoutManager line-by-line text flow
 * - UITextContainer exclusionPaths behavior
 * - Precise character-level text measurement
 * - Multi-line drop cap spanning with exact positioning
 * - Debug visualization like Xcode Interface Builder
 */
export declare const AdvancedDropCapText: React.FC<AdvancedDropCapTextProps>;
