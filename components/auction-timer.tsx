'use client';

import { Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';

interface AuctionTimerProps {
  endTime: Date;
}

export function AuctionTimer({ endTime }: AuctionTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState('');

  useEffect(() => {
    // Only run on client
    const updateTimer = () => {
      const now = new Date();
      const diff = endTime.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeRemaining('Ended');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeRemaining(`${days}d ${hours}h`);
      } else if (hours > 0) {
        setTimeRemaining(`${hours}h ${minutes}m`);
      } else {
        setTimeRemaining(`${minutes}m`);
      }
    };

    // Initial update
    updateTimer();

    // Update every minute
    const timer = setInterval(updateTimer, 60000);

    // Cleanup
    return () => clearInterval(timer);
  }, [endTime]);

  return (
    <Badge className="absolute bottom-2 left-2 bg-destructive text-destructive-foreground">
      <Clock className="w-3 h-3 mr-1" />
      {timeRemaining}
    </Badge>
  );
}
