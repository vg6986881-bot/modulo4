
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StoreModule } from '@ngrx/store';
import { reducers } from './store';
import { NgxMapboxGLModule } from 'ngx-mapbox-gl';

import { AppComponent } from './app.component';
import { AnimatedBoxComponent } from './components/animated-box/animated-box.component';
import { ClickTrackerDirective } from './directives/click-tracker.directive';

@NgModule({
  declarations: [AppComponent, AnimatedBoxComponent, ClickTrackerDirective],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    StoreModule.forRoot(reducers),
    NgxMapboxGLModule.withConfig({
      accessToken: 'YOUR_MAPBOX_TOKEN'
    })
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
