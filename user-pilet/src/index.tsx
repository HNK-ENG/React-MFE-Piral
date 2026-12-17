import type { PiletApi } from 'shell';
import './style.css';
import UserPage from './pages/UserPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

export function setup(app: PiletApi) {
  app.registerPage('/30724/user', UserPage);
  app.registerPage('/30724/login', LoginPage);
  app.registerPage('/30724/register', RegisterPage);

  app.registerExtension('user-login', LoginPage);
  app.registerExtension('user-register', RegisterPage);
}
