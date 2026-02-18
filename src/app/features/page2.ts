import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-page2',
  imports: [JsonPipe],
  template: `
    <p>page2 works!</p>
    <pre>{{ result() | json }}</pre>
  `,
  styles: ``,
})
export default class Page2 {
  http = inject(HttpClient);
  result = signal<any[]>([]);

  constructor() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts').subscribe((res) => {
      this.result.set(res);
    });
  }
}
