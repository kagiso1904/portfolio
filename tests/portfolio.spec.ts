import {test,expect} from '@playwright/test'
test('homepage and interactive system lab load',async({page})=>{
const errors:string[]=[]
page.on('pageerror',err=>errors.push(err.message))
await page.goto('')
await expect(page.locator('h1')).toContainText('Beyond')
await expect(page.getByRole('link',{name:/Explore my work/i}).first()).toBeVisible()
await page.getByTestId('requests').evaluate((el:HTMLInputElement)=>{el.value='380';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))})
await expect(page.getByTestId('load-result')).toContainText('req/s')
expect(errors).toEqual([])
})
test('project pages, content studio and languages work',async({page})=>{
await page.goto('')
await page.getByRole('link',{name:/TransitGo/i}).first().click()
await expect(page.getByRole('heading',{name:/TransitGo/}).first()).toBeVisible()
await page.getByRole('link',{name:/Studio/i}).first().click()
await expect(page.getByRole('heading',{name:/Content studio/i})).toBeVisible()
await page.getByRole('link',{name:/KM/i}).first().click()
await page.getByTestId('language').selectOption('af')
await expect(page.getByRole('link',{name:/Verken my werk/i})).toBeVisible()
})
test('mobile layout fits screen',async({page,isMobile})=>{
if(!isMobile)return
await page.goto('')
expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true)
})
