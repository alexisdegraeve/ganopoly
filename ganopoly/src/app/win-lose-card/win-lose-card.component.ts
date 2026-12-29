
import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'gano-win-lose-card',
  imports: [],
  templateUrl: './win-lose-card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './win-lose-card.component.scss'
})
export class WinLoseCardComponent  {
  @Input() isLose = false;
  @Input() isWin = false;
}
