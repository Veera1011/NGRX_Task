import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Switch } from './switch/switch';
import { StoreModule } from '@ngrx/store';
import { reducer } from './switch/switch.reducers';
import { Toggle } from './toggle/toggle';

@NgModule({
  declarations: [
    App,
    Switch,
    Toggle
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    StoreModule.forRoot({light:reducer})
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
