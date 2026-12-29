import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { DiceComponent } from "../dice/dice.component";
import { GameService } from '../services/game.service';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'gano-doubledice',
  imports: [DiceComponent, TranslatePipe],
  templateUrl: './doubledice.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './doubledice.component.scss'
})
export class DoublediceComponent {
  @Output() finishRollDiceEvent = new EventEmitter<boolean>();
  @Input() showButton = true;
  score1 = 0;
  score2 = 0;

  constructor(private gameService: GameService) {}

  rollDice() {
    let count = 0;
    const interval = setInterval(() => {
      this.score1 = Math.floor(Math.random() * 6) + 1;
      this.score2 = Math.floor(Math.random() * 6) + 1;
      count++;
      if (count >= 3) {
        clearInterval(interval);
        this.gameService.dice1 = this.score1;
        this.gameService.dice2 = this.score2;
        this.finishRollDiceEvent.emit(true);
      }
    }, 150);
  }
}
