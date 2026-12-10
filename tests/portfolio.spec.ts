import {test,expect} from "@playwright/test";

test.use({reducedMotion:"reduce"});

test("all chapters, local media, project selection and anchors",async({page},testInfo)=>{
 await page.goto("/");
 await expect(page.getByRole("heading",{level:1})).toContainText("Building");
 await expect(page.locator(".hero-image")).toBeVisible();
 await expect(page.locator(".hero-image")).toHaveJSProperty("complete",true);
 expect(await page.locator(".hero-image").evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
 await expect(page.locator(".project-row")).toHaveCount(5);
 await expect(page.locator(".featured-card .collage-primary img")).toHaveCount(2);
 await expect(page.locator(".featured-card .collage-seam")).toHaveCount(2);
 await expect(page.getByRole("heading",{name:"Problem",exact:true})).toBeVisible();
 await expect(page.getByRole("heading",{name:"Solution",exact:true})).toBeVisible();
 await expect(page.getByRole("heading",{name:"My role",exact:true})).toBeVisible();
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
 await expect(page.locator(".tile-live canvas")).toHaveCount(0);
 await expect(page.locator(".ribbon-pause")).toBeHidden();
});

test.describe("interactive revision",()=>{
 test.use({reducedMotion:"no-preference"});
 test("desktop pins and traverses all five projects in both directions",async({page})=>{
  test.skip((page.viewportSize()?.width??0)<1000||(page.viewportSize()?.height??0)<720,"Compact layouts use accessible row selection.");
  await page.goto("/#projects");
  const section=page.locator("#projects");
  await expect(section).toHaveAttribute("data-work-pinned","true");
  await expect(section).toHaveAttribute("data-work-end",/^[0-9.]+$/);
  async function go(index:number){
   await section.evaluate((el,i)=>{
    const element=el as HTMLElement;
    const start=Number(element.dataset.workStart),end=Number(element.dataset.workEnd);
    window.scrollTo({top:start+(end-start)*(i-.5)/5,behavior:"instant"});
   },index);
   await expect(section).toHaveAttribute("data-active-project",String(index));
   await expect(page.locator(".project-row.is-active")).toHaveCount(1);
  }
  for(const i of [1,2,3,4,5,4,3,2,1])await go(i);
  await page.getByRole("button",{name:/M-Natsir/}).click();
  await expect(section).toHaveAttribute("data-active-project","4");
  // The pinned row selection seeks immediately; check native scroll can leave the chapter.
  await expect.poll(()=>section.evaluate(el=>{const data=(el as HTMLElement).dataset;const start=Number(data.workStart),end=Number(data.workEnd);return Math.abs(window.scrollY-(start+(end-start)*.7));})).toBeLessThan(4);
  await section.evaluate(el=>window.scrollTo({top:Number((el as HTMLElement).dataset.workEnd)+100,behavior:"instant"}));
  await expect(section).toHaveAttribute("data-active-project","5");
  await expect.poll(()=>section.evaluate(el=>window.scrollY-Number((el as HTMLElement).dataset.workEnd))).toBeGreaterThan(10);
  await go(1);
 });
 test("all four engineering artworks are selectable with a single canvas at most",async({page})=>{
  await page.goto("/#engineering");
  for(const name of ["Frontend","Backend","Data & systems","Engineering workflow"]){
   const button=page.getByRole("button",{name:"Explore "+name+" interactive artwork",exact:true});
   await button.click();
   await expect(button).toHaveAttribute("aria-pressed","true");
   expect(await page.locator(".tile-live canvas").count()).toBeLessThanOrEqual(1);
  }
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.locator("#contact")).toBeVisible();
 });
});


test("hero lettering blends with its isolated portrait",async({page})=>{
 await page.goto("/");
 await expect(page.locator(".hero")).toHaveCSS("isolation","isolate");
 await expect(page.locator(".hero-headline")).toHaveCSS("mix-blend-mode","difference");
 await expect(page.locator(".hero-secondary")).toHaveCSS("mix-blend-mode","difference");
 await expect(page.locator(".hero-secondary .hero-line").first()).toHaveCSS("color","rgb(255, 255, 255)");
 await expect(page.locator(".hero-header")).toHaveCSS("mix-blend-mode","normal");
});


test("engineering tiles use meaningful matching models and the wordmark has breathing room",async({page})=>{
 await page.goto("/");
 const brand=page.locator(".hero-header .brand");
 await expect(brand).toHaveText("Pradipa D Ahnaf");
 expect(await brand.evaluate(el=>parseFloat(getComputedStyle(el).wordSpacing))).toBeGreaterThan(0);
 expect(await brand.evaluate(el=>parseFloat(getComputedStyle(el).letterSpacing))).toBeGreaterThan(0);
 const models=["responsive-interface","server-rack","database-stack","git-workflow"];
 for(const model of models){
  const tile=page.locator('[data-engineering-model="'+model+'"]');
  await expect(tile).toHaveCount(1);
  await expect(tile.locator('[data-artwork="'+model+'"]')).toBeVisible();
 }
 await expect(page.locator(".tile-live canvas")).toHaveCount(0);
});


test("editorial polish preserves clear hero identity and accessible chapter navigation",async({page})=>{
 await page.goto("/");
 await expect(page.locator(".hero-profession")).toHaveText("Full-stack software engineer");
 await expect(page.getByRole("link",{name:/explore my work/i})).toBeVisible();
 await expect(page.getByRole("navigation",{name:"Quick navigation"})).toBeHidden();
 await page.locator("#experience").evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));
 const quick=page.getByRole("navigation",{name:"Quick navigation"});
 await expect(quick).toBeVisible();
 await expect(quick.locator(".floating-current")).toContainText("Experience");
 if((page.viewportSize()?.width??0)<761){await quick.locator("summary").click();await quick.getByRole("link",{name:"Contact",exact:true}).last().click();}
 else await quick.getByRole("link",{name:"Contact",exact:true}).first().click();
 await expect(page).toHaveURL(/#contact$/);
 await expect(quick.locator(".floating-current")).toContainText("Contact");
});

test("project progress reflects selection and screenshots remain in color",async({page})=>{
 await page.goto("/#projects");
 await page.getByRole("button",{name:/EduTalent/}).click();
 await expect(page.getByRole("progressbar",{name:"Selected project progress"})).toHaveAttribute("aria-valuenow","3");
 await expect(page.getByRole("img",{name:"EduTalent application screenshot"})).toHaveCSS("filter","none");
 await expect(page.locator(".work-role")).toContainText("Full-stack developer");
});


test.describe("floating navigation motion",()=>{
 test.use({reducedMotion:"no-preference"});
 test("navigation fades and slides without flickering at the hero boundary",async({page})=>{
  await page.goto("/");
  const quick=page.locator(".floating-nav");
  await expect(quick).toHaveAttribute("data-visible","false");
  await expect(quick).toHaveAttribute("inert","");
  await expect(quick).toHaveCSS("opacity","0");
  const scrollToHeroBottom=async(bottom:number)=>{
   await page.locator(".hero").evaluate((hero,b)=>window.scrollTo({top:window.scrollY+hero.getBoundingClientRect().bottom-b,behavior:"instant"}),bottom);
  };
  await scrollToHeroBottom(30);
  await expect(quick).toHaveAttribute("data-visible","true");
  await expect(quick).toHaveCSS("opacity","1");
  await expect(quick).toHaveCSS("visibility","visible");
  expect(await quick.evaluate(el=>getComputedStyle(el).transitionProperty)).toContain("opacity");
  expect(await quick.evaluate(el=>getComputedStyle(el).transitionProperty)).toContain("transform");
  await scrollToHeroBottom(65);
  await expect(quick).toHaveAttribute("data-visible","true");
  await scrollToHeroBottom(100);
  await expect(quick).toHaveAttribute("data-visible","false");
  await expect(quick).toHaveAttribute("inert","");
  await expect(quick).toHaveCSS("opacity","0");
  await expect(quick).toHaveCSS("visibility","hidden");
 });
});
