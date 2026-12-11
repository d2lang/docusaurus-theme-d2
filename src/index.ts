/**
 * Copyright (c) Terrastruct, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {Plugin} from '@docusaurus/types';

export default function themeD2(): Plugin<void> {
  return {
    name: 'docusaurus-theme-d2',

    getThemePath() {
      return '../lib/theme';
    },
    getTypeScriptThemePath() {
      return '../src/theme';
    },

    configureWebpack(_config, isServer) {
      // D2 only renders in the browser (inside a useEffect). Keep the D2.js
      // Node build, its worker and its WASM file out of the server bundle.
      if (isServer) {
        return {resolve: {alias: {'@d2lang/d2': false}}};
      }
      return {};
    },
  };
}

export {validateThemeConfig} from './validateThemeConfig';
