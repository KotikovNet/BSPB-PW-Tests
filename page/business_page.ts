import type { Locator } from '@playwright/test';
import { BasePage } from './base_page';

export class BusinessPage extends BasePage {
  readonly path = '/business';

  get servicesHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Банковские услуги для бизнеса', exact: true });
  }
}
