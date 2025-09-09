import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Platform, } from 'react-native';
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
export const DropCapText = ({ children, dropCapStyle = {}, textStyle = {}, containerStyle = {}, dropCapChar, dropCapSize = 60, linesSpanned = 2, onTextLayout, }) => {
    const [containerWidth, setContainerWidth] = useState(0);
    // Extract first character for drop cap (Swift approach)
    const { firstChar, remainingText } = useMemo(() => {
        const text = children.trim();
        if (!text)
            return { firstChar: '', remainingText: '' };
        const actualDropCap = dropCapChar || text.charAt(0);
        const remaining = dropCapChar ? text : text.substring(1);
        return {
            firstChar: actualDropCap.toUpperCase(),
            remainingText: remaining,
        };
    }, [children, dropCapChar]);
    // Swift-inspired layout metrics (mimics UIBezierPath exclusion)
    const layoutMetrics = useMemo(() => {
        if (containerWidth === 0)
            return null;
        const dropCapWidth = dropCapSize * 0.8; // Character width approximation
        const dropCapHeight = dropCapSize * linesSpanned * 0.75; // Multi-line spanning
        const margin = 12; // Margin around drop cap (like UITextView padding)
        return {
            dropCapWidth,
            dropCapHeight,
            margin,
            exclusionWidth: dropCapWidth + margin,
            textFlowWidth: containerWidth - dropCapWidth - margin, // Available width for text
        };
    }, [containerWidth, dropCapSize, linesSpanned]);
    // Handle container layout (Swift viewDidLayoutSubviews equivalent)
    const handleContainerLayout = useCallback((event) => {
        const { width } = event.nativeEvent.layout;
        if (width > 0 && width !== containerWidth) {
            setContainerWidth(width);
            // Estimate text lines for callback
            const estimatedCharsPerLine = Math.floor((width * 0.6) / (dropCapSize * 0.3));
            const estimatedLines = Math.ceil(remainingText.length / estimatedCharsPerLine);
            onTextLayout === null || onTextLayout === void 0 ? void 0 : onTextLayout(estimatedLines);
        }
    }, [containerWidth, remainingText.length, dropCapSize, onTextLayout]);
    if (!layoutMetrics || !firstChar) {
        // Fallback: render as regular text if no layout calculated
        return (_jsx(View, { style: [defaultStyles.container, containerStyle], onLayout: handleContainerLayout, children: _jsx(Text, { style: [defaultStyles.text, textStyle], children: children }) }));
    }
    return (_jsxs(View, { style: [defaultStyles.container, containerStyle], onLayout: handleContainerLayout, children: [_jsx(View, { style: [
                    defaultStyles.dropCapContainer,
                    {
                        width: layoutMetrics.dropCapWidth,
                        height: layoutMetrics.dropCapHeight,
                    }
                ], children: _jsx(Text, { style: [
                        defaultStyles.dropCapText,
                        {
                            fontSize: dropCapSize,
                            lineHeight: dropCapSize * 1.1,
                        },
                        dropCapStyle
                    ], children: firstChar }) }), _jsx(View, { style: [
                    defaultStyles.textFlow,
                    {
                        marginLeft: layoutMetrics.exclusionWidth,
                        width: layoutMetrics.textFlowWidth,
                    }
                ], children: _jsx(Text, { style: [defaultStyles.text, textStyle], children: remainingText }) })] }));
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
        paddingTop: 6,
        justifyContent: 'flex-start',
    },
    text: {
        fontSize: 18,
        lineHeight: 26,
        color: '#374151',
    },
});
