import formsPage from "../pageobjects/forms.page.js";

describe("Funcionalidade: Tela de formulário", () => {
  beforeEach(async () => {
    formsPage.abrirMenuForm()
  });
  it("Deve validar se o texto foi preenchido corretamente", async () => {
    await formsPage.preencherTexto('Teste Appium')
    expect (await formsPage.validarTexto()).toEqual('Teste Appium')
    await driver.pause(5000)
  });

  it('Deve validar o dropdown', async () => {
    await formsPage.selecionarOpcao('webdriver.io is awesome')
    expect (await formsPage.validarOpcao()).toEqual('webdriver.io is awesome')
    await driver.pause(5000)
  });

  it('Deve trocar para off', async () => {
    const botaoOnOff = await driver.$("~switch")
    await botaoOnOff.click()
    // Trocar para OFF
    await browser.swipe({
        direction: 'left',                 
        duration: 5000,                     
        percent: 0.1,                       
        scrollableElement: botaoOnOff,  
    })
      await driver.pause(5000)
  });
});
