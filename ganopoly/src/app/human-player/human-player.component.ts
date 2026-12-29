import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pawn } from '../models/pawn';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'gano-human-player',
  imports: [FormsModule, TranslatePipe],
  templateUrl: './human-player.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './human-player.component.scss'
})
export class HumanPlayerComponent {
  @Input() name: string = '';
  @Output() playerChange = new EventEmitter<{name: string, pawn: Pawn}>();
  pawnSelected: Pawn = Pawn.trident;
  Pawn = Pawn;

  go() {
    const trimmed = this.name.trim();
    this.playerChange.emit({name: trimmed || 'Player', pawn: this.pawnSelected});
  }

  setSelectPawn(pion: Pawn) {
    this.pawnSelected = pion;
  }
}
