import { cleanup } from '@testing-library/react';
// eslint-disable-next-line import/no-unresolved
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';

// Bersihkan DOM setelah setiap pengujian komponen.
afterEach(() => {
  cleanup();
});
