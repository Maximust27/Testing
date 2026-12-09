import {defineConfig,devices} from "@playwright/test";
export default defineConfig({
 testDir:"./tests",
 fullyParallel:true,
 retries:process.env.CI?1:0,
 workers:process.env.CI?2:undefined,
 reporter:"list",
 use:{baseURL:"http://127.0.0.1:3000",trace:"retain-on-failure",screenshot:"only-on-failure"},
 projects:[
  {name:"desktop",use:{...devices["Desktop Chrome"],viewport:{width:1440,height:900}}},
  {name:"mobile",use:{...devices["Pixel 7"],viewport:{width:390,height:844},defaultBrowserType:"chromium"}},
 ],
 webServer:{command:"npm run start -- --hostname 127.0.0.1 --port 3000",url:"http://127.0.0.1:3000",reuseExistingServer:!process.env.CI,timeout:60000},
});
