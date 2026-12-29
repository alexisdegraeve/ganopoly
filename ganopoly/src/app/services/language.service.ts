import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Lang = 'en' | 'fr';

const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    new_game: 'New Game',
    select_pawn: 'Select your pawn',
    your_name: 'Your name',
    play: 'PLAY',
    stop: 'Stop',
    rotate: 'Rotate',
    its_your_turn: "it's your turn!",
    roll_dice: 'Roll Dice',
    buy: 'Buy',
    skip: 'Skip',
    pay: 'Pay',
    ok: 'OK',
    go_to_jail: 'Go To Jail',
    pay_50: 'Pay 50€',
    card_free_jail: 'Get out of jail card',
    you_will_receive_200: 'You will receive +200€',
    properties: 'Properties',
    notes: 'Banknotes',
    community_chance: 'Community / Chance cards',
    total: 'Total',
    win_title: 'Congratulations!',
    win_message: 'You won the game! Ganesh blesses your fortune.',
    lose_title: 'Game over',
    lose_message: 'The computer wins this time. Try again!',
    play_again: 'Play again',
    bank: 'Bank',
    price: 'Price',
    rent: 'Rent',
    house: 'House',
    hotel: 'Hotel',
    footer_by: 'Creation by Ganesha Alexis Degraeve',
    human: 'Human',
    computer: 'Computer',
    in_jail: 'In jail',
    bankrupt: 'Bankrupt',
    lang_en: 'EN',
    lang_fr: 'FR',
    pass_go: 'You passed Go! Collect 200€.',
  },
  fr: {
    new_game: 'Nouvelle partie',
    select_pawn: 'Choisis ton pion',
    your_name: 'Ton nom',
    play: 'JOUER',
    stop: 'Stop',
    rotate: 'Tourner',
    its_your_turn: "c'est ton tour !",
    roll_dice: 'Lancer les dés',
    buy: 'Acheter',
    skip: 'Passer',
    pay: 'Payer',
    ok: 'OK',
    go_to_jail: 'Aller en prison',
    pay_50: 'Payer 50€',
    card_free_jail: 'Carte sortie de prison',
    you_will_receive_200: 'Tu reçois +200€',
    properties: 'Propriétés',
    notes: 'Billets',
    community_chance: 'Cartes Communauté / Chance',
    total: 'Total',
    win_title: 'Félicitations !',
    win_message: 'Tu as gagné la partie ! Ganesh bénit ta fortune.',
    lose_title: 'Partie terminée',
    lose_message: "L'ordinateur gagne cette fois. Rejoue !",
    play_again: 'Rejouer',
    bank: 'Banque',
    price: 'Prix',
    rent: 'Loyer',
    house: 'Maison',
    hotel: 'Hôtel',
    footer_by: 'Création par Ganesha Alexis Degraeve',
    human: 'Humain',
    computer: 'Ordinateur',
    in_jail: 'En prison',
    bankrupt: 'Faillite',
    lang_en: 'EN',
    lang_fr: 'FR',
    pass_go: 'Vous passez par la case Départ ! Recevez 200€.',
  }
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private lang$ = new BehaviorSubject<Lang>('en');

  get currentLang$() {
    return this.lang$.asObservable();
  }

  get currentLang(): Lang {
    return this.lang$.value;
  }

  setLang(lang: Lang) {
    this.lang$.next(lang);
  }

  toggle() {
    this.lang$.next(this.lang$.value === 'en' ? 'fr' : 'en');
  }

  t(key: string): string {
    return TRANSLATIONS[this.lang$.value][key] ?? key;
  }
}
