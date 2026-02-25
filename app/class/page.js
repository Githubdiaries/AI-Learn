'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, GraduationCap } from 'lucide-react';
import useStore from '@/store/useStore';
import { toast } from 'sonner';

const ClassesPage = () => {
  const router = useRouter();
  const { currentUser, setSelectedClass } = useStore();

  useEffect(() => {
    if (!currentUser) {
      router.push('/login');
    }
  }, [currentUser, router]);

  const classes = [1, 2, 3, 4, 5, 6, 7];

  const handleClassSelect = (classNum) => {
    setSelectedClass(classNum);
    toast.success(`Class ${classNum} selected!`);
    router.push('/topics');
  };

  const getClassIcon = (num) => {
    return num % 2 === 0 ? <BookOpen className="h-12 w-12" /> : <GraduationCap className="h-12 w-12" />;
  };

  const getGradientClass = (num) => {
    const gradients = [
      'from-purple-400 to-pink-400',
      'from-pink-400 to-yellow-400',
      'from-yellow-400 to-orange-400',
      'from-orange-400 to-red-400',
      'from-red-400 to-purple-400',
      'from-purple-500 to-blue-500',
      'from-blue-500 to-green-500'
    ];
    return gradients[num - 1];
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent mb-2">
          Select Your Class
        </h1>
        <p className="text-muted-foreground">Choose your grade to start learning</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {classes.map((classNum, index) => (
          <motion.div
            key={classNum}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Card
              className={`cursor-pointer h-48 bg-gradient-to-br ${getGradientClass(classNum)} text-white shadow-xl hover:shadow-2xl transition-all duration-300 border-4 border-white dark:border-gray-800`}
              onClick={() => handleClassSelect(classNum)}
            >
              <CardContent className="flex flex-col items-center justify-center h-full space-y-4">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: 'reverse'
                  }}
                >
                  {getClassIcon(classNum)}
                </motion.div>
                <div className="text-center">
                  <h2 className="text-3xl font-bold">Class {classNum}</h2>
                  <p className="text-sm opacity-90">Grade {classNum}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ClassesPage;