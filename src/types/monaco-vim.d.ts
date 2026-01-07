declare module "monaco-vim" {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  export function initVimMode(
    editor: any,
    statusNode: HTMLElement
  ): { dispose(): void };
}
