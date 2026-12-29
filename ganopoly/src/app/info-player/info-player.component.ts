import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Player } from '../models/player';
import { CommonModule } from '@angular/common';
import { BanknoteComponent } from '../banknote/banknote.component';
import { CardsComponent } from '../cards/cards.component';
import { BehaviorSubject, map, Observable, combineLatest } from 'rxjs';
import { Card } from '../models/card';
import { GameService } from '../services/game.service';
import { CommunityCardComponent } from "../community-card/community-card.component";
import { ChanceCardComponent } from '../chance-card/chance-card.component';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'gano-info-player',
  imports: [CommonModule, BanknoteComponent, CardsComponent, CommunityCardComponent, ChanceCardComponent, TranslatePipe],
  templateUrl: './info-player.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './info-player.component.scss'
})
export class InfoPlayerComponent {
  private _player: BehaviorSubject<Player> | null = null;

  billetsDisponibles = [
    { euro: 500, quantity: 2, color: 'orange' },
    { euro: 100, quantity: 4, color: 'salmon' },
    { euro: 50, quantity: 1, color: 'purple' },
    { euro: 20, quantity: 1, color: 'green' },
    { euro: 10, quantity: 2, color: 'cyan' },
    { euro: 5, quantity: 1, color: 'pink' },
    { euro: 1, quantity: 5, color: 'white' },
  ];
  @Input() isHuman = false;

  @Input()
  set player(value: BehaviorSubject<Player> | null) {
    this._player = value;
    this.updateMyCards(value);
  }

  get player(): BehaviorSubject<Player> | null {
    return this._player;
  }

  mycards$: Observable<Card[]> = new Observable<Card[]>();

  constructor(private gameService: GameService) {}

  updateMyCards(value: BehaviorSubject<Player> | null) {
    if (value) {
      this.mycards$ = combineLatest([
        value,
        this.gameService.getCards()
      ]).pipe(
        map(([player, cards]) =>
          cards.filter(card => player.properties.some(p => p.index === card.case))
        )
      );
    }
  }

  get playerTotal() {
    return this.player?.value?.solde;
  }

  decomposerMontant(montant: number): { euro: number; quantityUsed: number; color: string }[] | null {
    let reste = montant;
    const resultat = this.billetsDisponibles.map(b => ({ ...b, quantityUsed: 0 }));
    resultat.sort((a, b) => b.euro - a.euro);
    for (const billet of resultat) {
      if (reste <= 0) break;
      const utilisables = Math.min(Math.floor(reste / billet.euro), billet.quantity);
      billet.quantityUsed = utilisables;
      reste -= utilisables * billet.euro;
    }
    if (reste > 0) {
      return resultat.filter(b => b.quantityUsed > 0);
    }
    return resultat.filter(b => b.quantityUsed > 0);
  }
}
