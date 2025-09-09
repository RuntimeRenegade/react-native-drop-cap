import React from 'react';
import { ViewStyle, TextStyle } from 'react-native';
export interface DropCapTextProps {
    children: string;
    dropCapStyle?: TextStyle;
    textStyle?: TextStyle;
    containerStyle?: ViewStyle;
    dropCapChar?: string;
    dropCapSize?: number;
    linesSpanned?: number;
    onTextLayout?: (lines: number) => void;
}
/**
 * DropCapText - React Native component that creates drop cap text effects
 *
 * Replicates iOS UITextView.textContainer.exclusionPaths behavior for text wrapping
 * around drop cap characters, inspired by SwiftCodeSamples WrappingTextVC.swift
 *
 * Features:
 * - Swift UIBezierPath-inspired exclusion areas
 * - Automatic text flow around drop cap character
 * - Configurable drop cap styling and sizing
 * - Cross-platform compatibility (iOS/Android)
 * - Simple and performant implementation
 */
export declare const DropCapText: React.FC<DropCapTextProps>;
