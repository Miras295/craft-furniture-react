import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MainLayout } from './layouts/MainLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { SuccessPage } from './pages/SuccessPage';
import { NotFoundPage } from './pages/NotFoundPage';

const RegisterPage = lazy(() =>
  import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const PerformancePage = lazy(() =>
  import('./pages/PerformancePage').then((m) => ({ default: m.PerformancePage }))
);
const ApiCatalogPage = lazy(() =>
  import('./pages/ApiCatalogPage').then((m) => ({ default: m.ApiCatalogPage }))
);
const ResiliencePage = lazy(() =>
  import('./pages/ResiliencePage').then((m) => ({ default: m.ResiliencePage }))
);
const ConfiguratorPage = lazy(() =>
  import('./pages/ConfiguratorPage').then((m) => ({ default: m.ConfiguratorPage }))
);
const SummaryPage = lazy(() =>
  import('./pages/SummaryPage').then((m) => ({ default: m.SummaryPage }))
);

function RouteFallback() {
  return (
    <div className="cf-grid" aria-busy="true">
      <div className="cf-skeleton" />
      <div className="cf-skeleton" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <ErrorBoundary>
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<MainLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="catalog" element={<CatalogPage />} />
                    <Route path="product/:id" element={<ProductDetailsPage />} />
                    <Route path="about" element={<AboutPage />} />
                    <Route
                      path="checkout"
                      element={
                        <ProtectedRoute>
                          <CheckoutPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route path="success" element={<SuccessPage />} />
                    <Route path="register" element={<RegisterPage />} />
                    <Route path="performance" element={<PerformancePage />} />
                    <Route path="api-catalog" element={<ApiCatalogPage />} />
                    <Route path="resilience" element={<ResiliencePage />} />
                    <Route path="configurator" element={<ConfiguratorPage />} />
                    <Route path="summary" element={<SummaryPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}