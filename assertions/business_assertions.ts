import { expect } from '@playwright/test';
import type { BusinessPage } from '../page/business_page';

export class BusinessAssertions {
  constructor(private readonly business: BusinessPage) {}

  async проверяем_открытие_раздела_бизнесу(): Promise<void> {
    await expect(this.business.page).toHaveURL(this.business.path);
    await expect(this.business.servicesHeading).toBeVisible();
  }
}
