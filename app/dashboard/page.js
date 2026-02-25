'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, TrendingUp } from 'lucide-react';
import useStore from '@/store/useStore';
import GrammaChu from '@/components/GrammaChu';

const DashboardPage = () => {
  const router = useRouter();
  const { currentUser, lastTopicAttempted } = useStore();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token || !currentUser) {
      router.push('/login');
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="max-w-3xl mx-auto shadow-2xl bg-gradient-to-br from-white to-purple-50 dark:from-gray-900 dark:to-purple-950">
          <CardHeader className="text-center pb-4">
            <GrammaChu mood="happy" size="large" />
            <CardTitle className="text-4xl font-bold mt-6 bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent">
              Welcome back, {currentUser.name}! 🎉
            </CardTitle>
            <CardDescription className="text-lg mt-2">
              Ready to master grammar with GrammaChu?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {lastTopicAttempted && (
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg border-2 border-yellow-400"
              >
                <div className="flex items-center gap-2 text-yellow-800 dark:text-yellow-300">
                  <TrendingUp className="h-5 w-5" />
                  <span className="font-medium">
                    Last topic: <strong>{lastTopicAttempted}</strong>
                  </span>
                </div>
              </motion.div>
            )}

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                onClick={() => router.push('/classes')}
                size="lg"
                className="w-full h-16 text-xl bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 hover:from-purple-600 hover:via-pink-600 hover:to-yellow-600 shadow-lg"
              >
                <Sparkles className="mr-3 h-6 w-6" />
                Start Learning
              </Button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-purple-600">5</div>
                  <p className="text-sm text-muted-foreground">Topics Available</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-pink-600">7</div>
                  <p className="text-sm text-muted-foreground">Classes</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-yellow-600">∞</div>
                  <p className="text-sm text-muted-foreground">Learning Fun</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default DashboardPage;