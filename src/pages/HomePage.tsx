import React from 'react';
import { Lobby } from '@/components/Lobby';
import { Room } from '@/components/Room';
import { useAppStore } from '@/lib/store';
import { Toaster } from '@/components/ui/sonner';
export function HomePage() {
  const token = useAppStore(s => s.token);
  return (
    <div className="bg-background text-foreground min-h-screen antialiased">
      {token ? <Room /> : <Lobby />}
      <Toaster richColors position="top-center" />
    </div>
  );
}