import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-users',
  imports: [RouterLink],
  template: `
    <h1>Users</h1>

    @for (user of users(); track user.id) {
      <p [routerLink]="'/user/' + user.id">{{ user.name }}</p>
    }
  `,
  styles: ``,
})
export default class Users {
  http = inject(HttpClient);
  users = signal<any[]>([]);

  constructor() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users').subscribe((users) => {
      this.users.set(users);
    });
  }
}
