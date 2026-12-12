import type { PiletApi } from 'shell';
import './style.css';
import { fromReact, fromReactPage } from './react';
import UserPage from './pages/UserPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

export function setup(app: PiletApi) {
  app.registerPage('/30724/user', fromReactPage(UserPage));
  app.registerPage('/30724/login', fromReactPage(LoginPage));
  app.registerPage('/30724/register', fromReactPage(RegisterPage));

  app.registerExtension('user-login', fromReact(LoginPage));
  app.registerExtension('user-register', fromReact(RegisterPage));
}
