
import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'gano-header',
  imports: [],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() isStartGame = false;
  @Input() boardVisible = true;
  @Output() rotateEvent = new EventEmitter<boolean>();
   @Output() newGameEvent = new EventEmitter<boolean>();

  rotate() {
    this.rotateEvent.emit(true);
  }

  newGame() {
    this.newGameEvent.emit(true);
  }
}
