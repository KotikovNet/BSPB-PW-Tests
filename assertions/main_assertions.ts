import { expect } from '@playwright/test';
import type { MainPage } from '../page/main_page';

export class MainAssertions {
  constructor(private readonly main: MainPage) {}

  async проверяем_открытие_главной_страницы(): Promise<void> {
    await expect(this.main.page).toHaveURL(this.main.path);
    await expect(this.main.productsHeading).toBeVisible();
    await expect(this.main.debitCardsLink).toBeVisible();
  }
}
