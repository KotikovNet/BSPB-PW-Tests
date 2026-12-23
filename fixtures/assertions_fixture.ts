import { test as base } from '@playwright/test';
import { BusinessAssertions } from '../assertions/business_assertions';
import { CommonAssertions } from '../assertions/common_assertions';
import { DebitCardsAssertions } from '../assertions/debit_cards_assertions';
import { MainAssertions } from '../assertions/main_assertions';
import { Elements } from '../commons/elements';
import { BusinessPage } from '../page/business_page';
import { DebitCardsPage } from '../page/debit_cards_page';
import { MainPage } from '../page/main_page';

export type AssertionsFixtures = {
  проверка: {
    общие: CommonAssertions;
    главная: MainAssertions;
    бизнес: BusinessAssertions;
    дебетовые_карты: DebitCardsAssertions;
  };
};

export const assertionTest = base.extend<AssertionsFixtures>({
  проверка: async ({ page }, use) => {
    await use({
      общие: new CommonAssertions(new Elements(page)),
      главная: new MainAssertions(new MainPage(page)),
      бизнес: new BusinessAssertions(new BusinessPage(page)),
      дебетовые_карты: new DebitCardsAssertions(new DebitCardsPage(page)),
    });
  },
});
