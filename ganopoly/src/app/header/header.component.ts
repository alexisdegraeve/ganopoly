import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { LanguageService } from '../services/language.service';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'gano-header',
  imports: [TranslatePipe],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  @Input() isStartGame = false;
  @Input() boardVisible = true;
  @Output() rotateEvent = new EventEmitter<boolean>();
  @Output() newGameEvent = new EventEmitter<boolean>();

  constructor(public lang: LanguageService) {}

  rotate() {
    this.rotateEvent.emit(true);
  }

  newGame() {
    this.newGameEvent.emit(true);
  }

  toggleLang() {
    this.lang.toggle();
  }
}
