import React from 'react';

const PageWrapper = ({ children }) => {
  return (
    <div className="fade-in-slide-up">
      {children}
    </div>
  );
};

export default PageWrapper;

