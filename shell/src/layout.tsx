import * as React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ComponentsState, ErrorComponentsState, Menu, Notifications, SwitchErrorInfo, MenuItemProps } from 'piral';
import { Footer } from './components/Footer';

const MenuItem: React.FC<MenuItemProps> = ({ children }) => <li className="list-none">{children}</li>;

type NavItem = {
  readonly to: string
  readonly label: string
}
const NAV: readonly NavItem[] = [
  { to: '/30722/favorite', label: 'Favorite' },
  { to: '/30723/cart', label: 'cart' },
  { to: '/30724/user', label: 'user' },
]

const toastAccent: Record<string, string> = {
  success: 'border-success',
  error: 'border-error',
  info: 'border-info',
  warning: 'border-warning',
};

export const errors: Partial<ErrorComponentsState> = {
  not_found: () => (
    <div>
      <p className="font-bold text-error">Could not find the requested page. Are you sure it exists?</p>
      <p>
        Go back <Link className="text-brand hover:underline" to="/">to the dashboard</Link>.
      </p>
    </div>
  ),
};

export const layout: Partial<ComponentsState> = {
  ErrorInfo: (props) => (
    <div>
      <h1>Error</h1>
      <SwitchErrorInfo {...props} />
    </div>
  ),
  DashboardContainer: ({ children }) => (
    <div>
      <div className="mt-4 grid grid-cols-[repeat(auto-fit,70px)] auto-rows-[70px] gap-[10px]">
        {children}
      </div>
    </div>
  ),
  Layout: ({ children }) => (
    <div className="flex min-h-screen flex-col">
      <Notifications />
      <Menu type="general" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4">{children}</main>
      <Footer />
    </div>
  ),
  MenuContainer: () => {
    return (
      <header className="mb-4 border-b border-line bg-surface shadow-header">
        <nav>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
            <Link className="text-xl font-semibold" to="/">
              KF Prototype
            </Link>
            <div className="flex flex-wrap items-center gap-4">
              {NAV.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className="text-content-muted hover:text-brand"
                  activeClassName="font-semibold text-brand!"
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>
      </header>
    );
  },
  MenuItem,
  NotificationsHost: ({ children }) => (
    <div className="fixed right-8 bottom-8 flex flex-col items-end gap-4">
      {children}
    </div>
  ),
  NotificationsToast: ({ options, onClose, children }) => (
    <div
      className={`flex max-w-[500px] items-center border-t-2 bg-surface p-3 text-left shadow-toast ${toastAccent[options.type ?? "info"] ?? "border-info"}`}
    >
      <div className="flex-1">
        {options.title && <div className="mb-2 font-bold">{options.title}</div>}
        <div className="text-sm text-content-muted">{children}</div>
      </div>
      <button
        type="button"
        aria-label="Close notification"
        className="ml-5 cursor-pointer text-xl leading-none text-content-muted hover:text-content"
        onClick={onClose}
      >
        &times;
      </button>
    </div>
  ),
};
