import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { POPUP_CONTAINER } from '@progress/kendo-angular-popup';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideAnimationsAsync(),
    {
      provide: POPUP_CONTAINER,
      useFactory: () => ({ nativeElement: document.body })
    }
  ]
};
