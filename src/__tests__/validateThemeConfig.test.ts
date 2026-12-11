/**
 * Copyright (c) Terrastruct, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {describe, expect, it} from 'vitest';
import {
  validateThemeConfig,
  DEFAULT_THEME_CONFIG,
} from '../validateThemeConfig';
import type {Joi} from '@docusaurus/utils-validation';
import type {ThemeConfig, UserThemeConfig} from '@d2lang/docusaurus-theme-d2';

function testValidateThemeConfig(themeConfig: UserThemeConfig) {
  function validate(
    schema: Joi.ObjectSchema<ThemeConfig>,
    cfg: UserThemeConfig,
  ) {
    const {value, error} = schema.validate(cfg, {
      convert: false,
    });
    if (error) {
      throw error;
    }
    return value;
  }

  return validateThemeConfig({validate, themeConfig});
}

describe('validateThemeConfig', () => {
  it('undefined config', () => {
    const d2 = undefined;
    expect(testValidateThemeConfig({d2})).toEqual(DEFAULT_THEME_CONFIG);
  });

  it('nonexistent config', () => {
    expect(testValidateThemeConfig({})).toEqual(DEFAULT_THEME_CONFIG);
  });

  it('empty config', () => {
    const d2 = {};
    expect(testValidateThemeConfig({d2})).toEqual(DEFAULT_THEME_CONFIG);
  });

  it('themes and sketch', () => {
    const d2 = {theme: 4, darkTheme: 201, sketch: true};
    expect(testValidateThemeConfig({d2})).toEqual({d2});
  });

  it('partial config keeps defaults', () => {
    expect(testValidateThemeConfig({d2: {sketch: true}})).toEqual({
      d2: {...DEFAULT_THEME_CONFIG.d2, sketch: true},
    });
  });

  it.each([-1, 1.5, '1'])('rejects theme ID %s', (theme) => {
    expect(() =>
      testValidateThemeConfig({d2: {theme: theme as number}}),
    ).toThrow();
  });

  it('rejects non-boolean sketch', () => {
    expect(() =>
      testValidateThemeConfig({d2: {sketch: 'yes' as unknown as boolean}}),
    ).toThrow();
  });

  it('rejects unknown keys such as layout', () => {
    expect(() =>
      testValidateThemeConfig({
        d2: {layout: 'tala'} as unknown as UserThemeConfig['d2'],
      }),
    ).toThrow();
  });
});
