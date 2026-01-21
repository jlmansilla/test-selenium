describe('Página de webdriver.io', () => {
    it('Validar el título del site', async () => {
        await browser.url('webdriver.io/');

        await expect(browser).toHaveTitle('WebdriverIO · Next-gen browser and mobile automation test framework for Node.js | WebdriverIO');
    })
})