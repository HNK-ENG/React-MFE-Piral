import type { PiletApi } from 'shell';
import './style.css';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import AskToLoginPage from './pages/AskToLoginPage';
import AskToRegisterPage from './pages/AskToRegisterPage';

export function setup(app: PiletApi) {
  app.registerPage("/30723/cart", CartPage);
  app.registerPage("/30723/checkout", CheckoutPage);
  app.registerPage("/30723/checkout/login", AskToLoginPage)
  app.registerPage("/30723/checkout/register", AskToRegisterPage);
}
