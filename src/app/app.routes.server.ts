import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'page1', renderMode: RenderMode.Client },
  { path: 'page2', renderMode: RenderMode.Prerender },
  { path: 'page3', renderMode: RenderMode.Server },
  { path: 'page5', renderMode: RenderMode.Server },
  { path: 'users', renderMode: RenderMode.Prerender },
  {
    path: 'user/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      const users = await res.json();
      return users.map((user: any) => ({ id: user.id.toString() }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
