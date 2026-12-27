// Compiles a dart2wasm-generated main module from `source` which can then
// be instantiated via the `instantiate` method.
//
// `source` needs to be a `Response` object (or promise thereof) e.g. created
// via the `fetch()` JS API.
export async function compileStreaming(source) {
  const builtins = {builtins: ['js-string'], importedStringConstants: ''};
  return new CompiledApp(
      await _compileStreaming(source, builtins), builtins);
}

// Compiles a dart2wasm-generated wasm module from `bytes` which is then
// instantiable via the `instantiate` method.
export async function compile(bytes) {
  const builtins = {builtins: ['js-string'], importedStringConstants: ''};
  return new CompiledApp(await WebAssembly.compile(bytes, builtins), builtins);
}

let _isCompileStreamingSupported;
async function _compileStreaming(source, builtins) {
  _isCompileStreamingSupported ??= WebAssembly.compileStreaming(
    new Response(
      new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,2,23,1,14,119,97,115,109,58,106,115,45,115,116,114,105,110,103,4,99,97,115,116,0,0]),
      {headers: {'Content-Type': 'application/wasm'}},
    ),
    builtins,
  ).then(() => false, (e) => e instanceof WebAssembly.CompileError);
  if (await _isCompileStreamingSupported) {
    return WebAssembly.compileStreaming(source, builtins);
  }
  return WebAssembly.compile(await (await source).arrayBuffer(), builtins);
}

class CompiledApp {
  constructor(module, builtins) {
    this.module = module;
    this.builtins = builtins;
  }

  // The second argument is an options object containing:
  // `loadDeferredModules` is a JS function that takes an array of module names
  //   matching wasm files produced by the dart2wasm compiler. It also takes a
  //   callback that should be invoked for each loaded module with 2 arguments:
  //   (1) the module name, (2) the loaded module in a format supported by
  //   `WebAssembly.compile` or `WebAssembly.compileStreaming`. The callback
  //   returns a Promise that resolves when the module is instantiated.
  //   loadDeferredModules should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  // `loadDeferredId` is a JS function that takes load ID produced by the
  //   compiler when the `use-load-ids` option is passed. Each load ID maps to
  //   one or more wasm files as specified in the emitted JSON file. It also
  //   takes a callback that should be invoked for each loaded module with 2
  //   arguments: (1) the module name, (2) the loaded module in a format
  //   supported by `WebAssembly.compile` or `WebAssembly.compileStreaming`.
  //   The callback returns a Promise that resolves when the module is
  //   instantiated.
  //   loadDeferredId should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  async instantiate(additionalImports, {loadDeferredModules, loadDeferredId} = {}) {
    let dartInstance;

    // Prints to the console
    function printToConsole(value) {
      if (typeof dartPrint == "function") {
        dartPrint(value);
        return;
      }
      if (typeof console == "object" && typeof console.log != "undefined") {
        console.log(value);
        return;
      }
      if (typeof print == "function") {
        print(value);
        return;
      }

      throw "Unable to print message: " + value;
    }

    // A special symbol attached to functions that wrap Dart functions.
    const jsWrappedDartFunctionSymbol = Symbol("JSWrappedDartFunction");

    function finalizeWrapper(dartFunction, wrapped) {
      wrapped.dartFunction = dartFunction;
      wrapped[jsWrappedDartFunctionSymbol] = true;
      return wrapped;
    }

    // Imports
    const dart2wasm = {
            AB: x0 => new Int16Array(x0),
      AC: (o, start, length) => new Uint8Array(o.buffer, o.byteOffset + start, length),
      AD: o => {
        if (o === null || o === undefined) return 0;
        if (typeof(o) === 'string') return 1;
        return 2;
      },
      AE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      AF: x0 => x0.touches,
      AG: x0 => x0.current(),
      AH: (x0,x1) => x0.add(x1),
      AI: (a, s, e) => a.slice(s, e),
      AJ: (x0,x1) => ({frameIndex: x0,completeFramesOnly: x1}),
      AK: x0 => x0.message,
      AL: x0 => x0.value,
      B: s => printToConsole(s),
      BB: x0 => new Uint16Array(x0),
      BC: (o, start, length) => new Int8Array(o.buffer, o.byteOffset + start, length),
      BD: x0 => x0.tabIndex,
      BE: x0 => x0.matches,
      BF: x0 => x0.pressure,
      BG: (x0,x1) => new Intl.v8BreakIterator(x0,x1),
      BH: x0 => x0.data,
      BI: (x0,x1,x2) => x0.insertBefore(x1,x2),
      BJ: (x0,x1) => x0.decode(x1),
      BK: x0 => x0.code,
      BL: x0 => x0.done,
      C: Function.prototype.call.bind(Number.prototype.toString),
      CB: x0 => new Int32Array(x0),
      CC: (x0,x1) => x0.querySelector(x1),
      CD: (x0,x1) => x0.contains(x1),
      CE: (x0,x1) => x0.matchMedia(x1),
      CF: x0 => x0.tiltY,
      CG: x0 => x0.v8BreakIterator,
      CH: (x0,x1) => x0.removeAttribute(x1),
      CI: x0 => x0.id,
      CJ: x0 => x0.image,
      CK: x0 => x0.error,
      CL: x0 => x0.body,
      D: Function.prototype.call.bind(BigInt.prototype.toString),
      DB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      DC: (x0,x1) => x0.item(x1),
      DD: x0 => x0.activeElement,
      DE: x0 => x0.matches,
      DF: x0 => x0.tiltX,
      DG: () => globalThis.Intl,
      DH: (x0,x1) => { x0.value = x1 },
      DI: x0 => x0.offsetHeight,
      DJ: x0 => x0.close(),
      DK: (x0,x1) => x0.start(x1),
      DL: x0 => x0.headers,
      E: (exn) => {
        let stackString = exn.toString();
        let frames = stackString.split('\n');
        let drop = 4;
        if (frames[0].startsWith('Error')) {
            drop += 1;
        }
        return frames.slice(drop).join('\n');
      },
      EB: x0 => new Uint32Array(x0),
      EC: x0 => x0.length,
      ED: x0 => x0.parentNode,
      EE: o => typeof o === 'function' && o[jsWrappedDartFunctionSymbol] === true,
      EF: x0 => x0.pointerType,
      EG: (x0,x1) => x0.segment(x1),
      EH: (x0,x1) => { x0.value = x1 },
      EI: x0 => x0.offsetWidth,
      EJ: (x0,x1,x2,x3,x4) => ({type: x0,data: x1,premultiplyAlpha: x2,colorSpaceConversion: x3,preferAnimation: x4}),
      EK: (x0,x1) => x0.end(x1),
      EL: x0 => x0.signal,
      F: () => new Error().stack,
      FB: x0 => new Float32Array(x0),
      FC: (x0,x1) => x0.querySelectorAll(x1),
      FD: x0 => x0.tagName,
      FE: f => f.dartFunction,
      FF: x0 => x0.pointerId,
      FG: x0 => x0.index,
      FH: x0 => x0.value,
      FI: x0 => x0.stopPropagation(),
      FJ: x0 => new window.ImageDecoder(x0),
      FK: x0 => x0.length,
      FL: () => globalThis.removeSplashFromWeb(),
      G: s => JSON.stringify(s),
      GB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      GC: (x0,x1) => x0.getAttribute(x1),
      GD: x0 => x0.target,
      GE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      GF: x0 => x0.getCoalescedEvents(),
      GG: x0 => x0.next(),
      GH: x0 => x0.selectionDirection,
      GI: x0 => x0.disabled,
      GJ: x0 => x0.name,
      GK: x0 => x0.buffered,
      GL: x0 => x0.extraAssets,
      H: Function.prototype.call.bind(Number.prototype.toString),
      HB: x0 => new Float64Array(x0),
      HC: x0 => x0.remove(),
      HD: x0 => x0.clientY,
      HE: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      HF: s => s.trimLeft(),
      HG: x0 => x0.value,
      HH: x0 => x0.selectionStart,
      HI: (x0,x1) => { x0.min = x1 },
      HJ: x0 => x0.repetitionCount,
      HK: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      HL: x0 => x0.fontManifest,
      I: Function.prototype.call.bind(String.prototype.indexOf),
      IB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF64ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      IC: (x0,x1) => x0.appendChild(x1),
      ID: x0 => x0.clientX,
      IE: (p, s, f) => p.then(s, (e) => f(e, e === undefined)),
      IF: s => s.toUpperCase(),
      IG: x0 => x0.done,
      IH: x0 => x0.selectionEnd,
      II: (x0,x1) => { x0.max = x1 },
      IJ: x0 => x0.frameCount,
      IK: (x0,x1,x2,x3) => x0.removeEventListener(x1,x2,x3),
      IL: x0 => x0.assetManifest,
      J: (s, p, i) => s.lastIndexOf(p, i),
      JB: x0 => new ArrayBuffer(x0),
      JC: (x0,x1) => x0.append(x1),
      JD: (x0,x1,x2) => x0.addEventListener(x1,x2),
      JE: (o, i) => o[i],
      JF: (x0,x1) => x0[x1],
      JG: (o, m, a) => o[m].apply(o, a),
      JH: x0 => x0.value,
      JI: (x0,x1) => { x0.disabled = x1 },
      JJ: x0 => x0.selectedTrack,
      JK: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      JL: x0 => x0.buildConfig,
      K: (exn) => {
        if (exn instanceof Error) {
          return exn.stack;
        } else {
          return null;
        }
      },
      KB: (x0,x1,x2) => new Uint8Array(x0,x1,x2),
      KC: (x0,x1,x2,x3) => x0.setProperty(x1,x2,x3),
      KD: (x0,x1,x2) => x0.setAttribute(x1,x2),
      KE: o => o.length,
      KF: x0 => x0.index,
      KG: x0 => x0.iterator,
      KH: x0 => x0.selectionDirection,
      KI: (x0,x1) => { x0.scrollLeft = x1 },
      KJ: x0 => x0.completed,
      KK: x0 => x0.videoWidth,
      KL: x0 => x0.length,
      L: o => o === undefined,
      LB: (x0,x1,x2) => new DataView(x0,x1,x2),
      LC: x0 => x0.style,
      LD: (x0,x1) => x0.closest(x1),
      LE: o => {
        if (o === undefined) return 1;
        var type = typeof o;
        if (type === 'boolean') return 2;
        if (type === 'number') return 3;
        if (type === 'string') return 4;
        if (o instanceof Array) return 5;
        if (ArrayBuffer.isView(o)) {
          if (o instanceof Int8Array) return 6;
          if (o instanceof Uint8Array) return 7;
          if (o instanceof Uint8ClampedArray) return 8;
          if (o instanceof Int16Array) return 9;
          if (o instanceof Uint16Array) return 10;
          if (o instanceof Int32Array) return 11;
          if (o instanceof Uint32Array) return 12;
          if (o instanceof Float32Array) return 13;
          if (o instanceof Float64Array) return 14;
          if (o instanceof DataView) return 15;
        }
        if (o instanceof ArrayBuffer) return 16;
        // Feature check for `SharedArrayBuffer` before doing a type-check.
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
            return 17;
        }
        if (o instanceof Promise) return 18;
        return 19;
      },
      LF: x0 => x0.flags,
      LG: () => globalThis.Symbol,
      LH: x0 => x0.selectionStart,
      LI: (x0,x1) => { x0.spellcheck = x1 },
      LJ: x0 => x0.ready,
      LK: x0 => x0.videoHeight,
      LL: x0 => x0.getReader(),
      M: o => String(o),
      MB: (o, p) => o[p],
      MC: x0 => x0.debugShowSemanticsNodes,
      MD: (ms, c) =>
      setTimeout(() => dartInstance.exports.$invokeCallback(c),ms),
      ME: x0 => x0.language,
      MF: (a, s) => a.join(s),
      MG: (x0,x1) => new Intl.Segmenter(x0,x1),
      MH: x0 => x0.selectionEnd,
      MI: (x0,x1) => { x0.disabled = x1 },
      MJ: x0 => x0.tracks,
      MK: x0 => x0.duration,
      ML: x0 => x0.value,
      N: (c) =>
      queueMicrotask(() => dartInstance.exports.$invokeCallback(c)),
      NB: (o) => new DataView(o.buffer, o.byteOffset, o.byteLength),
      NC: o => o,
      ND: (handle) => clearTimeout(handle),
      NE: (x0,x1,x2,x3) => x0.register(x1,x2,x3),
      NF: (x0,x1) => x0.error(x1),
      NG: x0 => x0.Segmenter,
      NH: (x0,x1) => { x0.name = x1 },
      NI: (o, p) => p in o,
      NJ: () => globalThis.window.ImageDecoder,
      NK: (x0,x1) => { x0.playsInline = x1 },
      NL: x0 => x0.done,
      O: (x0,x1) => x0.didCreateEngineInitializer(x1),
      OB: Function.prototype.call.bind(Object.getOwnPropertyDescriptor(DataView.prototype, 'byteLength').get),
      OC: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'boolean') return 1;
        return 2;
      },
      OD: x0 => x0.maxTouchPoints,
      OE: () => globalThis.window.FinalizationRegistry,
      OF: () => globalThis.console,
      OG: x0 => x0.buffer,
      OH: (x0,x1) => { x0.placeholder = x1 },
      OI: x0 => x0.groups,
      OJ: x0 => x0.resume(),
      OK: (x0,x1) => { x0.controls = x1 },
      OL: x0 => x0.read(),
      P: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      PB: o => o.byteOffset,
      PC: (x0,x1) => x0.warn(x1),
      PD: x0 => x0.platform,
      PE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      PF: s => s.trimRight(),
      PG: x0 => x0.wasmMemory,
      PH: (x0,x1) => { x0.autocomplete = x1 },
      PI: x0 => x0.pop(),
      PJ: () => new AudioContext(),
      PK: (x0,x1) => { x0.autoplay = x1 },
      PL: x0 => x0.body,
      Q: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      QB: o => o.buffer,
      QC: x0 => x0.console,
      QD: s => new Date(s * 1000).getTimezoneOffset() * 60,
      QE: x0 => new window.FinalizationRegistry(x0),
      QF: x0 => x0.blur(),
      QG: () => globalThis.window._flutter_skwasmInstance,
      QH: (x0,x1) => { x0.type = x1 },
      QI: (a, i) => a.splice(i, 1),
      QJ: x0 => x0.close(),
      QK: (x0,x1) => { x0.width = x1 },
      QL: (x0,x1) => new OffscreenCanvas(x0,x1),
      R: (x0,x1) => ({initializeEngine: x0,autoStart: x1}),
      RB: Function.prototype.call.bind(DataView.prototype.getUint8),
      RC: () => globalThis.window,
      RD: Date.now,
      RE: (x0,x1) => x0.unregister(x1),
      RF: x0 => x0.button,
      RG: () => new TextDecoder(),
      RH: (x0,x1) => { x0.name = x1 },
      RI: a => a.pop(),
      RJ: x0 => x0.suspend(),
      RK: (x0,x1) => { x0.height = x1 },
      RL: x0 => x0.assetBase,
      S: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      SB: (b, o) => new DataView(b, o),
      SC: (o, c) => o instanceof c,
      SD: (x0,x1) => x0.contains(x1),
      SE: x0 => x0.preventDefault(),
      SF: (x0,x1) => x0.prepend(x1),
      SG: (map, o, v) => map.set(o, v),
      SH: (x0,x1) => { x0.placeholder = x1 },
      SI: x0 => x0.createGain(),
      SJ: x0 => x0.duration,
      SK: (x0,x1) => { x0.border = x1 },
      SL: x0 => x0.loader,
      T: x0 => new Promise(x0),
      TB: (b, o, l) => new DataView(b, o, l),
      TC: (x0,x1) => x0.exec(x1),
      TD: (decoder, codeUnits) => decoder.decode(codeUnits),
      TE: x0 => x0.parent,
      TF: x0 => x0.parentElement,
      TG: (map, o) => map.get(o),
      TH: (x0,x1) => { x0.scrollTop = x1 },
      TI: (x0,x1) => x0.connect(x1),
      TJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      TK: x0 => x0.style,
      TL: () => globalThis._flutter,
      U: (x0,x1,x2) => x0.call(x1,x2),
      UB: Function.prototype.call.bind(DataView.prototype.getFloat64),
      UC: x0 => x0.length,
      UD: () => new TextDecoder("utf-8", {fatal: true}),
      UE: x0 => x0.timeStamp,
      UF: x0 => x0.innerHeight,
      UG: () => new WeakMap(),
      UH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      UI: x0 => x0.createBufferSource(),
      UJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      UK: (x0,x1) => { x0.id = x1 },
      V: (constructor, args) => {
        const factoryFunction = constructor.bind.apply(
            constructor, [null, ...args]);
        return new factoryFunction();
      },
      VB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float64Array) return 1;
        return 2;
      },
      VC: (x0,x1) => { x0.lastIndex = x1 },
      VD: () => new TextDecoder("utf-8", {fatal: false}),
      VE: (x0,x1) => x0.hasAttribute(x1),
      VF: x0 => x0.innerWidth,
      VG: (d, digits) => d.toFixed(digits),
      VH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      VI: x0 => x0.start(),
      VJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      VK: (x0,x1) => x0.createElement(x1),
      W: x0 => new Array(x0),
      WB: Function.prototype.call.bind(DataView.prototype.setFloat64),
      WC: (s, m) => {
        try {
          return new RegExp(s, m);
        } catch (e) {
          return String(e);
        }
      },
      WD: (a, i, v) => a[i] = v,
      WE: x0 => x0.type,
      WF: x0 => x0.height,
      WG: x0 => x0.maxHeight,
      WH: s => {
        if (/[[\]{}()*+?.\\^$|]/.test(s)) {
            s = s.replace(/[[\]{}()*+?.\\^$|]/g, '\\$&');
        }
        return s;
      },
      WI: (x0,x1) => { x0.buffer = x1 },
      WJ: () => globalThis.window,
      WK: (x0,x1) => { x0.volume = x1 },
      X: o => [o],
      XB: (t, s) => t.set(s),
      XC: o => o instanceof RegExp,
      XD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI8ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      XE: (x0,x1) => x0.getModifierState(x1),
      XF: x0 => x0.width,
      XG: x0 => x0.maxWidth,
      XH: x0 => x0.keyCode,
      XI: x0 => x0.destination,
      XJ: () => globalThis.document,
      XK: (x0,x1) => { x0.muted = x1 },
      Y: (o0, o1) => [o0, o1],
      YB: Function.prototype.call.bind(DataView.prototype.setFloat32),
      YC: (string, times) => string.repeat(times),
      YD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      YE: x0 => x0.buttons,
      YF: x0 => x0.clientHeight,
      YG: x0 => x0.minHeight,
      YH: (x0,x1) => x0.scrollIntoView(x1),
      YI: (x0,x1) => { x0.value = x1 },
      YJ: x0 => x0.visibilityState,
      YK: (x0,x1) => { x0.currentTime = x1 },
      Z: (o0, o1, o2) => [o0, o1, o2],
      ZB: Function.prototype.call.bind(DataView.prototype.getFloat32),
      ZC: x0 => x0.dotAll,
      ZD: (s) => +s,
      ZE: x0 => x0.ctrlKey,
      ZF: x0 => x0.clientWidth,
      ZG: x0 => x0.minWidth,
      ZH: x0 => x0.multiViewEnabled,
      ZI: x0 => x0.gain,
      ZJ: (x0,x1,x2,x3,x4,x5,x6,x7,x8,x9) => x0.drawImage(x1,x2,x3,x4,x5,x6,x7,x8,x9),
      ZK: x0 => x0.currentTime,
      a: (o0, o1, o2, o3) => [o0, o1, o2, o3],
      aB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float32Array) return 1;
        return 2;
      },
      aC: x0 => x0.unicode,
      aD: s => {
        if (!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(s)) {
          return NaN;
        }
        return parseFloat(s);
      },
      aE: x0 => x0.getBoundingClientRect(),
      aF: x0 => x0.isConnected,
      aG: (handle) => clearInterval(handle),
      aH: (x0,x1) => x0.replaceWith(x1),
      aI: (x0,x1) => x0.cancelScheduledValues(x1),
      aJ: (x0,x1) => x0.getContext(x1),
      aK: (x0,x1) => { x0.playbackRate = x1 },
      b: (x0,x1,x2) => { x0[x1] = x2 },
      bB: Function.prototype.call.bind(DataView.prototype.getUint32),
      bC: x0 => x0.ignoreCase,
      bD: s => s.trim(),
      bE: x0 => x0.y,
      bF: x0 => x0.head,
      bG: (ms, c) =>
      setInterval(() => dartInstance.exports.$invokeCallback(c), ms),
      bH: (x0,x1) => { x0.className = x1 },
      bI: (x0,x1,x2) => x0.setValueAtTime(x1,x2),
      bJ: (x0,x1) => { x0.height = x1 },
      bK: x0 => x0.pause(),
      c: o => o,
      cB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint32Array) return 1;
        return 2;
      },
      cC: x0 => x0.multiline,
      cD: x0 => x0.classList,
      cE: x0 => x0.x,
      cF: (x0,x1) => { x0.content = x1 },
      cG: () => Date.now(),
      cH: (x0,x1) => { x0.tabIndex = x1 },
      cI: (x0,x1,x2) => x0.linearRampToValueAtTime(x1,x2),
      cJ: (x0,x1) => { x0.width = x1 },
      cK: x0 => x0.play(),
      d: (o, p) => o[p],
      dB: Function.prototype.call.bind(DataView.prototype.getInt32),
      dC: (string, token) => string.split(token),
      dD: x0 => x0.relatedTarget,
      dE: x0 => x0.top,
      dF: (x0,x1) => { x0.name = x1 },
      dG: x0 => x0.debugSkipFontRetryDelay,
      dH: (x0,x1) => { x0.action = x1 },
      dI: x0 => x0.value,
      dJ: (x0,x1) => x0.transferFromImageBitmap(x1),
      dK: x0 => x0.message,
      e: () => globalThis,
      eB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int32Array) return 1;
        return 2;
      },
      eC: o => o instanceof Array,
      eD: x0 => x0.hasFocus(),
      eE: x0 => x0.left,
      eF: (x0,x1) => x0.removeChild(x1),
      eG: x0 => x0.status,
      eH: (x0,x1) => { x0.method = x1 },
      eI: x0 => x0.currentTime,
      eJ: x0 => x0.rasterEndMilliseconds,
      eK: (x0,x1) => x0.getItem(x1),
      f: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      fB: o => o instanceof Uint16Array,
      fC: (a, i) => a[i],
      fD: x0 => x0.shiftKey,
      fE: x0 => x0.scrollTop,
      fF: x0 => x0.firstChild,
      fG: (x0,x1,x2) => x0.set(x1,x2),
      fH: (x0,x1) => { x0.noValidate = x1 },
      fI: x0 => x0.stop(),
      fJ: x0 => x0.rasterStartMilliseconds,
      fK: x0 => x0.localStorage,
      g: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      gB: Function.prototype.call.bind(DataView.prototype.getUint16),
      gC: a => a.length,
      gD: x0 => x0.body,
      gE: x0 => x0.offsetTop,
      gF: x0 => x0.viewConstraints,
      gG: x0 => x0.arrayBuffer(),
      gH: x0 => x0.click(),
      gI: (x0,x1) => x0.stop(x1),
      gJ: x0 => x0.imageBitmaps,
      gK: (x0,x1) => x0.key(x1),
      h: (x0,x1) => ({addView: x0,removeView: x1}),
      hB: o => o instanceof Int16Array,
      hC: (x0,x1) => x0.test(x1),
      hD: x0 => x0.visibilityState,
      hE: x0 => x0.scrollLeft,
      hF: x0 => x0.hostElement,
      hG: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof ArrayBuffer) return 1;
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
          return 2;
        }
        return 3;
      },
      hH: (x0,x1) => x0.getElementsByClassName(x1),
      hI: x0 => x0.state,
      hJ: x0 => x0.canvasKitMaximumSurfaces,
      hK: x0 => x0.length,
      i: (l, r) => l === r,
      iB: Function.prototype.call.bind(DataView.prototype.getInt16),
      iC: x0 => x0.userAgent,
      iD: (x0,x1,x2) => x0.removeEventListener(x1,x2),
      iE: x0 => x0.offsetLeft,
      iF: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      iG: (x0,x1) => x0.fetch(x1),
      iH: (x0,x1) => x0.dispatchEvent(x1),
      iI: (x0,x1) => x0.decodeAudioData(x1),
      iJ: x0 => x0.cancel(),
      iK: (x0,x1,x2) => x0.setItem(x1,x2),
      j: x0 => x0.random(),
      jB: o => o instanceof Uint8ClampedArray,
      jC: x0 => x0.navigator,
      jD: x0 => x0.disconnect(),
      jE: x0 => x0.offsetParent,
      jF: x0 => ({runApp: x0}),
      jG: x0 => x0.fontFallbackBaseUrl,
      jH: (x0,x1) => x0.createEvent(x1),
      jI: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      jJ: x0 => x0.name,
      jK: (x0,x1) => x0.removeItem(x1),
      k: o => o,
      kB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint8Array) return 1;
        return 2;
      },
      kC: Function.prototype.call.bind(String.prototype.toLowerCase),
      kD: x0 => new Intl.Locale(x0),
      kE: x0 => x0.offsetY,
      kF: Function.prototype.call.bind(DataView.prototype.getBigInt64),
      kG: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      kH: (x0,x1,x2,x3) => x0.initEvent(x1,x2,x3),
      kI: (x0,x1,x2) => x0.addEventListener(x1,x2),
      kJ: x0 => x0.hostElement,
      kK: x0 => x0.baseURI,
      l: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'number') return 1;
        return 2;
      },
      lB: Function.prototype.call.bind(DataView.prototype.setInt32),
      lC: Object.is,
      lD: x0 => x0.region,
      lE: x0 => x0.offsetX,
      lF: Function.prototype.call.bind(DataView.prototype.setBigInt64),
      lG: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF64ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      lH: x0 => x0.readText(),
      lI: (x0,x1,x2) => x0.start(x1,x2),
      lJ: x0 => x0.location,
      lK: x0 => x0.document,
      m: () => globalThis.Math,
      mB: Function.prototype.call.bind(DataView.prototype.setUint32),
      mC: x0 => x0.vendor,
      mD: x0 => x0.script,
      mE: (o, p, r) => o.replace(p, () => r),
      mF: (o, start, length) => new BigInt64Array(o.buffer, o.byteOffset + start, length),
      mG: (x0,x1,x2,x3) => x0.pushState(x1,x2,x3),
      mH: x0 => x0.clipboard,
      mI: (x0,x1,x2) => x0.removeEventListener(x1,x2),
      mJ: (x0,x1) => x0.getModifierState(x1),
      mK: () => {
        return typeof process != "undefined" &&
               Object.prototype.toString.call(process) == "[object process]" &&
               process.platform == "win32"
      },
      n: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      nB: Function.prototype.call.bind(DataView.prototype.setInt16),
      nC: (x0,x1) => x0.createTextNode(x1),
      nD: x0 => x0.language,
      nE: (o, p, r) => o.replaceAll(p, () => r),
      nF: () => typeof dartUseDateNowForTicks !== "undefined",
      nG: x0 => x0.history,
      nH: (x0,x1) => x0.writeText(x1),
      nI: x0 => x0.close(),
      nJ: x0 => x0.metaKey,
      nK: () => {
        // On browsers return `globalThis.location.href`
        if (globalThis.location != null) {
          return globalThis.location.href;
        }
        return null;
      },
      o: b => !!b,
      oB: Function.prototype.call.bind(DataView.prototype.setUint16),
      oC: (x0,x1) => { x0.id = x1 },
      oD: x0 => x0.languages,
      oE: x0 => x0.deltaMode,
      oF: () => Date.now(),
      oG: x0 => x0.search,
      oH: x0 => x0.unlock(),
      oI: x0 => x0.height,
      oJ: x0 => x0.altKey,
      oK: x0 => x0.abort(),
      p: () => globalThis.document,
      pB: Function.prototype.call.bind(DataView.prototype.setUint8),
      pC: (x0,x1) => { x0.nonce = x1 },
      pD: (x0,x1) => x0.observe(x1),
      pE: x0 => x0.deltaY,
      pF: () => 1000 * performance.now(),
      pG: x0 => x0.location,
      pH: (x0,x1) => x0.lock(x1),
      pI: x0 => x0.width,
      pJ: x0 => x0.ctrlKey,
      pK: () => new AbortController(),
      q: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      qB: Function.prototype.call.bind(DataView.prototype.setInt8),
      qC: x0 => x0.nonce,
      qD: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      qE: x0 => x0.deltaX,
      qF: (x0,x1) => x0.requestAnimationFrame(x1),
      qG: x0 => x0.pathname,
      qH: x0 => x0.orientation,
      qI: (x0,x1,x2,x3,x4,x5) => x0.createImageBitmap(x1,x2,x3,x4,x5),
      qJ: x0 => x0.isComposing,
      qK: (x0,x1,x2,x3,x4,x5) => ({method: x0,headers: x1,body: x2,credentials: x3,redirect: x4,signal: x5}),
      r: (x0,x1) => x0.focus(x1),
      rB: Function.prototype.call.bind(DataView.prototype.getInt8),
      rC: () => globalThis.window.flutterConfiguration,
      rD: x0 => new ResizeObserver(x0),
      rE: x0 => x0.wheelDeltaY,
      rF: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      rG: (x0,x1,x2,x3) => x0.replaceState(x1,x2,x3),
      rH: (x0,x1) => x0.querySelector(x1),
      rI: (x0,x1) => x0.createImageBitmap(x1),
      rJ: x0 => x0.code,
      rK: (x0,x1) => globalThis.fetch(x0,x1),
      s: () => ({}),
      sB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int8Array) return 1;
        return 2;
      },
      sC: (x0,x1) => x0.attachShadow(x1),
      sD: (x0,x1) => x0.getPropertyValue(x1),
      sE: x0 => x0.wheelDeltaX,
      sF: x0 => x0.now(),
      sG: o => {
        const proto = Object.getPrototypeOf(o);
        return proto === Object.prototype || proto === null;
      },
      sH: (x0,x1) => { x0.title = x1 },
      sI: x0 => new Blob(x0),
      sJ: x0 => x0.repeat,
      sK: (x0,x1) => x0.get(x1),
      t: (o, p, v) => o[p] = v,
      tB: (o, start, length) => new Float64Array(o.buffer, o.byteOffset + start, length),
      tC: (x0,x1) => x0.createElement(x1),
      tD: x0 => globalThis.parseFloat(x0),
      tE: x0 => x0.bottom,
      tF: x0 => x0.performance,
      tG: o => Object.keys(o),
      tH: (x0,x1) => x0.vibrate(x1),
      tI: x0 => x0.close(),
      tJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      tK: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      u: () => [],
      uB: (o, start, length) => new Float32Array(o.buffer, o.byteOffset + start, length),
      uC: x0 => x0.scale,
      uD: (x0,x1) => x0.getComputedStyle(x1),
      uE: x0 => x0.right,
      uF: x0 => new Uint8Array(x0),
      uG: x0 => x0.state,
      uH: x0 => x0.content,
      uI: x0 => x0.naturalHeight,
      uJ: x0 => x0.nextSibling,
      uK: (x0,x1) => x0.forEach(x1),
      v: (a, i) => a.push(i),
      vB: (o, start, length) => new Uint32Array(o.buffer, o.byteOffset + start, length),
      vC: x0 => x0.visualViewport,
      vD: x0 => x0.documentElement,
      vE: x0 => x0.clientY,
      vF: (x0,x1,x2) => x0.slice(x1,x2),
      vG: x0 => x0.hash,
      vH: x0 => x0.document,
      vI: x0 => x0.naturalWidth,
      vJ: (x0,x1) => x0.debug(x1),
      vK: x0 => x0.statusText,
      w: x0 => new Int8Array(x0),
      wB: (o, start, length) => new Int32Array(o.buffer, o.byteOffset + start, length),
      wC: x0 => x0.devicePixelRatio,
      wD: x0 => x0.computedStyleMap(),
      wE: x0 => x0.clientX,
      wF: (x0,x1) => x0.decode(x1),
      wG: x0 => x0.state,
      wH: x0 => new WeakRef(x0),
      wI: (x0,x1) => { x0.src = x1 },
      wJ: (x0,x1) => x0.removeAttribute(x1),
      wK: x0 => x0.url,
      x: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI8ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      xB: (o, start, length) => new Uint16Array(o.buffer, o.byteOffset + start, length),
      xC: x0 => x0.height,
      xD: (x0,x1) => x0.get(x1),
      xE: x0 => x0.changedTouches,
      xF: (x0,x1) => x0.adoptText(x1),
      xG: (x0,x1) => x0.go(x1),
      xH: x0 => x0.deref(),
      xI: x0 => x0.displayHeight,
      xJ: x0 => x0.load(),
      xK: x0 => x0.status,
      y: x0 => new Uint8Array(x0),
      yB: (o, start, length) => new Int16Array(o.buffer, o.byteOffset + start, length),
      yC: x0 => x0.width,
      yD: (o, p) => p in o,
      yE: x0 => x0.key,
      yF: x0 => x0.first(),
      yG: (x0,x1) => x0.querySelectorAll(x1),
      yH: () => globalThis.WeakRef,
      yI: x0 => x0.displayWidth,
      yJ: (x0,x1) => { x0.loop = x1 },
      yK: x0 => x0.getReader(),
      z: x0 => new Uint8ClampedArray(x0),
      zB: (o, start, length) => new Uint8ClampedArray(o.buffer, o.byteOffset + start, length),
      zC: x0 => x0.screen,
      zD: (x0,x1) => { x0.textContent = x1 },
      zE: x0 => x0.identifier,
      zF: x0 => x0.next(),
      zG: (x0,x1) => x0.removeProperty(x1),
      zH: (o, offsetInBytes, lengthInBytes) => {
        var dst = new ArrayBuffer(lengthInBytes);
        new Uint8Array(dst).set(new Uint8Array(o, offsetInBytes, lengthInBytes));
        return new DataView(dst);
      },
      zI: x0 => x0.duration,
      zJ: (x0,x1) => { x0.src = x1 },
      zK: x0 => x0.read(),

    };

    const baseImports = {
      _: dart2wasm,
      Math: Math,
      Date: Date,
      Object: Object,
      Array: Array,
      Reflect: Reflect,
      WebAssembly: {
        JSTag: WebAssembly.JSTag,
      },
      "": new Proxy({}, { get(_, prop) { return prop; } }),

    };

    

    dartInstance = await WebAssembly.instantiate(this.module, {
      ...baseImports,
      ...additionalImports,
      
    });

    return new InstantiatedApp(this, dartInstance);
  }
}

class InstantiatedApp {
  constructor(compiledApp, instantiatedModule) {
    this.compiledApp = compiledApp;
    this.instantiatedModule = instantiatedModule;
  }

  // Call the main function with the given arguments.
  invokeMain(...args) {
    this.instantiatedModule.exports.$invokeMain(args);
  }
}
