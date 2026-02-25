'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Send } from 'lucide-react';
import { toast } from 'sonner';
import GrammaChu from '@/components/GrammaChu';

const HelpPage = () => {
  const [problem, setProblem] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!problem.trim()) {
      toast.error('Please describe your problem');
      return;
    }

    // Save to localStorage (mock submission)
    const helpRequests = JSON.parse(localStorage.getItem('helpRequests') || '[]');
    helpRequests.push({
      problem,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('helpRequests', JSON.stringify(helpRequests));

    setSubmitted(true);
    toast.success('Help request submitted! We\'ll get back to you soon.');
    
    setTimeout(() => {
      setProblem('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <GrammaChu mood={submitted ? 'happy' : 'idle'} size="medium" />
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent mt-4">
              Need Help?
            </CardTitle>
            <CardDescription>
              Tell us what's troubling you and we'll help you out!
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12 space-y-4"
              >
                <div className="text-6xl">✅</div>
                <h3 className="text-2xl font-bold text-green-600">Request Submitted!</h3>
                <p className="text-muted-foreground">
                  Thank you for reaching out. We'll review your message and get back to you soon.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="problem">Describe your problem or question</Label>
                  <Textarea
                    id="problem"
                    placeholder="I'm having trouble with..."
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    rows={6}
                    className="resize-none"
                  />
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-purple-500 to-yellow-500 hover:from-purple-600 hover:to-yellow-600"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Submit Help Request
                  </Button>
                </motion.div>

                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Common Issues:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Can't see quiz questions</li>
                    <li>• Videos not playing</li>
                    <li>• Trouble logging in</li>
                    <li>• Need explanation on a topic</li>
                  </ul>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default HelpPage;