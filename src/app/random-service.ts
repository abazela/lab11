import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RandomService {
  getRandom(max: number): number {
    if (max < 1) throw new Error('Max musi być >= 1');
    return Math.floor(Math.random() * max) + 1;
  }
}
