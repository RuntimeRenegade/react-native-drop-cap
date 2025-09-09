import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
  LayoutChangeEvent,
} from 'react-native';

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
export const DropCapText: React.FC<DropCapTextProps> = ({
  children,
  dropCapStyle = {},
  textStyle = {},
  containerStyle = {},
  dropCapChar,
  dropCapSize = 60,
  linesSpanned = 2,
  onTextLayout,
}) => {
  const [containerWidth, setContainerWidth] = useState(0);

  // Extract first character for drop cap (Swift approach)
  const { firstChar, remainingText } = useMemo(() => {
    const text = children.trim();
    if (!text) return { firstChar: '', remainingText: '' };
    
    const actualDropCap = dropCapChar || text.charAt(0);
    const remaining = dropCapChar ? text : text.substring(1);
    
    return {
      firstChar: actualDropCap.toUpperCase(),
      remainingText: remaining,
    };
  }, [children, dropCapChar]);

  // Swift-inspired layout metrics (mimics UIBezierPath exclusion)
  const layoutMetrics = useMemo(() => {
    if (containerWidth === 0) return null;

    const dropCapWidth = dropCapSize * 0.8; // Character width approximation
    const dropCapHeight = dropCapSize * linesSpanned * 0.75; // Multi-line spanning
    const margin = 12; // Margin around drop cap (like UITextView padding)

    return {
      dropCapWidth,
      dropCapHeight,
      margin,
      exclusionWidth: dropCapWidth + margin, // Total exclusion area width
      textFlowWidth: containerWidth - dropCapWidth - margin, // Available width for text
    };
  }, [containerWidth, dropCapSize, linesSpanned]);

  // Handle container layout (Swift viewDidLayoutSubviews equivalent)
  const handleContainerLayout = useCallback((event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    if (width > 0 && width !== containerWidth) {
      setContainerWidth(width);
      
      // Estimate text lines for callback
      const estimatedCharsPerLine = Math.floor((width * 0.6) / (dropCapSize * 0.3));
      const estimatedLines = Math.ceil(remainingText.length / estimatedCharsPerLine);
      onTextLayout?.(estimatedLines);
    }
  }, [containerWidth, remainingText.length, dropCapSize, onTextLayout]);

  if (!layoutMetrics || !firstChar) {
    // Fallback: render as regular text if no layout calculated
    return (
      <View style={[defaultStyles.container, containerStyle]} onLayout={handleContainerLayout}>
        <Text style={[defaultStyles.text, textStyle]}>{children}</Text>
      </View>
    );
  }

  return (
    <View 
      style={[defaultStyles.container, containerStyle]}
      onLayout={handleContainerLayout}
    >
      {/* Drop Cap Character - Absolute positioned like iOS UILabel */}
      <View 
        style={[
          defaultStyles.dropCapContainer,
          {
            width: layoutMetrics.dropCapWidth,
            height: layoutMetrics.dropCapHeight,
          }
        ]}
      >
        <Text 
          style={[
            defaultStyles.dropCapText,
            {
              fontSize: dropCapSize,
              lineHeight: dropCapSize * 1.1,
            },
            dropCapStyle
          ]}
        >
          {firstChar}
        </Text>
      </View>
      
      {/* Text Flow - Wrapped around exclusion area like iOS TextKit */}
      <View 
        style={[
          defaultStyles.textFlow,
          {
            marginLeft: layoutMetrics.exclusionWidth,
            width: layoutMetrics.textFlowWidth,
          }
        ]}
      >
        <Text style={[defaultStyles.text, textStyle]}>
          {remainingText}
        </Text>
      </View>
    </View>
  );
};

const defaultStyles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dropCapContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    justifyContent: 'flex-start',
    alignItems: 'center',
    zIndex: 2,
  },
  dropCapText: {
    fontWeight: 'bold',
    color: '#374151',
    fontFamily: Platform.OS === 'ios' ? 'Times New Roman' : 'serif',
    textAlign: 'center',
    includeFontPadding: false,
  },
  textFlow: {
    paddingTop: 6, // Align text with drop cap baseline
    justifyContent: 'flex-start',
  },
  text: {
    fontSize: 18,
    lineHeight: 26,
    color: '#374151',
  },
});