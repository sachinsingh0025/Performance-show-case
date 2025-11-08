import React, { useState, useCallback, Suspense, lazy } from 'react';
import { OptimizationSection } from './components/OptimizationSection';
import { ImageCard } from './components/ImageCard';
import { mockFetchData } from './services/mockApiService';
import { Article } from './types';
import { IMAGES, RENDER_BLOCKING_EXPLANATION, BUNDLING_EXPLANATION, CACHING_EXPLANATION, IMAGE_OPTIMIZATION_EXPLANATION } from './constants';

const HeavyComponent = lazy(() => import('./components/HeavyComponent'));

const App: React.FC = () => {
  const [showHeavyComponent, setShowHeavyComponent] = useState(false);
  const [cachedData, setCachedData] = useState<Article[] | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const [fetchStatus, setFetchStatus] = useState<string>('Ready to fetch.');

  const handleFetchData = useCallback(async () => {
    if (cachedData) {
      setFetchStatus(`Data loaded from client-side cache in 0ms.`);
      return;
    }
    setIsFetching(true);
    setFetchStatus('Fetching data from API (simulated 1.5s delay)...');
    try {
      const data = await mockFetchData();
      setCachedData(data);
      setFetchStatus(`Data fetched successfully from API and cached.`);
    } catch (error) {
      setFetchStatus('Failed to fetch data.');
    } finally {
      setIsFetching(false);
    }
  }, [cachedData]);

  const buttonClasses = "px-6 py-3 text-white font-bold rounded-lg transition-all duration-300 transform bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-px disabled:from-slate-700 disabled:to-slate-700 disabled:shadow-none disabled:cursor-not-allowed";

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-500 mb-2">
            Frontend Performance Showcase
          </h1>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto">
            An interactive demonstration of modern web performance optimizations. These techniques are crucial for scoring well in tools like Google Lighthouse and providing a fast user experience.
          </p>
        </header>

        <div className="space-y-16">
          {/* Section 1: Image Optimization */}
          <OptimizationSection title="1. Image Optimization: Lazy Loading & Modern Formats" explanation={IMAGE_OPTIMIZATION_EXPLANATION}>
            <p className="mb-6 text-slate-300">Scroll down to see the images below load only when they enter the viewport. This is achieved with the native `loading="lazy"` attribute.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {IMAGES.map((src, index) => (
                <ImageCard key={index} src={src} index={index + 1} />
              ))}
            </div>
          </OptimizationSection>

          {/* Section 2: Minify and Bundle (Code Splitting) */}
          <OptimizationSection title="2. Code Splitting with React.lazy" explanation={BUNDLING_EXPLANATION}>
             <button
              onClick={() => setShowHeavyComponent(true)}
              disabled={showHeavyComponent}
              className={buttonClasses}
            >
              {showHeavyComponent ? 'Component Loaded' : 'Load Heavy Component'}
            </button>
            <div className="mt-6 p-4 bg-slate-900/50 rounded-lg min-h-[100px]">
               <Suspense fallback={<div className="text-center p-8 text-indigo-400">Loading component...</div>}>
                {showHeavyComponent && <HeavyComponent />}
              </Suspense>
            </div>
          </OptimizationSection>
          
          {/* Section 3: Caching Strategies */}
          <OptimizationSection title="3. Client-Side Caching" explanation={CACHING_EXPLANATION}>
            <div className="flex items-center space-x-4 mb-4">
              <button
                onClick={handleFetchData}
                disabled={isFetching}
                className={buttonClasses}
              >
                {isFetching ? 'Fetching...' : 'Fetch/Load Data'}
              </button>
              <p className="text-slate-400 italic">{fetchStatus}</p>
            </div>
            <div className="mt-4 p-4 bg-slate-900/50 rounded-lg min-h-[150px]">
              {isFetching ? (
                 <div className="text-center p-8 text-indigo-400">Loading data...</div>
              ) : (
                cachedData ? (
                  <ul className="list-disc list-inside space-y-1 text-slate-300">
                    {cachedData.map(item => <li key={item.id}>{item.title}</li>)}
                  </ul>
                ) : (
                  <p className="text-slate-500">Data will appear here once fetched.</p>
                )
              )}
            </div>
          </OptimizationSection>
          
          {/* Section 4: Reduce Render-Blocking Resources */}
          <OptimizationSection title="4. Reducing Render-Blocking Resources" explanation={RENDER_BLOCKING_EXPLANATION}>
             <p className="text-slate-300">This page's main JavaScript bundle is loaded using `<script type="module">` in `index.html`, which behaves like `defer`. This ensures the script is downloaded in parallel and executed only after the HTML is fully parsed, preventing it from blocking the initial page render.</p>
          </OptimizationSection>
        </div>
      </main>
    </div>
  );
};

export default App;