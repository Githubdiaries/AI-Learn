'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Video, ClipboardCheck, Volume2, ArrowLeft } from 'lucide-react';
import useStore from '@/store/useStore';
import { mockData } from '@/lib/mockData';
import { toast } from 'sonner';
import Image from 'next/image';

const LearnPage = () => {
  const router = useRouter();
  const params = useParams();
  const topic = params.topic;
  const { currentUser, setLastTopicAttempted, setVideoSource, resetSimpleQuizAttempt } = useStore();
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
    } else if (topic) {
      setLastTopicAttempted(topic);
    }
  }, [currentUser, topic, router, setLastTopicAttempted]);

  const lessonData = mockData[topic]?.lesson;

  if (!lessonData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-8 text-center">
            <p>Topic not found</p>
            <Button onClick={() => router.push('/topics')} className="mt-4">
              Back to Topics
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleTextToSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      if (!isSpeaking) {
        const utterance = new SpeechSynthesisUtterance(lessonData.content);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.onend = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
        toast.success('Reading lesson aloud...');
      } else {
        setIsSpeaking(false);
      }
    } else {
      toast.error('Text-to-speech not supported in your browser');
    }
  };

  const handleWatchVideo = () => {
    setVideoSource('learn');
    router.push(`/videos/${topic}`);
  };

  const handlePracticeQuiz = () => {
    resetSimpleQuizAttempt();
    router.push(`/quiz/${topic}?type=main`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="ghost"
        onClick={() => router.push('/topics')}
        className="mb-4"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Topics
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <div className="relative w-full h-64 mb-4 rounded-lg overflow-hidden">
              <Image
                src={lessonData.image}
                alt={lessonData.title}
                fill
                className="object-cover"
              />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent">
              {lessonData.title}
            </CardTitle>
            <CardDescription>Let's learn together!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-lg leading-relaxed whitespace-pre-line">
                {lessonData.content}
              </p>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={handleTextToSpeech}
                variant="outline"
                className="gap-2"
              >
                <Volume2 className={`h-5 w-5 ${isSpeaking ? 'animate-pulse' : ''}`} />
                {isSpeaking ? 'Stop Reading' : 'Read Aloud'}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={handleWatchVideo}
                  size="lg"
                  className="w-full h-20 text-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  <Video className="mr-2 h-6 w-6" />
                  Watch Video
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={handlePracticeQuiz}
                  size="lg"
                  className="w-full h-20 text-lg bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                >
                  <ClipboardCheck className="mr-2 h-6 w-6" />
                  Practice Quiz
                </Button>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default LearnPage;