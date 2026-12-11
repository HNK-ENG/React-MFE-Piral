import * as React from 'react';

export function Footer(){
  return (
    <footer className="mt-8 border-t border-line bg-surface-muted">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-content-muted">
        <p>&copy; {new Date().getFullYear()} KF Prototype</p>
      </div>
    </footer>
  );
};
