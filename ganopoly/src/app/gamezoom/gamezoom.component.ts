import { Component, ChangeDetectionStrategy } from '@angular/core';
import { BoardComponent } from "../board/board.component";

@Component({
  selector: 'gano-gamezoom',
  imports: [BoardComponent],
  templateUrl: './gamezoom.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './gamezoom.component.scss'
})
export class GamezoomComponent {

}
