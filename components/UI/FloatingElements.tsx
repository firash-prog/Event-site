
import React from 'react';

const FloatingElements: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-amber-200/20 blur-3xl organic-blob" />
      <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-blue-200/20 blur-3xl organic-blob" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[50%] left-[40%] w-48 h-48 bg-rose-200/15 blur-3xl organic-blob" style={{ animationDelay: '4s' }} />
    </div>
  );
};

export default FloatingElements;
