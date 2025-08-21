import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

/**
 * RootLayout component that wraps all pages with consistent Header and Footer
 * This eliminates the need to import Header and Footer in every page component
 */
const RootLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Always visible at the top */}
      <Header />

      
      {/* Main content area - Pages will render here via Outlet */}
      <main className="flex-1 bg-background">
        <Outlet />
      </main>
      
      {/* Footer - Always visible at the bottom */}
      <Footer />
    </div>
  );
};

export default RootLayout;
