import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock logger
vi.mock('./logger.js', () => ({
  logger: {
    debug: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
  },
}));

import {
  readonlyMountArgs,
  stopContainer,
  ensureContainerRuntimeRunning,
  cleanupOrphans,
} from './container-runtime.js';
import { logger } from './logger.js';

beforeEach(() => {
  vi.clearAllMocks();
});

describe('no-op stubs (direct process mode)', () => {
  it('readonlyMountArgs returns empty array', () => {
    expect(readonlyMountArgs('/a', '/b')).toEqual([]);
  });

  it('stopContainer returns a no-op command', () => {
    expect(stopContainer('any-name')).toBe('true');
  });

  it('ensureContainerRuntimeRunning is a no-op', () => {
    ensureContainerRuntimeRunning();
    expect(logger.debug).toHaveBeenCalled();
  });

  it('cleanupOrphans is a no-op', () => {
    cleanupOrphans();
    expect(logger.debug).toHaveBeenCalled();
  });
});
