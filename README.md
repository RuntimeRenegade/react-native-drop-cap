# React Native Drop Cap

A React Native library for creating beautiful drop cap text effects with automatic text wrapping, inspired by traditional typography and iOS `UITextView.textContainer.exclusionPaths`.

This library replicates the drop cap functionality demonstrated in [SwiftCodeSamples](https://github.com/teameh/swiftcodesamples) WrappingTextVC.swift, bringing iOS-style text exclusion behavior to React Native.

I needed a decent way of implementing a proper DropCap for Mirae by NOTGPT and this package was born!


## Features

✨ **Automatic Text Flow** - Text wraps naturally around drop cap characters
🎨 **Customizable Styling** - Full control over drop cap and text appearance
📏 **Smart Sizing** - Character-specific width calculations and responsive sizing
🔧 **TypeScript Support** - Complete type definitions included
📱 **Cross Platform** - Works on iOS and Android with platform-specific optimizations
⚡ **Performance Optimized** - Efficient text measurement and layout calculation
🐛 **Debug Mode** - Visual debugging tools for layout development

## Installation

```bash
npm install react-native-drop-cap
```

or

```bash
yarn add react-native-drop-cap
```

## Quick Start

```tsx
import React from 'react';
import { View } from 'react-native';
import { DropCapText } from 'react-native-drop-cap';

const MyComponent = () => {
  return (
    <View style={{ padding: 20 }}>
      <DropCapText>
        Once upon a time, in a distant kingdom, there lived a brave knight who 
        embarked on an extraordinary adventure that would change the course of 
        history forever.
      </DropCapText>
    </View>
  );
};
```

## Components

### DropCapText

The basic drop cap component with essential functionality.

```tsx
import { DropCapText } from 'react-native-drop-cap';

<DropCapText
  dropCapSize={72}
  linesSpanned={3}
  dropCapStyle={{ color: '#8B5A2B' }}
  textStyle={{ fontSize: 18, lineHeight: 28 }}
>
  Your text content here...
</DropCapText>
```

### AdvancedDropCapText

Enhanced version with precise text measurement and additional features.

```tsx
import { AdvancedDropCapText } from 'react-native-drop-cap';

<AdvancedDropCapText
  dropCapSize={80}
  textFontSize={18}
  linesSpanned={3}
  margin={12}
  enableValidation={true}
  debug={false}
  onTextLayout={(lines) => console.log(`Text spans ${lines} lines`)}
  onDropCapLayout={(width, height) => console.log(`Drop cap: ${width}x${height}`)}
>
  Your text content here...
</AdvancedDropCapText>
```

## API Reference

### DropCapText Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `string` | **required** | The text content to display |
| `dropCapStyle` | `TextStyle` | `{}` | Styling for the drop cap character |
| `textStyle` | `TextStyle` | `{}` | Styling for the body text |
| `containerStyle` | `ViewStyle` | `{}` | Styling for the container |
| `dropCapChar` | `string` | `undefined` | Custom drop cap character (overrides first letter) |
| `dropCapFont` | `string` | `'Times New Roman'` (iOS) / `'serif'` (Android) | Font family for drop cap |
| `dropCapSize` | `number` | `72` | Font size for the drop cap |
| `linesSpanned` | `number` | `3` | Number of text lines the drop cap spans |
| `onTextLayout` | `(lines: number) => void` | `undefined` | Callback when text layout completes |

### AdvancedDropCapText Props

Extends `DropCapText` props with additional features:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `textFontSize` | `number` | `18` | Font size for body text |
| `margin` | `number` | `8` | Margin between drop cap and text |
| `onDropCapLayout` | `(width: number, height: number) => void` | `undefined` | Drop cap dimension callback |
| `enableValidation` | `boolean` | `true` | Enable configuration validation |
| `debug` | `boolean` | `false` | Show debug overlays and console output |

## Advanced Usage

### Custom Drop Cap Character

```tsx
<DropCapText dropCapChar="★">
  This text will start with a star instead of the first letter.
</DropCapText>
```

### Responsive Styling

```tsx
import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const dropCapSize = width > 400 ? 80 : 64;

<DropCapText
  dropCapSize={dropCapSize}
  dropCapStyle={{
    color: '#8B5A2B',
    fontFamily: 'Georgia',
  }}
  textStyle={{
    fontSize: width > 400 ? 18 : 16,
    lineHeight: width > 400 ? 28 : 24,
  }}
>
  Your responsive text here...
</DropCapText>
```

### Debug Mode

Use debug mode to visualize text flow and troubleshoot layout issues:

```tsx
<AdvancedDropCapText
  debug={true}
  enableValidation={true}
>
  Debug mode shows visual indicators for drop cap exclusion zones
  and affected text lines.
</AdvancedDropCapText>
```

## Styling Examples

### Classic Book Style

```tsx
<DropCapText
  dropCapStyle={{
    fontFamily: 'Times New Roman',
    color: '#2C1810',
    fontWeight: 'bold',
  }}
  textStyle={{
    fontFamily: 'Times New Roman',
    fontSize: 16,
    lineHeight: 24,
    color: '#2C1810',
  }}
  containerStyle={{
    backgroundColor: '#F9F7F4',
    padding: 20,
  }}
>
  In the beginning was the Word, and the Word was with typography,
  and the Word was good typography.
</DropCapText>
```

### Modern Magazine Style

```tsx
<DropCapText
  dropCapSize={96}
  dropCapStyle={{
    fontFamily: 'Helvetica Neue',
    color: '#FF6B35',
    fontWeight: '900',
  }}
  textStyle={{
    fontFamily: 'Helvetica Neue',
    fontSize: 18,
    lineHeight: 28,
    color: '#333333',
  }}
>
  Modern design meets classic typography in this contemporary
  approach to drop cap text styling.
</DropCapText>
```

## Technical Implementation

This library implements text wrapping algorithms inspired by iOS `UITextView.textContainer.exclusionPaths`:

1. **Drop Cap Positioning** - Uses absolute positioning similar to `UIBezierPath(rect: dropCap.frame)`
2. **Text Flow Calculation** - Calculates available width per line, excluding drop cap area
3. **Character-Specific Sizing** - Optimizes drop cap dimensions based on character properties
4. **Cross-Platform Compatibility** - Handles iOS and Android text rendering differences

### SwiftCodeSamples Implementation Reference

The original Swift implementation from [teameh/swiftcodesamples](https://github.com/teameh/swiftcodesamples):

```swift
// Create exclusion paths for drop cap and image
textView.textContainer.exclusionPaths = [
  UIBezierPath(rect: dropCap.frame),
  UIBezierPath(rect: imageView.frame),
]
```

Our React Native equivalent:

```tsx
// Calculate text flow considering drop cap exclusion
const availableWidth = currentLineIndex < affectedLines 
  ? widthWithDropCap 
  : fullWidth;
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details.

## Inspiration

Inspired by:
- [SwiftCodeSamples WrappingTextVC](https://github.com/teameh/swiftcodesamples) by Tieme van Veen
- Traditional print typography and drop cap techniques
- iOS UITextView exclusionPaths functionality
# react-native-drop-cap
