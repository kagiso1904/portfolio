import {test,expect} from '@playwright/test';
test('public pages and legacy links',async({page})=>{
 await page.goto('/#/career');
 await expect(page).toHaveURL(/\/career$/);
 await expect(page.locator('main')).toBeVisible();
 await page.goto('/project/varsityvault');
 await expect(page.getByRole('heading',{name:/VarsityVault/})).toBeVisible();
 await expect(page.locator('main')).toContainText('Mantoa Moletsane');
 await page.goto('/studio');
 await expect(page.getByRole('heading',{name:'Page not found.'})).toBeVisible();
 await expect(page.getByText('Publishing edits:')).toHaveCount(0);
});
test('language selector and navigation accessibility',async({page})=>{
 await page.goto('/');
 await expect(page.getByTestId('language')).toBeVisible();
 for(const lang of ['af','tn','en']){await page.getByTestId('language').selectOption(lang);await expect(page.getByTestId('language')).toHaveValue(lang);}
 await expect(page.locator('a[href="/studio"]')).toHaveCount(0);
});
