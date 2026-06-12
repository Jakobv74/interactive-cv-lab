import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { AIAssessments } from './pages/AIAssessments';
import { ModelAssessment } from './pages/ModelAssessment';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { Stack } from './pages/Stack';
import { Stats } from './pages/Stats';
import { MyBrain } from './pages/MyBrain';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ai" element={<AIAssessments />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="stack" element={<Stack />} />
          <Route path="stats" element={<Stats />} />
          <Route path="my-brain" element={<MyBrain />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route path="/ai/:model" element={<ModelAssessment />} />
      </Routes>
    </HashRouter>
  );
}
