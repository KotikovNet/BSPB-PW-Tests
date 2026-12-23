import type { MainPage } from '../page/main_page';

export class MainSteps {
  constructor(private readonly main: MainPage) {}

  async открываем_главную_страницу(): Promise<void> {
    await this.main.page.goto(this.main.path, { waitUntil: 'domcontentloaded' });
  }

  async вводим_поисковый_запрос(query: string): Promise<void> {
    await this.main.searchInput.fill(query);
  }

  async выбираем_дебетовые_карты_в_результатах_поиска(): Promise<void> {
    await this.main.debitCardsResult.click();
  }
}
