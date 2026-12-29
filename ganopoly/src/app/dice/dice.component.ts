
import { Component, Input } from '@angular/core';

@Component({
  selector: 'gano-dice',
  imports: [],
  templateUrl: './dice.component.html',
  styleUrl: './dice.component.scss',
})
export class DiceComponent {
  @Input() score: number = 1;

}
