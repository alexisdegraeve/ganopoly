
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'gano-win-lose-card',
  imports: [],
  templateUrl: './win-lose-card.component.html',
  styleUrl: './win-lose-card.component.scss'
})
export class WinLoseCardComponent  {
  @Input() isLose = false;
  @Input() isWin = false;
}
