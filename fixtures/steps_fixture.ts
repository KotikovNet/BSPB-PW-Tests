import { test as base } from '@playwright/test';
import { Elements } from '../commons/elements';
import { MainPage } from '../page/main_page';
import { CommonSteps } from '../steps/common_steps';
import { MainSteps } from '../steps/main_steps';

export type ОбщиеШагиFixtures = {
  общие_шаги: CommonSteps;
};

export type StepsFixtures = {
  шаг: {
    общие: CommonSteps;
    главная: MainSteps;
  };
};

export const stepTest = base.extend<StepsFixtures & ОбщиеШагиFixtures>({
  общие_шаги: async ({ page }, use) => {
    await use(new CommonSteps(new Elements(page)));
  },

  шаг: async ({ page, общие_шаги }, use) => {
    await use({
      общие: общие_шаги,
      главная: new MainSteps(new MainPage(page)),
    });
  },
});
