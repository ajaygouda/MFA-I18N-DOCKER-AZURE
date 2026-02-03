import React, { Suspense, useState } from 'react';
import ErrorBoundary from '../../components/ErrorBoundary';
const AboutPage = React.lazy(() => import('aboutApp/About'));

export default function About() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type='button' onClick={() => setCount(count - 1)}>-</button>
        <h1>{count}</h1>
        <button type='button' onClick={() => setCount(count + 1)}>+</button>
      </div>
      <Suspense fallback="Loading...">
        <ErrorBoundary fallback={<div>Remote unavailable</div>}>
          <AboutPage message={`Hello from Host! Count: ${count}`} />
        </ErrorBoundary>
      </Suspense>
    </>
  )
}
