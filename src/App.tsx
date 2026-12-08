import { Routes, Route } from 'react-router';
import { AppStateProvider } from './state';
import CatalogPage from './pages/CatalogPage';
import BusinessPage from './pages/BusinessPage';
import DealsPage from './pages/DealsPage';

export default function App() {
  return (
    <AppStateProvider>
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/business/:id" element={<BusinessPage />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="*" element={<CatalogPage />} />
      </Routes>
    </AppStateProvider>
  );
}
