import type { PiletApi } from 'shell';
import './style.css';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

export function setup(app: PiletApi) {
  app.registerPage("/30723/cart", CartPage);
  app.registerPage("/30723/checkout", CheckoutPage);
}
