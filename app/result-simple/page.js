'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Video, RefreshCw, ArrowRight, Sparkles } from 'lucide-react';
import useStore from '@/store/useStore';
import GrammaChu from '@/components/GrammaChu';
import Confetti from '@/components/Confetti';
import { toast } from 'sonner';

const ResultSimplePage = () => {
  const router = useRouter();
  const {
    currentUser,
    quizScore,
    selectedTopic,
    simpleQuizAttemptCount,
    incrementSimpleQuizAttempt,
    setVideoSource
  } = useStore();
  
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showMainQuizPrompt, setShowMainQuizPrompt] = useState(false);

  const passed = quizScore >= 70;
  const isRetakeAndPassed = simpleQuizAttemptCount > 0 && quizScore >= 75;

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
      return;
    }

    if (passed) {
      setShowConfetti(true);
      
      // Check if this is a retake and score >= 75%
      if (isRetakeAndPassed) {
        setShowMainQuizPrompt(true);
      }
    } else {
      // Show popup for failed simple quiz
      setShowPopup(true);
    }
  }, [currentUser, passed, isRetakeAndPassed, router]);

  const handleWatchVideo = () => {
    setShowPopup(false);
    setVideoSource('popup');
    router.push(`/videos/${selectedTopic}`);
  };

  const handleRetakeQuiz = () => {
    setShowPopup(false);
    incrementSimpleQuizAttempt();
    router.push(`/quiz/${selectedTopic}?type=simple`);
  };

  const handleTakeMainQuiz = () => {
    toast.success("Great! Let's prove it on the main quiz! 🏆");
    router.push(`/quiz/${selectedTopic}?type=main`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Confetti trigger={showConfetti} />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <GrammaChu mood={passed ? 'happy' : 'encouraging'} size="large" />
            <CardTitle className="text-4xl font-bold mt-6">
              {passed ? (
                <span className="bg-gradient-to-r from-green-600 to-yellow-500 bg-clip-text text-transparent">
                  Great Job! 🎉
                </span>
              ) : (
                <span className="bg-gradient-to-r from-orange-600 to-yellow-500 bg-clip-text text-transparent">
                  You Can Do It! 💪
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <div className="inline-block">
                <motion.div
                  className={`text-7xl font-bold ${
                    passed ? 'text-green-600' : 'text-orange-600'
                  }`}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: 2 }}
                >
                  {quizScore}%
                </motion.div>
                <p className="text-muted-foreground mt-2">Your Score</p>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                {isRetakeAndPassed ? (
                  <div className="space-y-2">
                    <p className="text-lg font-semibold">
                      Excellent improvement! ✨
                    </p>
                    <p className="text-base">
                      Now prove it on the main quiz to unlock the next lesson! 🏆
                    </p>
                  </div>
                ) : passed ? (
                  <p className="text-lg">
                    Well done! You've passed the simple quiz! Keep it up! 🌟
                  </p>
                ) : (
                  <p className="text-lg">
                    Don't worry! Let's try again. Choose to watch a video or retake the quiz.
                  </p>
                )}
              </div>
            </div>

            {isRetakeAndPassed ? (
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={handleTakeMainQuiz}
                  size="lg"
                  className="w-full h-16 text-lg bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Take Main Quiz
                </Button>
              </motion.div>
            ) : (
              passed && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Button
                      onClick={() => router.push('/topics')}
                      size="lg"
                      className="w-full h-16 text-lg bg-gradient-to-r from-purple-500 to-pink-500"
                    >
                      <ArrowRight className="mr-2 h-5 w-5" />
                      Next Lesson
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Button
                      onClick={() => {
                        setVideoSource('learn');
                        router.push(`/videos/${selectedTopic}`);
                      }}
                      size="lg"
                      variant="outline"
                      className="w-full h-16 text-lg"
                    >
                      <Video className="mr-2 h-5 w-5" />
                      Watch Next Video
                    </Button>
                  </motion.div>
                </div>
              )
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Popup for failed simple quiz */}
      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center">
              What would you like to do?
            </DialogTitle>
            <DialogDescription className="text-center">
              Choose an option to help you learn better
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 py-4">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handleWatchVideo}
                size="lg"
                className="w-full h-16 text-lg bg-gradient-to-r from-purple-500 to-pink-500"
              >
                <Video className="mr-2 h-5 w-5" />
                Watch Video 🎥
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={handleRetakeQuiz}
                size="lg"
                variant="outline"
                className="w-full h-16 text-lg"
              >
                <RefreshCw className="mr-2 h-5 w-5" />
                Retake Quiz 🔄
              </Button>
            </motion.div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ResultSimplePage;