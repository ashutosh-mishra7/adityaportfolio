import React from 'react';
import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Cursor from './Cursor';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col relative selection:bg-primary/30">
      <Cursor />
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
