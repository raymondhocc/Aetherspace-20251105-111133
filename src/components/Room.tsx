import React, { useEffect, useState } from 'react';
import { Room as LiveKitRoom, RoomEvent, LocalParticipant, RemoteParticipant } from 'livekit-client';
import { useAppStore } from '@/lib/store';
import { Participant } from './Participant';
import { Button } from './ui/button';
import { Mic, MicOff, PhoneOff } from 'lucide-react';
import { toast } from 'sonner';
export function Room() {
  // ✅ CRITICAL FIX: Select primitives individually to prevent infinite loops.
  const token = useAppStore(s => s.token);
  const wsUrl = useAppStore(s => s.wsUrl);
  const roomName = useAppStore(s => s.roomName);
  const setConnected = useAppStore(s => s.setConnected);
  const disconnect = useAppStore(s => s.disconnect);
  const [room, setRoom] = useState<LiveKitRoom | null>(null);
  const [participants, setParticipants] = useState<Map<string, LocalParticipant | RemoteParticipant>>(new Map());
  const [isMuted, setIsMuted] = useState(false);
  useEffect(() => {
    if (!token || !wsUrl) return;
    const newRoom = new LiveKitRoom({
      adaptiveStream: true,
      dynacast: true,
    });
    setRoom(newRoom);
    const connectToRoom = async () => {
      try {
        await newRoom.connect(wsUrl, token);
        toast.success(`Connected to room: ${roomName}`);
        setConnected(true);
        newRoom.on(RoomEvent.ParticipantConnected, handleParticipantChange);
        newRoom.on(RoomEvent.ParticipantDisconnected, handleParticipantChange);
        newRoom.on(RoomEvent.Disconnected, handleDisconnect);
        handleParticipantChange(); // Initial population
        // Enable microphone by default
        await newRoom.localParticipant.setMicrophoneEnabled(true);
        setIsMuted(false);
      } catch (error) {
        console.error('Failed to connect to LiveKit room', error);
        toast.error('Failed to connect to the room.');
        disconnect();
      }
    };
    const handleParticipantChange = () => {
      const newParticipants = new Map();
      newParticipants.set(newRoom.localParticipant.sid, newRoom.localParticipant);
      newRoom.remoteParticipants.forEach((p) => newParticipants.set(p.sid, p));
      setParticipants(new Map(newParticipants));
    };
    const handleDisconnect = () => {
      toast.info('You have been disconnected.');
      disconnect();
    };
    connectToRoom();
    return () => {
      newRoom.disconnect();
      newRoom.removeAllListeners();
    };
  }, [token, wsUrl, roomName, setConnected, disconnect]);
  const handleLeave = async () => {
    if (room) {
      await room.disconnect();
    }
    // disconnect() is called by the 'Disconnected' event listener, so no need to call it here.
  };
  const toggleMute = async () => {
    if (room && room.localParticipant) {
      const newMutedState = !isMuted;
      await room.localParticipant.setMicrophoneEnabled(!newMutedState);
      setIsMuted(newMutedState);
    }
  };
  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-indigo-50 via-white to-teal-50 dark:from-indigo-950/30 dark:via-background dark:to-teal-950/30">
      <header className="p-4 text-center">
        <h1 className="font-display text-4xl font-bold text-gray-800 dark:text-gray-200">{roomName}</h1>
      </header>
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {Array.from(participants.values()).map((p) => (
            <Participant key={p.sid} participant={p} />
          ))}
        </div>
      </main>
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-white/50 dark:bg-black/50 backdrop-blur-lg">
        <div className="max-w-md mx-auto flex items-center justify-center gap-4">
          <Button
            onClick={toggleMute}
            size="lg"
            variant={isMuted ? 'destructive' : 'secondary'}
            className="rounded-full w-16 h-16 shadow-lg"
          >
            {isMuted ? <MicOff size={28} /> : <Mic size={28} />}
          </Button>
          <Button
            onClick={handleLeave}
            size="lg"
            variant="destructive"
            className="rounded-full w-16 h-16 shadow-lg"
          >
            <PhoneOff size={28} />
          </Button>
        </div>
      </footer>
    </div>
  );
}