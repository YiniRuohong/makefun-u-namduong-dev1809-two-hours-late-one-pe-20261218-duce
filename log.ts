// Tiny formatting helpers. No dependencies, no state.

export function tag(name: string): string {
  return `[${name}]`;
}

export function pad(value: number, width = 3): string {
  return String(value).padStart(width, " ");
}

export function field(name: string, value: string): string {
  return `${tag(name)} ${value}`;
}