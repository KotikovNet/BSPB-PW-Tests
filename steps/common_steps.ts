import type { Elements } from '../commons/elements';

export class CommonSteps {
  constructor(private readonly elements: Elements) {}

  async переходим_в_раздел(section: string): Promise<void> {
    await this.elements.sectionLink(section).click();
  }

  async открываем_поиск(): Promise<void> {
    await this.elements.searchLink.click();
  }
}
