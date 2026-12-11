import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { createInstance, Piral, createStandardApi } from 'piral';
import { layout, errors } from './layout';

// change to your feed URL here (either using feed.piral.cloud or your own service)
const productionFeedUrl = 'https://feed.piral.cloud/api/v1/pilet/empty';

// In development, the shell's dev server lists the pilets started with `pilet debug`.
const feedUrl = process.env.NODE_ENV === 'development' ? '/$pilet-api' : productionFeedUrl;

const instance = createInstance({
  state: {
    components: layout,
    errorComponents: errors,
  },
  plugins: [...createStandardApi({dashboard: false})],
  requestPilets() {
    return fetch(feedUrl)
      .then((res) => res.json())
      .then((res) => (Array.isArray(res) ? res : res.items));
  },
});

const root = createRoot(document.querySelector('#root')!);

root.render(<Piral instance={instance} />);
