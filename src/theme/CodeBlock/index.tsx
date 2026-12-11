/**
 * Copyright (c) Terrastruct, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type {ReactNode} from 'react';
import type {Props as CodeBlockProps} from '@theme/CodeBlock';
import OriginalCodeBlock from '@theme-init/CodeBlock';
import D2 from '@theme/D2';

// Same approach as @docusaurus/theme-live-codeblock: we wrap the CodeBlock
// provided by the classic theme and render ```d2 fenced code blocks as
// diagrams. Every other code block is left untouched.
function getLanguage(props: CodeBlockProps): string | undefined {
  return (
    props.language ??
    props.className
      ?.split(/\s+/)
      .find((name) => name.startsWith('language-'))
      ?.slice('language-'.length)
  );
}

// Returns the D2 source when the code block is plain text, like the classic
// CodeBlock does before choosing between its String and Element renderers.
function getD2Source(props: CodeBlockProps): string | null {
  if (getLanguage(props) !== 'd2') {
    return null;
  }
  const {children} = props;
  if (typeof children === 'string') {
    return children;
  }
  if (
    Array.isArray(children) &&
    children.every((child) => typeof child === 'string')
  ) {
    return children.join('');
  }
  return null;
}

export default function CodeBlockEnhancer(props: CodeBlockProps): ReactNode {
  const d2Source = getD2Source(props);
  return d2Source !== null ? (
    <D2 value={d2Source} />
  ) : (
    <OriginalCodeBlock {...props} />
  );
}
