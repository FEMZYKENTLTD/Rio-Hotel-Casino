import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import App from '../src/App';

/** Render the app at a given route to an HTML string (used by scripts/render-smoke.ts). */
export function render(url: string): string {
  return renderToStaticMarkup(
    <MotionConfig reducedMotion="user">
      <MemoryRouter initialEntries={[url]}>
        <App />
      </MemoryRouter>
    </MotionConfig>,
  );
}
