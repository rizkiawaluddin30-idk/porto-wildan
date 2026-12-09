import { computeScrollProgressFallback } from './fallback';
import type { RuntimeEngine } from './types';

interface WasmPkgModule {
  default: () => Promise<unknown>;
  compute_scroll_progress: (
    scrollY: number,
    docHeight: number,
    viewportHeight: number
  ) => number;
}

const wasmModules = import.meta.glob('./pkg/wildan_wasm_engine.js');

export async function initEngine(): Promise<RuntimeEngine> {
  const loader = wasmModules['./pkg/wildan_wasm_engine.js'];
  if (loader) {
    try {
      const mod = (await loader()) as WasmPkgModule;
      await mod.default();
      return {
        runtime: 'wasm',
        computeScrollProgress: (scrollY, docHeight, viewportHeight) =>
          mod.compute_scroll_progress(scrollY, docHeight, viewportHeight),
      };
    } catch {
      // Fall back to TypeScript mirror if Wasm initialization fails
    }
  }

  return {
    runtime: 'ts-fallback',
    computeScrollProgress: computeScrollProgressFallback,
  };
}
