import { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "sonner";
import { 
  getLevelContent, 
  getNextLevel, 
  type Phase, 
  type Difficulty 
} from "@/data/gameData";
import GameStats from "./GameStats";
import TypingDisplay from "./TypingDisplay";
import LevelIndicator from "./LevelIndicator";
import GameOver from "./GameOver";
import StartScreen from "./StartScreen";
import RetryDialog from "./RetryDialog";

type GameState = 'start' | 'playing' | 'gameover' | 'victory';

const NoBackspaceGame = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [phase, setPhase] = useState<Phase>('words');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [levelContent, setLevelContent] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [time, setTime] = useState(0);
  const [keystrokes, setKeystrokes] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalChars, setTotalChars] = useState(0);
  const [backspacesUsed, setBackspacesUsed] = useState(0);
  const [isLevelUp, setIsLevelUp] = useState(false);
  const [shakeError, setShakeError] = useState(false);
  const [showRetryDialog, setShowRetryDialog] = useState(false);
  
  const maxBackspaces = 3;
  const containerRef = useRef<HTMLDivElement>(null);

  const currentText = levelContent[currentIndex] || '';

  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;

  const startGame = useCallback(() => {
    setGameState('playing');
    setPhase('words');
    setDifficulty('easy');
    setLevelContent(getLevelContent('words', 'easy').slice(0, 5));
    setCurrentIndex(0);
    setUserInput('');
    setTime(0);
    setKeystrokes(0);
    setTotalKeystrokes(0);
    setCorrectChars(0);
    setTotalChars(0);
    setBackspacesUsed(0);
    setIsLevelUp(false);
    containerRef.current?.focus();
  }, []);

  const advanceToNext = useCallback(() => {
    const text = currentText;
    let correct = 0;
    for (let i = 0; i < userInput.length; i++) {
      if (userInput[i] === text[i]) correct++;
    }
    setCorrectChars(prev => prev + correct);
    setTotalChars(prev => prev + text.length);

    if (currentIndex < levelContent.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setUserInput('');
    } else {
      const nextLevel = getNextLevel(phase, difficulty);
      if (nextLevel) {
        setIsLevelUp(true);
        setTimeout(() => setIsLevelUp(false), 500);
        setPhase(nextLevel.phase);
        setDifficulty(nextLevel.difficulty);
        const itemCount = nextLevel.phase === 'words' ? 5 : 3;
        setLevelContent(getLevelContent(nextLevel.phase, nextLevel.difficulty).slice(0, itemCount));
        setCurrentIndex(0);
        setUserInput('');
        toast.success(`Level Up! ${nextLevel.phase === 'sentences' && nextLevel.difficulty === 'easy' ? 'Now typing sentences!' : ''}`);
      } else {
        setGameState('victory');
      }
    }
  }, [currentIndex, levelContent.length, phase, difficulty, currentText, userInput]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameState === 'start') {
      if (e.key === 'Enter') {
        startGame();
      }
      return;
    }

    if (gameState !== 'playing' || showRetryDialog) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      
      if (phase === 'sentences') {
        if (backspacesUsed < maxBackspaces) {
          setBackspacesUsed(prev => prev + 1);
          setUserInput(prev => prev.slice(0, -1));
          setKeystrokes(prev => prev + 1);
          setTotalKeystrokes(prev => prev + 1);
          
          const remaining = maxBackspaces - backspacesUsed - 1;
          if (remaining === 0) {
            toast.warning('Last life used! Be careful!');
          } else {
            toast.info(`Backspace used! ${remaining} ${remaining === 1 ? 'life' : 'lives'} remaining`);
          }
        } else {
          setGameState('gameover');
          toast.error('Out of lives! Game Over!');
        }
      } else {
        setShakeError(true);
        setTimeout(() => setShakeError(false), 300);
        setShowRetryDialog(true);
      }
      return;
    }

    if (e.key === 'Enter' && userInput === currentText) {
      advanceToNext();
      return;
    }

    if (e.key.length === 1) {
      if (userInput.length < currentText.length) {
        setUserInput(prev => prev + e.key);
        setKeystrokes(prev => prev + 1);
        setTotalKeystrokes(prev => prev + 1);

        if (userInput.length + 1 === currentText.length) {
          const newInput = userInput + e.key;
          if (newInput === currentText) {
            setTimeout(() => advanceToNext(), 150);
          }
        }
      }
    }
  }, [gameState, phase, backspacesUsed, maxBackspaces, userInput, currentText, startGame, advanceToNext, showRetryDialog]);

  const handleRetry = useCallback(() => {
    setShowRetryDialog(false);
    setUserInput('');
    containerRef.current?.focus();
  }, []);

  const handleQuit = useCallback(() => {
    setShowRetryDialog(false);
    setGameState('start');
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  useEffect(() => {
    if (gameState === 'playing') {
      containerRef.current?.focus();
    }
  }, [gameState]);

  if (gameState === 'start') {
    return (
      <div 
        ref={containerRef} 
        tabIndex={0} 
        className="outline-none min-h-screen p-4 md:p-8"
      >
        <StartScreen onStart={startGame} />
      </div>
    );
  }

  if (gameState === 'gameover' || gameState === 'victory') {
    return (
      <div className="min-h-screen p-4 md:p-8">
        <GameOver
          isVictory={gameState === 'victory'}
          totalTime={time}
          totalKeystrokes={totalKeystrokes}
          accuracy={accuracy}
          onRestart={startGame}
        />
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      tabIndex={0}
      className="outline-none min-h-screen p-4 md:p-8 flex flex-col"
    >
      <header className="text-center mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary text-glow-cyan animate-flicker">
          NO BACKSPACE
        </h1>
      </header>

      <div className="flex-1 flex flex-col gap-8 max-w-4xl mx-auto w-full">
        <LevelIndicator
          phase={phase}
          difficulty={difficulty}
          currentIndex={currentIndex}
          totalItems={levelContent.length}
          isLevelUp={isLevelUp}
        />

        <GameStats
          time={time}
          keystrokes={keystrokes}
          accuracy={accuracy}
          backspacesUsed={backspacesUsed}
          maxBackspaces={maxBackspaces}
          showBackspaces={phase === 'sentences'}
        />

        <div className={shakeError ? 'animate-shake' : ''}>
          <TypingDisplay
            text={currentText}
            userInput={userInput}
            isActive={gameState === 'playing'}
          />
        </div>

        <p className="text-center text-sm text-muted-foreground">
          {userInput === currentText 
            ? 'Press Enter to continue' 
            : 'Start typing...'}
        </p>
      </div>

      <RetryDialog
        open={showRetryDialog}
        onRetry={handleRetry}
        onQuit={handleQuit}
      />
    </div>
  );
};

export default NoBackspaceGame;