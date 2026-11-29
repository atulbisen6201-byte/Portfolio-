export interface TubesApp {
  three: unknown;
  options: Record<string, unknown>;
  tubes: {
    target: unknown;
    lights: unknown[];
    tubes: unknown[];
    setColors: (colors: (string | number)[]) => void;
    setLightsColors: (colors: (string | number)[]) => void;
    setLightsIntensity: (intensity: number) => void;
    update: (time: unknown) => void;
  };
  bloomPass: unknown;
  dispose: () => void;
}

export default function createTubes(
  canvas: HTMLCanvasElement,
  options?: Record<string, unknown>
): TubesApp;

