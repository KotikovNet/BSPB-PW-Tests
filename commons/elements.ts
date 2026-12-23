import type { Locator, Page } from '@playwright/test';

export class Elements {
  constructor(private readonly page: Page) {}

  get navigation(): Locator {
    return this.page.getByRole('navigation').filter({
      has: this.page.getByRole('link', { name: 'Частным клиентам', exact: true }),
    });
  }

  sectionLink(name: string): Locator {
    return this.navigation.getByRole('link', { name, exact: true });
  }

  get searchLink(): Locator {
    return this.navigation.locator('a[href="/search"]');
  }
}
