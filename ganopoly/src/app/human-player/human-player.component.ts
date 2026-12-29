
import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Pawn } from '../models/pawn';

@Component({
  selector: 'gano-human-player',
  imports: [FormsModule],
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
    this.playerChange.emit({name: this.name, pawn: this.pawnSelected});
  }

  setSelectPawn(pion: Pawn) {
    this.pawnSelected = pion;
  }

}
