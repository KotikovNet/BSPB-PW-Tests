import { mergeTests } from '@playwright/test';
import { assertionTest } from './assertions_fixture';
import { stepTest } from './steps_fixture';

export const test = mergeTests(stepTest, assertionTest);
