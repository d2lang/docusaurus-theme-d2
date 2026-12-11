/**
 * Copyright (c) Terrastruct, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {D2} from '@d2lang/d2';

let instance: Promise<D2> | null = null;

// We load D2.js with a dynamic import to code split / lazy load the library
// and its WASM build. It is only called inside a useEffect, so loading can be
// deferred until a page actually contains a diagram. One D2 instance (and its
// web worker) is shared by every diagram on the site.
export function loadD2(): Promise<D2> {
  if (!instance) {
    instance = import('@d2lang/d2')
      .then(({D2: D2Class}) => new D2Class())
      .catch((e: unknown) => {
        // Allow a later diagram to retry, e.g. after a network error
        instance = null;
        throw e;
      });
  }
  return instance;
}
