'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare, Clock, Book, FileText, Users } from 'lucide-react';
import useStore from '@/store/useStore';
import { topicsList } from '@/lib/mockData';
import { toast } from 'sonner';

const TopicsPage = () => {
  const router = useRouter();
  const { currentUser, selectedClass, setSelectedTopic } = useStore();

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
    } else if (!selectedClass) {
      router.push('/classes');
    }
  }, [currentUser, selectedClass, router]);

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    toast.success(`Let's learn about ${topic}!`);
    router.push(`/learn/${topic}`);
  };

  const getTopicIcon = (index) => {
    const icons = [MessageSquare, Clock, Book, FileText, Users];
    const Icon = icons[index];
    return <Icon className="h-16 w-16" />;
  };

  const getTopicGradient = (index) => {
    const gradients = [
      'from-purple-500 to-pink-500',
      'from-pink-500 to-yellow-500',
      'from-yellow-500 to-orange-500',
      'from-orange-500 to-red-500',
      'from-red-500 to-purple-500'
    ];
    return gradients[index];
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent mb-2">
          Choose Your Topic
        </h1>
        <p className="text-muted-foreground">Select a grammar topic to master</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {topicsList.map((topic, index) => (
          <motion.div
            key={topic}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Card
              className={`cursor-pointer h-56 bg-gradient-to-br ${getTopicGradient(index)} text-white shadow-xl hover:shadow-2xl transition-all duration-300 border-4 border-white dark:border-gray-800 overflow-hidden relative`}
              onClick={() => handleTopicSelect(topic)}
            >
              {/* Animated background pattern */}
              <motion.div
                className="absolute inset-0 opacity-10"
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  repeatType: 'reverse'
                }}
                style={{
                  backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }}
              />
              
              <CardContent className="flex flex-col items-center justify-center h-full space-y-4 relative z-10">
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: 'reverse'
                  }}
                >
                  {getTopicIcon(index)}
                </motion.div>
                <div className="text-center">
                  <h2 className="text-2xl font-bold">{topic}</h2>
                  <p className="text-sm opacity-90 mt-1">Click to start learning</p>
                </div>
                
                {/* Sparkle effect */}
                <motion.div
                  className="absolute top-4 right-4 text-2xl"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                >
                  ✨
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TopicsPage;