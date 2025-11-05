import React, { useState, useEffect } from 'react';
import { LocalParticipant, RemoteParticipant, ParticipantEvent } from 'livekit-client';
import { motion } from 'framer-motion';
import { Avatar } from './Avatar';
type ParticipantProps = {
  participant: LocalParticipant | RemoteParticipant;
};
export function Participant({ participant }: ParticipantProps) {
  const [isSpeaking, setIsSpeaking] = useState(participant.isSpeaking);
  const [isMuted, setIsMuted] = useState(participant.isMicrophoneMuted);
  useEffect(() => {
    const handleSpeakingChange = (speaking: boolean) => setIsSpeaking(speaking);
    const handleMutedChange = (muted: boolean) => setIsMuted(muted);
    participant.on(ParticipantEvent.IsSpeakingChanged, handleSpeakingChange);
    participant.on(ParticipantEvent.IsMicrophoneMuted, () => handleMutedChange(true));
    participant.on(ParticipantEvent.MicrophoneUnmuted, () => handleMutedChange(false));
    // Set initial state
    setIsSpeaking(participant.isSpeaking);
    setIsMuted(participant.isMicrophoneMuted);
    return () => {
      participant.off(ParticipantEvent.IsSpeakingChanged, handleSpeakingChange);
      participant.off(ParticipantEvent.IsMicrophoneMuted, () => handleMutedChange(true));
      participant.off(ParticipantEvent.MicrophoneUnmuted, () => handleMutedChange(false));
    };
  }, [participant]);
  const isLocal = participant instanceof LocalParticipant;
  const showSpeakingIndicator = isSpeaking && !isMuted;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center gap-4"
    >
      <div className="relative">
        {/* ✅ LOGIC FIX: Pass a single boolean to control all speaking animations */}
        <Avatar isSpeaking={showSpeakingIndicator} isMuted={isMuted} />
        {isLocal && (
          <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full shadow-md">
            You
          </div>
        )}
      </div>
      <p className="text-lg font-medium text-center truncate w-full">{participant.name || participant.identity}</p>
    </motion.div>
  );
}