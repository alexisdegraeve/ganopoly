import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'gano-win-lose-card',
  imports: [TranslatePipe],
  templateUrl: './win-lose-card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './win-lose-card.component.scss'
})
export class WinLoseCardComponent {
  @Input() isLose = false;
  @Input() isWin = false;
  @Output() playAgain = new EventEmitter<void>();

  onPlayAgain() {
    this.playAgain.emit();
  }
}
