import React from 'react';
import { ScrollView, View, StyleSheet, Text } from 'react-native';
import { DropCapText, AdvancedDropCapText } from '../src';

const ExampleApp: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.title}>Basic Drop Cap Example</Text>
        <DropCapText
          dropCapSize={72}
          dropCapStyle={{
            color: '#8B5A2B',
            fontFamily: 'Georgia',
          }}
          textStyle={{
            fontSize: 18,
            lineHeight: 28,
            color: '#2C1810',
            fontFamily: 'Georgia',
          }}
          containerStyle={styles.textContainer}
        >
          Once upon a time, in a distant kingdom filled with ancient mysteries and forgotten legends, there lived a brave knight whose courage was matched only by his unwavering dedication to protecting the innocent. His name was Sir Galahad, and his story would become the stuff of legends.
        </DropCapText>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Advanced Drop Cap with Debug</Text>
        <AdvancedDropCapText
          dropCapSize={80}
          textFontSize={16}
          linesSpanned={4}
          margin={12}
          debug={false}
          dropCapStyle={{
            color: '#FF6B35',
            fontFamily: 'Helvetica Neue',
            fontWeight: '900',
          }}
          textStyle={{
            fontSize: 16,
            lineHeight: 24,
            color: '#333333',
            fontFamily: 'Helvetica Neue',
          }}
          containerStyle={styles.textContainer}
          onTextLayout={(lines: number) => console.log(`Advanced text spans ${lines} lines`)}
        >
          Modern typography meets classic design principles in this advanced implementation of drop cap text. The algorithm carefully calculates text flow around the large initial character, creating a beautiful and readable layout that pays homage to centuries of typographic tradition.
        </AdvancedDropCapText>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Custom Drop Cap Character</Text>
        <DropCapText
          dropCapChar="★"
          dropCapSize={64}
          dropCapStyle={{
            color: '#FFD700',
            textShadowColor: '#FFA500',
            textShadowOffset: { width: 2, height: 2 },
            textShadowRadius: 4,
          }}
          textStyle={{
            fontSize: 16,
            lineHeight: 24,
            color: '#4A4A4A',
          }}
          containerStyle={styles.textContainer}
        >
          This example demonstrates using a custom character as the drop cap instead of the first letter of the text. The star symbol creates an eye-catching beginning to this paragraph about the versatility of the drop cap component.
        </DropCapText>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Book Style Layout</Text>
        <DropCapText
          dropCapSize={68}
          linesSpanned={3}
          dropCapStyle={{
            color: '#1A1A1A',
            fontFamily: 'Times New Roman',
            fontWeight: 'bold',
          }}
          textStyle={{
            fontSize: 17,
            lineHeight: 26,
            color: '#1A1A1A',
            fontFamily: 'Times New Roman',
            textAlign: 'justify',
          }}
          containerStyle={StyleSheet.flatten([styles.textContainer, styles.bookStyle])}
        >
          In the tradition of fine book typography, this example showcases how drop caps have been used for centuries to mark the beginning of chapters and important sections. The careful balance between the large initial letter and the flowing text creates a harmonious and elegant reading experience.
        </DropCapText>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  section: {
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  textContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bookStyle: {
    backgroundColor: '#FEFEFE',
    borderLeftWidth: 4,
    borderLeftColor: '#8B5A2B',
    paddingLeft: 24,
  },
});

export default ExampleApp;
