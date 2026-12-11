import type { PiletApi } from 'shell';
import './style.css';
import LandingPage from './pages/LandingPage';
import FavPage from './pages/FavPage';
import ProductPage from './pages/ProductPage';
import RecommendationAtCartPage from './pages/RecommendationAtCartPage';


export function setup(app: PiletApi) {
  app.registerPage('/', LandingPage);
  app.registerPage('/30722/favorite', FavPage)
  app.registerPage('/30722/csc', ProductPage)

  app.registerExtension("product-recommendation", RecommendationAtCartPage);
}
