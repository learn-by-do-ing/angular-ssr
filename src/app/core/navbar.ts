import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  template: `
    <div class="flex flex-wrap gap-2 m-3">
      <button class="btn btn-primary" routerLink="page1">Page 1</button>
      <button class="btn btn-primary" routerLink="page2">Page 2</button>
      <button class="btn btn-primary" routerLink="page3">Page 3</button>
      <button class="btn btn-primary" routerLink="page4">Page 4</button>
      <button class="btn btn-primary" routerLink="page5">Page 5</button>
      <button class="btn btn-primary" routerLink="users">Users</button>
    </div>
  `,
  styles: ``,
})
export class Navbar {}
