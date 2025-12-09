import { Component, Input, inject} from '@angular/core';
import {RandomService} from '../random-service';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {
  @Input() max: number = 100;
  current: number | null = null;
  comment: string = '';
  isLow: boolean = false;

  private randomService = inject(RandomService);

  generate() {
    this.current = this.randomService.getRandom(this.max);
    const half = this.max * 0.5;
    if (this.current <= half) {
      this.comment = 'Niska wartość!';
      this.isLow = true;
    } else {
      this.comment = 'Wysoka wartość!';
      this.isLow = false;
    }
  }
}
