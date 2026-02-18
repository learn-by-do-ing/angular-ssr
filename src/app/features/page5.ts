import { afterNextRender, Component, inject } from '@angular/core';
import { LocalstorageService } from '../core/localstorage.service';

@Component({
  selector: 'app-page5',
  template: ` <p>page5 works!</p> `,
})
export default class Page5 {
  localStorageService = inject(LocalstorageService);
  constructor() {
    this.localStorageService.setItem('data', '123');
    console.log(this.localStorageService.getItem('data'));
  }
}
