import type { PiletApi } from 'shell';
import Page from './Page';


export function setup(app: PiletApi) {
  app.registerPage('/', Page);


  
}
