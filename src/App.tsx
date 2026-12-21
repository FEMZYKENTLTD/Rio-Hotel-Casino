import { AnimatePresence } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { PageTransition } from './components/layout/PageTransition';
import { Home } from './pages/Home';
import { Suites } from './pages/Suites';
import { Casino } from './pages/Casino';
import { Dining } from './pages/Dining';
import { Entertainment } from './pages/Entertainment';
import { Recreation } from './pages/Recreation';
import { Offers } from './pages/Offers';
import { Gallery } from './pages/Gallery';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export default function App() {
  const location = useLocation();

  return (
    <div className="grain flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-noir"
      >
        Skip to content
      </a>

      <ScrollToTop />
      <Navbar />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />
            <Route
              path="/suites"
              element={
                <PageTransition>
                  <Suites />
                </PageTransition>
              }
            />
            <Route
              path="/casino"
              element={
                <PageTransition>
                  <Casino />
                </PageTransition>
              }
            />
            <Route
              path="/dining"
              element={
                <PageTransition>
                  <Dining />
                </PageTransition>
              }
            />
            <Route
              path="/entertainment"
              element={
                <PageTransition>
                  <Entertainment />
                </PageTransition>
              }
            />
            <Route
              path="/recreation"
              element={
                <PageTransition>
                  <Recreation />
                </PageTransition>
              }
            />
            <Route
              path="/offers"
              element={
                <PageTransition>
                  <Offers />
                </PageTransition>
              }
            />
            <Route
              path="/gallery"
              element={
                <PageTransition>
                  <Gallery />
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition>
                  <About />
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <Contact />
                </PageTransition>
              }
            />
            <Route
              path="*"
              element={
                <PageTransition>
                  <NotFound />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
