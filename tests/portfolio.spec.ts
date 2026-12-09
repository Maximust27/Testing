import {test,expect} from "@playwright/test";

test.use({reducedMotion:"reduce"});

test("all chapters, local media, project selection and anchors",async({page},testInfo)=>{
 await page.goto("/");
 await expect(page.getByRole("heading",{level:1})).toContainText("Building");
 await expect(page.locator(".hero-image")).toBeVisible();
 await expect(page.locator(".hero-image")).toHaveJSProperty("complete",true);
 expect(await page.locator(".hero-image").evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
 await expect(page.locator(".project-row")).toHaveCount(5);
 const nav=page.getByRole("navigation",{name:"Main navigation"});
 await nav.getByRole("link",{name:"Projects",exact:true}).click();
 await expect(page).toHaveURL(/#projects$/);
 for(const name of ["Flowmerce","SIPANDU","EduTalent","M-Natsir","Marketplace Kampus"]){
  const button=page.getByRole("button",{name:new RegExp(name,"i")});
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed","true");
  const img=page.getByRole("img",{name:name+" application screenshot",exact:true}).last();
  await expect(img).toBeVisible();
  await expect(img).toHaveJSProperty("complete",true);
  expect(await img.evaluate((image:HTMLImageElement)=>image.naturalWidth)).toBeGreaterThan(0);
 }
 await page.getByRole("button",{name:/case study/i}).click();
 await expect(page.getByRole("heading",{name:"Implementation",exact:true})).toBeVisible();
 await page.getByRole("button",{name:/close/i}).click();
 await expect(page.getByRole("heading",{name:"The journey so far."})).toBeVisible();
 await expect(page.getByRole("img",{name:/Pradipa D Ahnaf, scattered typography/})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:testInfo.outputPath("full-portfolio.png"),fullPage:true,animations:"disabled"});
});

test("contact validation and mock provider response",async({page})=>{
 await page.route("https://formspree.io/f/**",route=>route.fulfill({status:200,headers:{"access-control-allow-origin":"*","content-type":"application/json"},body:JSON.stringify({ok:true})}));
 await page.goto("/#contact");
 const form=page.getByRole("form",{name:"Send a message"});
 await form.getByLabel("Your name").fill("Portfolio QA");
 await form.getByLabel("Email address").fill("qa@example.com");
 await form.getByLabel("Your message").fill("Mock only; no real email is sent.");
 await form.getByRole("button",{name:/send message/i}).click();
 await expect(form.getByRole("status")).toContainText("Message accepted");
});

test("reduced motion retains static artwork and no loader",async({page})=>{
 await page.goto("/#engineering");
 await expect(page.locator(".splash")).toBeHidden();
 await expect(page.locator(".core-fallback")).toBeVisible();
 await expect(page.locator(".engineering-core canvas")).toHaveCount(0);
 await expect(page.locator(".ribbon-pause")).toBeHidden();
});
