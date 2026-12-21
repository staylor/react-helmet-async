import React from 'react';
import ReactServer from 'react-dom/server';

import { Helmet } from '../../src';
import Provider from '../../src/Provider';
import { renderContext } from '../utils';

Helmet.defaultProps.defer = false;

describe('server', () => {
  beforeAll(() => {
    Provider.canUseDOM = false;
  });

  afterAll(() => {
    Provider.canUseDOM = true;
  });

  describe('API', () => {
    it('renders html attributes as component', () => {
      const head = renderContext(
        <Helmet
          htmlAttributes={{
            lang: 'ga',
            className: 'myClassName',
          }}
        />
      );

      const attrs = head.htmlAttributes.toComponent();

      expect(attrs).toBeDefined();

      const markup = ReactServer.renderToStaticMarkup(<html lang="en" {...attrs} />);

      expect(markup).toMatchSnapshot();
    });

    it('renders html attributes as string', () => {
      const head = renderContext(
        <Helmet
          htmlAttributes={{
            lang: 'ga',
            class: 'myClassName',
          }}
        />
      );

      expect(head.htmlAttributes).toBeDefined();
      expect(head.htmlAttributes.toString).toBeDefined();
      expect(head.htmlAttributes.toString()).toMatchSnapshot();
    });

    it('encodes special characters in attribute values', () => {
      const head = renderContext(<Helmet htmlAttributes={{ lang: 'en" onclick="alert(1)' }} />);

      expect(head.htmlAttributes.toString()).toBe('lang="en&quot; onclick=&quot;alert(1)"');
    });

    it('does not encode attribute values when encoding is turned off', () => {
      const head = renderContext(
        <Helmet encodeSpecialCharacters={false} htmlAttributes={{ lang: 'en & ga' }} />
      );

      expect(head.htmlAttributes.toString()).toBe('lang="en & ga"');
    });
  });

  describe('Declarative API', () => {
    it('renders html attributes as component', () => {
      const head = renderContext(
        <Helmet>
          <html lang="ga" className="myClassName" />
        </Helmet>
      );

      const attrs = head.htmlAttributes.toComponent();

      expect(attrs).toBeDefined();

      const markup = ReactServer.renderToStaticMarkup(<html lang="en" {...attrs} />);

      expect(markup).toMatchSnapshot();
    });

    it('renders html attributes as string', () => {
      const head = renderContext(
        <Helmet>
          <html lang="ga" className="myClassName" />
        </Helmet>
      );

      expect(head.htmlAttributes).toBeDefined();
      expect(head.htmlAttributes.toString).toBeDefined();
      expect(head.htmlAttributes.toString()).toMatchSnapshot();
    });
  });
});
