import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("marketing page", () => {
  test("loads cleanly, stays accessible, and keeps the header state honest", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto("/");
    expect(response?.ok()).toBe(true);
    await expect(
      page.getByRole("heading", {
        name: /Every answer\.\s*Accounted for\./,
      }),
    ).toBeVisible();
    await expect(page).toHaveTitle("Lattice — Every answer. Accounted for.");
    await expect(page.locator(".lattice-header")).not.toHaveClass(
      /lattice-header-scrolled/,
    );

    await page.getByRole("link", { name: "Explore the workflow" }).click();
    await expect(page).toHaveURL(/#workflow$/);
    await expect(
      page.getByRole("heading", {
        name: /A maintenance loop,\s*not a one-time setup\./,
      }),
    ).toBeVisible();
    await expect(page.locator(".lattice-header")).toHaveClass(
      /lattice-header-scrolled/,
    );

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(page.locator(".lattice-header")).not.toHaveClass(
      /lattice-header-scrolled/,
    );

    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations, JSON.stringify(axe.violations, null, 2)).toEqual([]);
    expect(
      consoleErrors.filter((message) => /hydration|didn't match/i.test(message)),
      consoleErrors.join("\n"),
    ).toEqual([]);
    expect(pageErrors, pageErrors.join("\n")).toEqual([]);
  });

  test("supports knowledge inspection, citations, correction workflow, evaluation, widget preview, and FAQ", async ({
    page,
    isMobile,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.context().grantPermissions(["clipboard-write"]);
    await page.goto("/");

    // Knowledge source switching
    await page
      .getByRole("tab", { name: /Workspace migration guide/ })
      .click();
    await expect(
      page.getByText("Page 11 diagram skipped OCR", { exact: false }),
    ).toBeVisible();

    // Citation inspection & undocumented handoff
    await page
      .getByRole("button", { name: /Inspect citation 2: Workspace permissions/ })
      .click();
    await expect(
      page.getByText("restricted to workspace owners", { exact: false }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Undocumented question" }).click();
    await expect(
      page.getByText("Handoff routed to support@acme.example", {
        exact: false,
      }),
    ).toBeVisible();

    // Correction workflow stages
    await page.getByRole("tab", { name: /03\s*Check & publish/ }).click();
    await expect(
      page.getByText("Corrected · Checked", { exact: false }),
    ).toBeVisible();

    // Evaluation human verdict & atomic publish / rollback
    await page
      .getByRole("button", { name: "Candidate better", exact: true })
      .click();
    await expect(
      page.getByText("Human verdict recorded: Candidate better."),
    ).toBeVisible();

    await page.getByRole("button", { name: "Publish Release 05" }).click();
    await expect(
      page.getByText("Release 05 published atomically", { exact: false }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Rollback to 04" }).click();
    await expect(
      page.getByText("Pointer rolled back to Release 04 instantaneously", {
        exact: false,
      }),
    ).toBeVisible();

    // Embed snippet copy & widget preview handoff
    await page.getByRole("button", { name: "Copy embed snippet" }).click();
    await expect(
      page.getByRole("button", { name: "Embed snippet copied" }),
    ).toBeVisible();

    const widgetInput = page.getByRole("textbox", {
      name: "Ask the preview support widget a question",
    });
    await widgetInput.fill("Can you change my custom contract terms?");
    await page.getByRole("button", { name: "Send preview question" }).click();
    await expect(
      page.getByText("I didn't find an approved source covering that question", {
        exact: false,
      }),
    ).toBeVisible();

    // FAQ accordion
    const faqButton = page.getByRole("button", {
      name: "Do I need to replace my existing helpdesk?",
      exact: true,
    });
    await faqButton.click();
    await expect(faqButton).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByText("hands off the visitor's contact details", {
        exact: false,
      }),
    ).toBeVisible();

    if (isMobile) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      await expect(
        page.getByRole("navigation", { name: "Mobile navigation" }),
      ).toBeVisible();
      await expect(
        page.getByRole("button", { name: "Close navigation" }),
      ).toBeVisible();
    }
  });

  test("fits cleanly without horizontal overflow across responsive widths", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "chromium-desktop",
      "desktop width matrix only",
    );

    for (const width of [360, 390, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const documentFits = await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      );
      expect(documentFits, `landing page should fit cleanly at ${width}px`).toBe(
        true,
      );
    }
  });
});
