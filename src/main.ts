import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Header} from './app/header/header';
import { Home} from './app/home/home';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
bootstrapApplication(Header, appConfig)
  .catch((err) => console.error(err));
bootstrapApplication(Home, appConfig)
  .catch((err) => console.error(err));
