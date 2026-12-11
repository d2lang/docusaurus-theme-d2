/**
 * Copyright (c) Terrastruct, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {Joi} from '@docusaurus/utils-validation';
import type {ThemeConfig} from '@d2lang/docusaurus-theme-d2';
import type {ThemeConfigValidationContext} from '@docusaurus/types';

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  d2: {
    // "Neutral Default"
    theme: 0,
    // "Dark Mauve"
    darkTheme: 200,
    sketch: false,
  },
};

const ThemeIdSchema = Joi.number().integer().min(0);

export const Schema = Joi.object<ThemeConfig>({
  d2: Joi.object({
    theme: ThemeIdSchema.default(DEFAULT_THEME_CONFIG.d2.theme),
    darkTheme: ThemeIdSchema.default(DEFAULT_THEME_CONFIG.d2.darkTheme),
    sketch: Joi.boolean().default(DEFAULT_THEME_CONFIG.d2.sketch),
  }).default(DEFAULT_THEME_CONFIG.d2),
});

export function validateThemeConfig({
  validate,
  themeConfig,
}: ThemeConfigValidationContext<ThemeConfig>): ThemeConfig {
  return validate(Schema, themeConfig);
}
