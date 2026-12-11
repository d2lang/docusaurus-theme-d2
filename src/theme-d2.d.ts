/**
 * Copyright (c) Terrastruct, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/// <reference types="@docusaurus/module-type-aliases" />
/// <reference types="@docusaurus/theme-classic" />

declare module '@d2lang/docusaurus-theme-d2' {
  import type {Plugin} from '@docusaurus/types';

  export type ThemeConfig = {
    d2: {
      /** D2 theme ID used when the site is in light mode. */
      theme: number;
      /** D2 theme ID used when the site is in dark mode. */
      darkTheme: number;
      /** Render diagrams in D2's hand-drawn sketch style. */
      sketch: boolean;
    };
  };
  export type UserThemeConfig = {
    d2?: Partial<ThemeConfig['d2']>;
  };

  export default function themeD2(): Plugin<undefined>;
}

declare module '@theme/D2' {
  import type {ReactNode} from 'react';

  export interface Props {
    /** D2 source of the diagram. */
    value: string;
  }

  export default function D2(props: Props): ReactNode;
}
