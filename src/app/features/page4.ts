import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-page4',
  imports: [JsonPipe],
  template: `
    <p>page4 works!</p>
    <button (click)="ask()">Load</button>

    <pre>{{ response() | json }}</pre>
  `,
  styles: ``,
})
export default class Page4 {
  http = inject(HttpClient);
  response = signal<any[]>([]);

  ask() {
    this.http.get<any[]>(`/api/users`).subscribe((res) => {
      this.response.set(res);
    });
  }
}
