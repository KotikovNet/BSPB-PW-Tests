import { expect } from '@playwright/test';
import type { DebitCardsPage } from '../page/debit_cards_page';

export class DebitCardsAssertions {
  constructor(private readonly debitCards: DebitCardsPage) {}

  async проверяем_открытие_страницы_дебетовых_карт(): Promise<void> {
    await expect(this.debitCards.page).toHaveURL(this.debitCards.path);
    await expect(this.debitCards.debitCardsHeading).toBeVisible();
  }

  async проверяем_отображение_списка_карт(): Promise<void> {
    await expect(this.debitCards.cards).not.toHaveCount(0);
  }
}
