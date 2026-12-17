import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ServicePage } from './components/ServicePage';
import { CategoryPage } from './components/CategoryPage';
import { StartBusinessPage } from './components/StartBusinessPage';
import { NotFoundPage } from './components/NotFoundPage';
import { ContactPage } from './components/ContactPage';
import { CareersPage } from './components/CareersPage';
import { AboutPage } from './components/AboutPage';
import { PrivacyPolicy, TermsOfService, RefundPolicy } from './components/LegalPages';
import { BlogListPage } from './components/BlogListPage';
import { BlogPostPage } from './components/BlogPostPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ScrollToTop } from './components/ScrollToTop';

/** Every page and the shared layout. Kept separate from the router so tests can render it at any URL. */
export function AppShell() {
  return (
    <>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/start-business" element={<StartBusinessPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:id" element={<BlogPostPage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/refund" element={<RefundPolicy />} />
            <Route path="/:categoryId/:serviceId" element={<ServicePage />} />
            {/* Category page, e.g. /gst — lists every service in that category */}
            <Route path="/:categoryId" element={<CategoryPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}
