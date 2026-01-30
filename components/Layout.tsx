import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-beige-300 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-beige-100 rounded-[2rem] shadow-xl overflow-hidden min-h-[800px] flex flex-col relative border border-white/50">
        {children}
      </div>
    </div>
  );
};
