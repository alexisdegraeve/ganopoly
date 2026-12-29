import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { PropertyCardComponent } from "../property-card/property-card.component";
import { GameService } from '../services/game.service';
import { Card, CardType } from '../models/card';

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'gano-cards',
  imports: [PropertyCardComponent],
  templateUrl: './cards.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './cards.component.scss'
})
export class CardsComponent {
   @Input() cards:Card[] | null= [];
   @Input() card:Card | null = null;
}
