// Minimal shell that starts the Blood WebAssembly module. This is the only script
// on the page: it loads set-practice.wasm, runs its initializers, calls the exported
// `start()` self-check, and reports the result. No game, input or drawing code runs
// in JavaScript.
const status = document.getElementById('status')
try {
  const url = 'set-practice.wasm'
  let result
  if (WebAssembly.instantiateStreaming) {
    result = await WebAssembly.instantiateStreaming(fetch(url), {})
  } else {
    result = await WebAssembly.instantiate(await (await fetch(url)).arrayBuffer(), {})
  }
  const ex = result.instance.exports
  if (typeof ex.__wasm_call_ctors === 'function') ex.__wasm_call_ctors()
  const code = ex.start()
  if (code !== 0) throw new Error(`rules self-check failed (code ${code})`)
  document.documentElement.dataset.ready = 'true'
  status.textContent = 'Started: shared Blood game rules compiled to WebAssembly (self-check passed).'
} catch (err) {
  status.textContent = `Could not start: ${err?.message ?? err}`
}
