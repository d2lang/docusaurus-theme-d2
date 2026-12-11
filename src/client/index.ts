/**
 * Copyright (c) Terrastruct, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {useState, useEffect, useMemo, useId, useRef} from 'react';
import {useColorMode, useThemeConfig} from '@docusaurus/theme-common';
import {loadD2} from './loadD2';

import type {CompileOptions} from '@d2lang/d2';
import type {ThemeConfig} from '@d2lang/docusaurus-theme-d2';

// Stable className to allow users to easily target with CSS
export const D2ContainerClassName = 'docusaurus-d2-container';

export type D2RenderOptions = Pick<CompileOptions, 'themeID' | 'sketch'>;

export function useD2ThemeConfig(): ThemeConfig['d2'] {
  return (useThemeConfig() as unknown as ThemeConfig).d2;
}

export function useD2RenderOptions(): D2RenderOptions {
  const {colorMode} = useColorMode();
  const {theme, darkTheme, sketch} = useD2ThemeConfig();
  const themeID = colorMode === 'dark' ? darkTheme : theme;

  // We pick the theme from the Docusaurus color mode and re-render on change.
  // We don't pass darkThemeID: D2 would then follow the OS color scheme
  // (prefers-color-scheme), which can disagree with the site's color mode.
  return useMemo(() => ({themeID, sketch}), [themeID, sketch]);
}

async function renderD2({
  salt,
  text,
  options,
}: {
  salt: string;
  text: string;
  options: D2RenderOptions;
}): Promise<string> {
  const d2 = await loadD2();
  // No layout option: D2 uses its default layout engine.
  return d2.renderSVG(text, {
    ...options,
    // The SVG is inlined in the page: no XML prolog, and unique IDs so that
    // two identical diagrams on one page don't share IDs and styles
    noXMLTag: true,
    salt,
  });
}

export function useD2RenderResult({
  text,
  options: providedOptions,
}: {
  text: string;
  options?: D2RenderOptions;
}): string | null {
  const [svg, setSvg] = useState<string | null>(null);
  const id = useId();
  const renderCount = useRef(0);

  /*
  For flexibility, we allow the hook to receive custom render options
  The user could inject a modified version of the default options for example
   */
  const defaultOptions = useD2RenderOptions();
  const options = providedOptions ?? defaultOptions;

  useEffect(() => {
    let cancelled = false;
    // React's useId() returns values like ":r1:", keep only safe characters
    const salt = `${id.replace(/[^\w-]/g, '')}-${renderCount.current++}`;
    renderD2({salt, text, options})
      .then((result) => {
        if (!cancelled) {
          setSvg(result);
        }
      })
      .catch((e: unknown) => {
        if (cancelled) {
          return;
        }
        // Funky way to trigger parent React error boundary
        // See https://x.com/sebastienlorber/status/1628340871899893768
        setSvg(() => {
          throw e;
        });
      });
    return () => {
      cancelled = true;
    };
  }, [id, text, options]);

  return svg;
}
