import React from 'react';

import { Helmet } from '../../src';
import { render, unmount } from '../utils';

describe('React 19 – html and body attributes', () => {
  it('writes boolean data and ARIA attribute values as strings', () => {
    render(
      <Helmet
        htmlAttributes={{ 'data-ready': false, 'aria-busy': true, amp: true }}
        bodyAttributes={{
          'aria-hidden': false,
          'data-expanded': true,
          hidden: false,
          'data-count': 0,
          'custom-on': true,
          'custom-off': false,
          'data-null': null,
          'data-undefined': undefined,
        }}
      />
    );

    expect(document.documentElement).toHaveAttribute('data-ready', 'false');
    expect(document.documentElement).toHaveAttribute('aria-busy', 'true');
    expect(document.documentElement).toHaveAttribute('amp', '');
    expect(document.body).toHaveAttribute('aria-hidden', 'false');
    expect(document.body).toHaveAttribute('data-expanded', 'true');
    expect(document.body).not.toHaveAttribute('hidden');
    expect(document.body).toHaveAttribute('data-count', '0');
    expect(document.body).toHaveAttribute('custom-on', '');
    expect(document.body).not.toHaveAttribute('custom-off');
    expect(document.body).not.toHaveAttribute('data-null');
    expect(document.body).not.toHaveAttribute('data-undefined');
  });

  it('updates enumerated attributes from body children and removes them on unmount', () => {
    render(
      <Helmet>
        <body contentEditable={false} draggable={true} spellCheck={false} hidden />
      </Helmet>
    );

    expect(document.body).toHaveAttribute('contenteditable', 'false');
    expect(document.body).toHaveAttribute('draggable', 'true');
    expect(document.body).toHaveAttribute('spellcheck', 'false');
    expect(document.body).toHaveAttribute('hidden', '');

    render(
      <Helmet>
        <body contentEditable={true} draggable={false} spellCheck={true} hidden={false} />
      </Helmet>
    );

    expect(document.body).toHaveAttribute('contenteditable', 'true');
    expect(document.body).toHaveAttribute('draggable', 'false');
    expect(document.body).toHaveAttribute('spellcheck', 'true');
    expect(document.body).not.toHaveAttribute('hidden');

    unmount();

    expect(document.body).not.toHaveAttribute('contenteditable');
    expect(document.body).not.toHaveAttribute('draggable');
    expect(document.body).not.toHaveAttribute('spellcheck');
  });
});
