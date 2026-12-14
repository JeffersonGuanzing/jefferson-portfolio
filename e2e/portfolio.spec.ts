import { expect, test } from '@playwright/test';

const heroHeading = 'Senior Full-Stack Engineer (.NET / C#) | AI-First Product Engineering';

const sections = [
  { id: 'about', heading: 'Thoughtful engineering. Practical outcomes.' },
  { id: 'ai', heading: 'How I Work with AI' },
  { id: 'experience', heading: 'Experience that ships.' },
  { id: 'work', heading: 'Selected Work' },
  { id: 'testing', heading: 'How I Test' },
  { id: 'skills', heading: 'A practical, modern stack.' },
  { id: 'contact', heading: 'Have a role or project in mind?' },
];

test.describe('portfolio', () => {
  test('renders the hero heading', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heroHeading);
  });

  test('renders every section heading', async ({ page }) => {
    await page.goto('/');

    for (const section of sections) {
      await expect(page.locator(`#${section.id} h2`)).toHaveText(section.heading);
    }
  });

  test('résumé link points to a downloadable PDF that returns 200', async ({ page, request }) => {
    await page.goto('/');

    const resumeLink = page.locator('.resume-btn');
    await expect(resumeLink).toHaveAttribute('href', 'Jefferson-Guanzing-Resume.pdf');
    await expect(resumeLink).toHaveAttribute('download', 'Jefferson-Guanzing-Resume.pdf');

    const response = await request.get('/Jefferson-Guanzing-Resume.pdf');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/pdf');
  });

  test('contact and profile links have the correct destinations', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#contact a[href^="mailto:"]').first()).toHaveAttribute(
      'href',
      'mailto:jefferson.b.guanzing@gmail.com',
    );
    await expect(page.locator('#contact a', { hasText: 'View LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/jefferson-guanzing/',
    );
    await expect(page.locator('#contact a', { hasText: 'View GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/JeffersonGuanzing',
    );
    await expect(page.locator('.hero-links a', { hasText: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/JeffersonGuanzing',
    );
    await expect(page.locator('.hero-links a', { hasText: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/jefferson-guanzing/',
    );
  });

  test('navigation anchors scroll to their sections', async ({ page }) => {
    await page.goto('/');

    for (const section of sections) {
      await page.locator(`.nav a[href="#${section.id}"]`).click();
      await expect(page).toHaveURL(new RegExp(`#${section.id}$`));
      await expect(page.locator(`#${section.id}`)).toBeInViewport();
    }
  });

  test('loads without console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (message) => {
      if (message.type() === 'error') {
        consoleErrors.push(message.text());
      }
    });
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('server-rendered content is visible', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heroHeading);

    for (const section of sections) {
      await expect(page.locator(`#${section.id} h2`)).toBeVisible();
    }

    await expect(page.locator('#work')).toContainText('Tally');
    await expect(page.locator('#contact')).toContainText('jefferson.b.guanzing@gmail.com');
  });
});
