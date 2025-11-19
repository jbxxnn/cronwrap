'use client';

import React, { useState } from 'react';
import { Button } from './ui/Button';
import { copyToClipboard } from '@/lib/utils/clipboard';

interface CopyButtonProps {
  text: string;
  label?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  text,
  label = 'Copy',
  variant = 'outline',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Button
      variant={variant}
      onClick={handleCopy}
      className="min-w-[100px]"
    >
      {copied ? '✓ Copied!' : label}
    </Button>
  );
};

