import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Layout = ({ 
  children, 
  showHeader = true, 
  showFooter = true,
  containerClass = "", 
  contentClass = "", 
  fullWidth = false 
}) => {
  return (
    <div className="min-h-screen w-full m-0 p-0">
      {showHeader && <Header />}

      {fullWidth ? (
        <div className="w-full m-0 p-0">
          {children}
        </div>
      ) : (
        <div className={`container mx-auto px-4 ${containerClass}`}>
          <div className={contentClass}>
            {children}
          </div>
        </div>
      )}

      {showFooter && <Footer />}
    </div>
  );
};

export default Layout;