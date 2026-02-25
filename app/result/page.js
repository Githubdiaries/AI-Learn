'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Video, ArrowRight } from 'lucide-react';
import useStore from '@/store/useStore';
import GrammaChu from '@/components/GrammaChu';
import Confetti from '@/components/Confetti';
import { toast } from 'sonner';

const ResultPage = () => {
  const router = useRouter();
  const { currentUser, quizScore, selectedTopic } = useStore();
  const [showConfetti, setShowConfetti] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  const passed = quizScore >= 70;

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
      return;
    }

    if (passed) {
      setShowConfetti(true);
    } else {
      // Auto redirect to simple quiz after 2 seconds
      setRedirecting(true);
      toast.info("Let's try an easier version first! 💪");
      const timer = setTimeout(() => {
        router.push(`/quiz/${selectedTopic}?type=simple`);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentUser, passed, router, selectedTopic, quizScore]);

  if (!currentUser || redirecting) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="py-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-500 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Redirecting to easier quiz...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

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
            <GrammaChu mood={passed ? 'happy' : 'sad'} size="large" />
            <CardTitle className="text-4xl font-bold mt-6">
              {passed ? (
                <span className="bg-gradient-to-r from-green-600 to-yellow-500 bg-clip-text text-transparent">
                  Amazing! You Passed! 🎉
                </span>
              ) : (
                <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                  Keep Trying! 💪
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
                {passed ? (
                  <p className="text-lg">
                    Excellent work! You've mastered <strong>{selectedTopic}</strong>! ✨
                  </p>
                ) : (
                  <p className="text-lg">
                    You need 70% or more to pass. Redirecting to an easier quiz...
                  </p>
                )}
              </div>
            </div>

            {passed && (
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
                      useStore.getState().setVideoSource('learn');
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
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default ResultPage;