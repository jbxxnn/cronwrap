'use client';

import React from 'react';
import { Card } from './ui/Card';

interface InstructionCardProps {
  title: string;
  steps: string[];
  icon?: React.ReactNode;
}

export const InstructionCard: React.FC<InstructionCardProps> = ({ title, steps, icon }) => {
  return (
    <Card className="bg-blue-50 border-blue-200">
      <div className="flex items-start">
        {icon && (
          <div className="flex-shrink-0 mr-3 mt-1">
            {icon}
          </div>
        )}
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-blue-900 mb-2">{title}</h4>
          <ol className="space-y-1.5">
            {steps.map((step, index) => (
              <li key={index} className="text-xs text-blue-800 flex items-start">
                <span className="font-semibold mr-2 text-blue-600">{index + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Card>
  );
};

