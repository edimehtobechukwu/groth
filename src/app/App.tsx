import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Studio from './pages/Studio';
import News from './pages/News';
import Contact from './pages/Contact';
import Research from './pages/Research';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Home />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="studio" element={<Studio />} />
          <Route path="news" element={<News />} />
          <Route path="contact" element={<Contact />} />
          <Route path="research" element={<Research />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
