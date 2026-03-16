/**
 * Container runtime abstraction for NanoClaw.
 * With direct child-process mode, Docker is no longer needed.
 * These are no-op stubs to keep callers from breaking.
 */
import { logger } from './logger.js';

/** @deprecated No longer used — agents run as direct child processes. */
export const CONTAINER_RUNTIME_BIN = 'node';

/** @deprecated No longer used. */
export const CONTAINER_HOST_GATEWAY = 'localhost';

/** @deprecated No longer used. */
export const PROXY_BIND_HOST = '127.0.0.1';

/** @deprecated No-op. */
export function hostGatewayArgs(): string[] {
  return [];
}

/** @deprecated No-op. */
export function readonlyMountArgs(
  _hostPath: string,
  _containerPath: string,
): string[] {
  return [];
}

/** @deprecated No-op — processes are killed directly via proc.kill(). */
export function stopContainer(_name: string): string {
  return 'true'; // no-op shell command
}

/** No-op — checks that the agent-runner is built. */
export function ensureContainerRuntimeRunning(): void {
  logger.debug('Direct process mode — no container runtime needed');
}

/** No-op — no Docker containers to clean up. */
export function cleanupOrphans(): void {
  logger.debug('Direct process mode — no orphaned containers to clean');
}
