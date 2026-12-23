import type { Locator } from '@playwright/test';
import { BasePage } from './base_page';

export class DebitCardsPage extends BasePage {
  readonly path = '/retail/cards/debit';

  get debitCardsHeading(): Locator {
    return this.page.locator('h1:text-is("Дебетовые карты"):visible');
  }

  get cards(): Locator {
    return this.page.locator('[role="tabpanel"] article:visible:has(a[href^="/retail/cards/debit/"])');
  }
}
