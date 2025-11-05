import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
export function Lobby() {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('avatar');
  const [isLoading, setIsLoading] = useState(false);
  const setConnectionDetails = useAppStore(s => s.setConnectionDetails);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !room.trim() || isLoading) return;
    setIsLoading(true);
    const toastId = toast.loading('Joining AetherSpace...');
    try {
      const response = await fetch('/api/livekit/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomName: room, participantName: name }),
      });
      const result = await response.json();
      if (result.success) {
        toast.success('Token received! Connecting...', { id: toastId });
        setConnectionDetails({
          token: result.data.token,
          wsUrl: result.data.wsUrl,
          roomName: room,
          participantName: name,
        });
      } else {
        throw new Error(result.error || 'Failed to get token.');
      }
    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast.error(`Failed to join: ${errorMessage}`, { id: toastId });
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-teal-50 dark:from-indigo-950/30 dark:via-background dark:to-teal-950/30 p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="font-display text-6xl md:text-8xl font-bold text-gray-800 dark:text-gray-200">
          AetherSpace
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground">
          A whimsical real-time avatar experience.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="w-full max-w-md shadow-2xl shadow-indigo-500/10 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-3xl font-display text-center">Join a Room</CardTitle>
            <CardDescription className="text-center">Enter your name and a room to begin.</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-lg">Your Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Charming Orb"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-12 text-lg rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="room" className="text-lg">Room Name</Label>
                <Input
                  id="room"
                  type="text"
                  placeholder="The Ether"
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  required
                  className="h-12 text-lg rounded-xl"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                type="submit"
                className="w-full h-14 text-xl font-bold rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-transform duration-200 hover:scale-105 active:scale-100"
                disabled={isLoading || !name.trim() || !room.trim()}
              >
                {isLoading ? <Loader2 className="mr-2 h-6 w-6 animate-spin" /> : 'Join AetherSpace'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
      <footer className="absolute bottom-4 text-center text-muted-foreground/80 text-sm">
        <p>Built with ❤��� at Cloudflare</p>
      </footer>
    </div>
  );
}