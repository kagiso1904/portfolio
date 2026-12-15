import {defineConfig,devices} from '@playwright/test'
export default defineConfig({testDir:'./tests',retries:1,reporter:'list',
use:{baseURL:'http://127.0.0.1:4173/portfolio/',trace:'retain-on-failure'},
projects:[{name:'desktop',use:{...devices['Desktop Chrome']}},{name:'mobile',use:{...devices['Pixel 7']}}],
webServer:{command:'GITHUB_PAGES=true npm run dev -- --port 4173 --host 127.0.0.1',url:'http://127.0.0.1:4173/portfolio/',reuseExistingServer:!process.env.CI,timeout:90000}})
