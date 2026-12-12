import * as React from 'react';
import { Router } from 'react-router-dom';
import { fromReact, ReactExtension } from 'piral-react/convert';

export { fromReact, ReactExtension };

/**
 * Wraps a page from this pilet. The page also gets its own router that uses
 * the shell's history, so <Link> works and navigates in the shell.
 */
export function fromReactPage(Page: React.ComponentType<any>) {
  const PageWithRouter = (props: any) => (
    <Router history={props.history}>
      <Page {...props} />
    </Router>
  );

  return fromReact(PageWithRouter);
}
