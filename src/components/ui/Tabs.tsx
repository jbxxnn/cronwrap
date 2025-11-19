'use client';

import React, { useState } from 'react';

interface TabsProps {
  children: React.ReactNode;
  defaultTab?: string;
}

interface TabContextType {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TabContext = React.createContext<TabContextType | undefined>(undefined);

export const Tabs: React.FC<TabsProps> = ({ children, defaultTab }) => {
  const [activeTab, setActiveTab] = useState(defaultTab || '');

  return (
    <TabContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="w-full">{children}</div>
    </TabContext.Provider>
  );
};

interface TabListProps {
  children: React.ReactNode;
  className?: string;
}

export const TabList: React.FC<TabListProps> = ({ children, className = '' }) => {
  return (
    <div className={`flex border-b-2 border-gray-200 gap-1 ${className}`}>
      {children}
    </div>
  );
};

interface TabProps {
  value: string;
  children: React.ReactNode;
}

export const Tab: React.FC<TabProps> = ({ value, children }) => {
  const context = React.useContext(TabContext);
  if (!context) {
    throw new Error('Tab must be used within Tabs component');
  }

  const { activeTab, setActiveTab } = context;
  const isActive = activeTab === value;

  return (
    <button
      type="button"
      onClick={() => setActiveTab(value)}
      className={`
        px-6 py-3 text-sm font-semibold border-b-2 transition-all relative
        ${isActive
          ? 'border-blue-600 text-blue-600'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        }
      `}
    >
      {children}
      {isActive && (
        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"></span>
      )}
    </button>
  );
};

interface TabPanelProps {
  value: string;
  children: React.ReactNode;
}

export const TabPanel: React.FC<TabPanelProps> = ({ value, children }) => {
  const context = React.useContext(TabContext);
  if (!context) {
    throw new Error('TabPanel must be used within Tabs component');
  }

  const { activeTab } = context;

  if (activeTab !== value) {
    return null;
  }

  return (
    <div className="mt-4">
      {children}
    </div>
  );
};

