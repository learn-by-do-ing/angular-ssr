import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  template: `
    @if (user.isLoading()) {
      <div>loading</div>
    }
    @if (user.error()) {
      <div>error</div>
    } @else {
      <div class="text-2xl">{{ user.value()?.name }}</div>
      <div>{{ user.value()?.email }}</div>
      <div>{{ user.value()?.phone }}</div>
    }
  `,
  styles: ``,
})
export default class User {
  id = input<string>();
  user = httpResource<any>(() => `https://jsonplaceholder.typicode.com/users/${this.id()}`);
}
