import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity,
  ScrollView, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Question {
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
}

interface QuizOptionProps {
  text: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean | null;
  disabled: boolean;
  onSelect: (index: number) => void;
}

const categories: readonly string[] = [
  "Introduction to React Native",
  "Setup & Environment",
  "Core Components",
  "Props & Customization",
  "State Management",
];

const questions: Question[] = [
  {
    category: categories[0],
    question: "How does React Native render user interface elements components on mobile devices?",
    options: [
      "It compiles entirely into a standard website embedded inside a WebView.",
      "It bridges JavaScript code to invoke native platform UI views.",
      "It bypasses mobile OS architectures and draws pixels directly via Canvas.",
      "It translates everything into C++ binary files before execution.",
    ],
    correctIndex: 1,
  },
  {
    category: categories[1],
    question: "Which tool allows you to build and run React Native projects quickly without installing Android Studio or Xcode configurations locally?",
    options: ["Metro Bundler", "Expo Go", "React Native CLI", "Cocoapods"],
    correctIndex: 1,
  },
  {
    category: categories[2],
    question: "Which core React Native component maps directly to a native wrapper that displays plaintext on screen?",
    options: ["<View>", "<ScrollView>", "<Text>", "<SafeAreaView>"],
    correctIndex: 2,
  },
  {
    category: categories[3],
    question: "Which of the following best describes 'Props' in React Native?",
    options: [
      "Data managed internally within a component that can change over time.",
      "Global application values that cannot be accessed by child components.",
      "Immutable configuration arguments passed down from parent to child components.",
      "Functions used exclusively to run network requests.",
    ],
    correctIndex: 2,
  },
  {
    category: categories[4],
    question: "When dealing with local component state via the 'useState' hook, what happens automatically when the state updater function is called?",
    options: [
      "The component triggers a re-render to update the user interface.",
      "The application completely restarts its bundle execution.",
      "The data is immediately stored permanently inside the device storage.",
      "The state freezes and becomes a read-only prop property.",
    ],
    correctIndex: 0,
  },
];

export default function Lab1Screen() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isExamFinished, setIsExamFinished] = useState(false);

  useEffect(() => {
    if (isExamFinished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev > 1) return prev - 1;

        if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex((i) => i + 1);
          setSelectedOption(null);
          return 30;
        }
        setIsExamFinished(true);
        return 0;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, isExamFinished]);

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === questions[currentQuestionIndex].correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleProceed = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setSelectedOption(null);
      setTimeLeft(30);
    } else {
      setIsExamFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsExamFinished(false);
    setTimeLeft(30);
  };

  if (isExamFinished) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.resultContainer}>
          <Text style={styles.resultEmoji}>🎓</Text>
		  <Text style={styles.score}>
            Exam Results
          </Text>
          <Text style={styles.score}>
            Your Score: {score} / {questions.length} 
          </Text>
		  <Text style={{...styles.score, color: "#3B82F6", fontSize: 48}}>
			{Math.round((score / questions.length) * 100)}%
		  </Text>
          <TouchableOpacity
            style={styles.restartButton}
            onPress={handleRestart}
          >
            <Text style={styles.buttonText}>🔄 Restart Exam</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const q = questions[currentQuestionIndex];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text style={styles.category}>{q.category}</Text>
            <View style={styles.timer}>
              <Text style={styles.timerText}>⏱️ {timeLeft}s</Text>
            </View>
          </View>
          <Text style={styles.questionNumber}>
            Question {currentQuestionIndex + 1}/{questions.length}
          </Text>
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` },
              ]}
            />
          </View>
        </View>

        <Text style={styles.questionText}>{q.question}</Text>

        {q.options.map((option, index) => {
          const isSelected = selectedOption === index;
          const isCorrectOption = index === q.correctIndex;

          let optionStyle = styles.option;
          let textStyle = styles.optionText;

          if (selectedOption !== null) {
            if (isSelected && isCorrectOption) {
              optionStyle = styles.optionCorrect;
            } else if (isSelected && !isCorrectOption) {
              optionStyle = styles.optionIncorrect;
            } else if (isCorrectOption) {
              optionStyle = styles.optionCorrect;
            }
            if (isSelected || isCorrectOption) {
              textStyle = styles.optionTextFeedback;
            }
          }

          return (
            <TouchableOpacity
              key={index}
              style={optionStyle}
              onPress={() => handleOptionSelect(index)}
              disabled={selectedOption !== null}
              activeOpacity={0.7}
            >
              <Text style={textStyle}>
                {option}
                {selectedOption !== null && isCorrectOption && ' ✅'}
                {selectedOption !== null && isSelected && !isCorrectOption && ' ❌'}
              </Text>
            </TouchableOpacity>
          );
        })}
        <View style={styles.scrollBottomSpacer} />
      </ScrollView>

      <TouchableOpacity
        style={[
          styles.proceedButton,
          selectedOption === null && styles.proceedButtonDisabled,
        ]}
        onPress={handleProceed}
        disabled={selectedOption === null}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.proceedButtonText,
            selectedOption === null && styles.proceedButtonTextDisabled,
          ]}
        >
          Proceed to Next Question
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#F8FAFC',
    padding: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6',
    flex: 1,
  },
  timer: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  timerText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  questionNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#64748B',
    marginTop: 8,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 3,
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 20,
    paddingHorizontal: 16,
    lineHeight: 26,
  },
  option: {
    backgroundColor: 'white',
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionCorrect: {
    backgroundColor: '#F0FDF4',
    borderColor: '#22C55E',
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIncorrect: {
    backgroundColor: '#FEF2F2',
    borderColor: '#EF4444',
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
    color: '#334155',
    flex: 1,
  },
  optionTextFeedback: {
    fontSize: 16,
    color: '#0F172A',
    fontWeight: '600',
    flex: 1,
  },
  proceedButton: {
    backgroundColor: '#3B82F6',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 10,
    alignItems: 'center',
  },
  proceedButtonDisabled: {
    backgroundColor: '#93C5FD',
  },
  proceedButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  proceedButtonTextDisabled: {
    color: 'white',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  resultEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  score: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 24,
  },
  restartButton: {
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  scrollContent: {
    flex: 1,
  },
  scrollBottomSpacer: {
    height: 16,
  },
});