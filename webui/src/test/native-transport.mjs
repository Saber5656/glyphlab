// Capture the worker's native web APIs before jsdom replaces some constructors.
const { AbortController, AbortSignal, Blob, File, FormData, Request } = globalThis;
globalThis.restoreNativeTransport = () => {
  Object.assign(globalThis, { AbortController, AbortSignal, Blob, File, FormData, Request });
};
