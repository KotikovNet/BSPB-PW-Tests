import { expect } from '@playwright/test';
import type { Elements } from '../commons/elements';

export class CommonAssertions {
  constructor(private readonly elements: Elements) {}

  async проверяем_отображение_навигационного_меню(): Promise<void> {
    await expect(this.elements.navigation).toBeVisible();
    await expect(this.elements.sectionLink('Частным клиентам')).toBeVisible();
    await expect(this.elements.sectionLink('Бизнесу')).toBeVisible();
  }
}
