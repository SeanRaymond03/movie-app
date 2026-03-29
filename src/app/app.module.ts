import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule } from '@angular/common/http';
import { ServiceWorkerModule } from '@angular/service-worker'; // allows the app to make HTTP requests

@NgModule({
  declarations: [AppComponent], // declares the root component
  imports: [
    BrowserModule, // required for running in a browser
    IonicModule.forRoot(), // initialises Ionic for the app
    AppRoutingModule, // handles page routing
    HttpClientModule, ServiceWorkerModule.register('ngsw-worker.js', {
  enabled: !isDevMode(),
  // Register the ServiceWorker as soon as the application is stable
  // or after 30 seconds (whichever comes first).
  registrationStrategy: 'registerWhenStable:30000'
}) // enables HTTP requests across the whole app
  ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }], // Ionic's routing strategy
  bootstrap: [AppComponent], // the root component that Angular launches
})
export class AppModule {}