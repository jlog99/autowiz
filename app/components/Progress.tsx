import React from 'react';
import { cn } from '../../lib/utils';

interface ProgressProps {
  value: number;
  max: number;
  className?: string;
}

export const Progress: React.FC<ProgressProps> = ({ value, max, className }) => {
  const percentage = (value / max) * 100;

  return (
    <div className={cn('w-full', className)}>
      <div className="h-2 w-full bg-gray-200 rounded-full">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="mt-2 text-sm text-gray-600">
        Step {value} of {max}
      </div>
    </div>
  );
};