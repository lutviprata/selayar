import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";
import { createApp } from "../server.js";

const server = createApp();
let browser, url;

before(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  url = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ channel: "chrome" });
});

after(async () => {
  await browser?.close();
  server.close();
});

async function openPage(t, address, viewport) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  page.setDefaultTimeout(5000);
  await page.clock.setFixedTime(new Date("2026-12-10T02:00:00Z"));
  await page.goto(address);
  await page.locator("#content h1").waitFor();
  return page;
}

for (const viewport of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`Tampilan 9 menu sesuai index.html pada lebar ${viewport.width}px`, async (t) => {
    const reference = await openPage(t, new URL("../index.html", import.meta.url).href, viewport);
    const app = await openPage(t, url, viewport);
    const menus = await reference
      .locator("[data-nav]")
      .evaluateAll((nodes) => nodes.map((n) => n.dataset.nav));
    assert.equal(menus.length, 9);
    for (const menu of menus) {
      const [expected, actual] = await Promise.all(
        [reference, app].map(async (page) => {
          await page.locator(`[data-nav="${menu}"]`).click();
          assert.equal(await page.locator("[aria-current=page]").getAttribute("data-nav"), menu);
          await page.mouse.move(0, 0);
          return page.screenshot({ fullPage: true });
        }),
      );
      assert.ok(expected.equals(actual), `Tampilan berbeda pada menu ${menu}`);
    }
  });
}

test("Alamat localhost membuka aplikasi di alamat penyimpanan yang sama", async (t) => {
  const page = await openPage(t, url.replace("127.0.0.1", "localhost"));
  assert.equal(page.url(), url);
  assert.equal(await page.locator("[data-nav]").count(), 9);
});

test("Berkas app/index.html bisa dibuka langsung tanpa server", async (t) => {
  const page = await openPage(t, new URL("../app/index.html", import.meta.url).href);
  assert.equal(await page.locator("[data-nav]").count(), 9);
  await page.click('[data-nav="patients"]');
  await page.click('[data-action="new-patient"]');
  await page.locator("#p-name").waitFor();
});

test("Registrasi hingga simulasi rujukan, penyimpanan lokal dan ekspor CSV", async (t) => {
  const page = await openPage(t, url);
  const menu = (id) => page.locator(`[data-nav="${id}"]`).click();
  const click = (action) => page.locator(`#content [data-action="${action}"]`).click();
  const submit = () => page.locator("dialog[open] [type=submit]").click();

  await menu("patients");
  await click("new-patient");
  await page.fill("#p-name", "Pasien Uji Lokal");
  await page.fill("#p-nik", "0000000000000999");
  await page.fill("#p-dob", "2000-01-02");
  await submit();
  await click("book-visit");
  await submit();
  await menu("queue");
  await page
    .locator("tr")
    .filter({ hasText: "Pasien Uji Lokal" })
    .locator('[data-action="open-exam"]')
    .click();
  await page.fill("#ex-complaint", "Contoh keluhan");
  await page.fill("#ex-diagnosis", "Hasil simulasi");
  await page.fill("#ex-action", "Tindakan simulasi");
  await page.click('form[data-form="exam"] [type=submit]');
  await menu("referrals");
  await click("new-ref");
  await page.fill("#ref-summary", "Ringkasan simulasi");
  await submit();
  await menu("sync");
  await click("toggle-online");
  await click("sync-all");
  await page.reload();
  const db = await page.evaluate(() => JSON.parse(localStorage.getItem(storageKey)));
  const ref = db.refs.at(-1);
  assert.equal(ref.status, "Terkirim");
  assert.equal(ref.packet.patient.name, "Pasien Uji Lokal");
  assert.equal(ref.packet.visit.exam.diagnosis, "Hasil simulasi");
  await menu("reports");
  const [download] = await Promise.all([page.waitForEvent("download"), click("export-report")]);
  assert.equal(download.suggestedFilename(), "laporan_rme_selayar.csv");
  assert.equal(await download.failure(), null);
});
