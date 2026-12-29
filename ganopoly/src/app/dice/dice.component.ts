
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'gano-dice',
  imports: [],
  templateUrl: './dice.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './dice.component.scss',
})
export class DiceComponent {
  @Input() score: number = 1;

}
