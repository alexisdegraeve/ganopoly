import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { GameService } from '../services/game.service';
import { ccCard } from '../models/ccCard';

@Component({
  selector: 'gano-chance-card',
  imports: [],
  templateUrl: './chance-card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './chance-card.component.scss'
})
export class ChanceCardComponent {
  isFlipped = false;
  @Input() readOnly = false;
  @Input() chanceCard: ccCard | undefined;
  @Output() chanceCardEvent = new EventEmitter<ccCard>();

  constructor(private gameService: GameService) {
  }

  takeCard() {
    this.chanceCard = this.gameService.pickChanceCard();
    this.isFlipped = true;
    this.chanceCardEvent.emit(this.chanceCard);
  }
}
