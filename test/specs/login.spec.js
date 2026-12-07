import loginPage from '../pageobjects/login.page.js';


describe('Funcionalidade:Login', () => {
    
    beforeEach( async() => {
        await loginPage.abrirMenu()
    })

    afterEach ( async () => {
        await browser.relaunchActiveApp()
        await driver.pause(2000)
    })

    it('Fazer login com sucesso', async () => {
       await loginPage.preencherLogin('ju@teste.com','123456789')
        expect(await loginPage.mensagemAlerta()).toEqual('You are logged in!')
    
    });

    it('Deve falhar o login', async () => {
        await loginPage.preencherLogin('juteste.com', '123456789')
        await loginPage.mensagemErro('Please enter a valid email address')
    });
    it('Deve falhar a senha', async () => {
        await loginPage.preencherLogin('ju@teste.com', '1234')
        await loginPage.mensagemErro('Please enter at least 8 characters')
    });

});