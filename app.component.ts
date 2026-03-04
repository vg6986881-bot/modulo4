
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  counts$: Observable<any>;
  constructor(private store: Store<any>) {
    this.counts$ = store.select(s => s.tracking.counts);
  }
}
