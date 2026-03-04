
import { Directive, ElementRef, Input, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { trackClick } from '../store/tracking.actions';

@Directive({
  selector: '[appClickTracker]'
})
export class ClickTrackerDirective {

  @Input('appClickTracker') tag!: string;

  constructor(private el: ElementRef, private store: Store) {}

  @HostListener('click')
  handleClick() {
    this.store.dispatch(trackClick({ tag: this.tag }));
  }
}
