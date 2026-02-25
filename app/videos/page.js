'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ArrowLeft, Play } from 'lucide-react';
import useStore from '@/store/useStore';
import { mockData } from '@/lib/mockData';
import { toast } from 'sonner';

const VideosPage = () => {
  const router = useRouter();
  const params = useParams();
  const topic = params.topic;
  const { currentUser, videoSource } = useStore();

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
    }
  }, [currentUser, router]);

  const videos = mockData[topic]?.videos;

  if (!videos) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-8 text-center">
            <p>Videos not found</p>
            <Button onClick={() => router.push('/topics')} className="mt-4">
              Back to Topics
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleDoneWatching = () => {
    toast.success('Great! Let\'s continue learning!');
    
    if (videoSource === 'popup') {
      // Came from failed simple quiz popup -> back to simple quiz
      router.push(`/quiz/${topic}?type=simple`);
    } else {
      // Came from learn page -> back to learn page
      router.push(`/learn/${topic}`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="ghost"
        onClick={() => router.push(`/learn/${topic}`)}
        className="mb-4"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Lesson
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent mb-2">
            Video Lessons: {topic}
          </h1>
          <p className="text-muted-foreground">Watch these helpful videos to learn more</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, rotateY: 5 }}
            >
              <Card className="h-full shadow-xl bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-950 dark:to-orange-950 border-4 border-amber-300 dark:border-amber-700 overflow-hidden">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Play className="h-5 w-5 text-red-500" />
                    {video.title}
                  </CardTitle>
                  <CardDescription>Video {index + 1}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                    <iframe
                      src={video.url}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={handleDoneWatching}
            size="lg"
            className="h-16 px-8 text-lg bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-xl"
          >
            <CheckCircle className="mr-2 h-6 w-6" />
            Done Watching ✓
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default VideosPage;