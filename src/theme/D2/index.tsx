/**
 * Copyright (c) Terrastruct, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {ReactNode} from 'react';
import ErrorBoundary from '@docusaurus/ErrorBoundary';
import {ErrorBoundaryErrorMessageFallback} from '@docusaurus/theme-common';
import {
  D2ContainerClassName,
  useD2RenderResult,
} from '@d2lang/docusaurus-theme-d2/client';
import type {Props} from '@theme/D2';

import styles from './styles.module.css';

function D2RenderResult({svg}: {svg: string}): ReactNode {
  return (
    <div
      className={`${D2ContainerClassName} ${styles.container}`}
      dangerouslySetInnerHTML={{__html: svg}}
    />
  );
}

function D2Renderer({value}: Props): ReactNode {
  const svg = useD2RenderResult({text: value});
  if (svg === null) {
    return null;
  }
  return <D2RenderResult svg={svg} />;
}

export default function D2(props: Props): ReactNode {
  return (
    <ErrorBoundary
      fallback={(params) => <ErrorBoundaryErrorMessageFallback {...params} />}>
      <D2Renderer {...props} />
    </ErrorBoundary>
  );
}
