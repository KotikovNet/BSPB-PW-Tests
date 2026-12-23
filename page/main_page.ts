import type { Locator } from '@playwright/test';
import { BasePage } from './base_page';

export class MainPage extends BasePage {
  readonly path = '/';

  get productsHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Выберите продукт', exact: true });
  }

  get debitCardsLink(): Locator {
    return this.page.locator('[data-navigation-grid="true"]')
      .getByRole('link', { name: 'Дебетовые карты', exact: true });
  }

  get searchInput(): Locator {
    return this.page.getByPlaceholder('Введите поисковый запрос', { exact: true });
  }

  get debitCardsResult(): Locator {
    return this.page.locator('a[href="/retail/cards/debit"]').filter({
      has: this.page.getByRole('heading', { name: /^Дебетовые карты в Банке Санкт-Петербург/ }),
    });
  }
}
