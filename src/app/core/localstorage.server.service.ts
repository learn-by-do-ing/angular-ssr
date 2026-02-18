import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalstorageServerService {
  getItem(key: string) {
    return null;
  }

  setItem(key: string, value: string) {
    console.log('localstorage server write', key, value);
  }
}
