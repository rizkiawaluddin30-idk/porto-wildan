export type EngineRuntime = 'wasm' | 'ts-fallback';

export interface RuntimeEngine {
  runtime: EngineRuntime;
  computeScrollProgress: (
    scrollY: number,
    docHeight: number,
    viewportHeight: number
  ) => number;
}
