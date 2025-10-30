import { MinisRouter } from '@shopify/shop-minis-react';
import { Routes, Route } from 'react-router';
import { IntroPage } from './pages/IntroPage';
import { StyleSelectionPage } from './pages/StyleSelectionPage';
import { ResultsPage } from './pages/ResultsPage';

export function App() {
  return (
    <MinisRouter>
      <Routes>
        <Route path="/" element={<IntroPage />} />
        <Route path="/styles" element={<StyleSelectionPage />} />
        <Route path="/results" element={<ResultsPage />} />
      </Routes>
    </MinisRouter>
  );
}
