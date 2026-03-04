
import { Component } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-animated-box',
  template: `
  <div [@grow]="big" (click)="toggle()" appClickTracker="box">
    Click me (animated)
  </div>
  `,
  styles: [`div{width:120px;height:120px;background:#4caf50;color:#fff;display:flex;align-items:center;justify-content:center}`],
  animations: [
    trigger('grow', [
      state('false', style({ transform: 'scale(1)' })),
      state('true', style({ transform: 'scale(1.3)' })),
      transition('false <=> true', animate('300ms'))
    ])
  ]
})
export class AnimatedBoxComponent {
  big = false;
  toggle() { this.big = !this.big; }
}
