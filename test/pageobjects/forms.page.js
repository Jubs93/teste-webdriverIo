class FormPage {

    // Seletores
    get menuForm() { return $("accessibility id:Forms")}
    get campoTexto () { return $("accessibility id:text-input")}
    get labelResultado () { return $("accessibility id:input-text-result")}
    get dropDown () { return $("-android uiautomator:new UiSelector().resourceId(\"text_input\")")}
       

   // Metodos
    async abrirMenuForm () {
        await this.menuForm.click()
    }

    async preencherTexto (texto) {
        await this.campoTexto.addValue(texto)
    }

    async validarTexto () {
        return await this.labelResultado.getText()
    }
   
    async selecionarOpcao (txtOpcao) {
        await this.dropDown.click()
        const opcao = $(`-android uiautomator:new UiSelector().text(\"${txtOpcao}\")`)
        await opcao.click()
    }

    async validarOpcao() {
        return await this.dropDown.getText()
    }

    async selecionarSwitch() {
        await this.switch.click()
    }

    async validarSwitch() {
        return await this.switch.getText()
    }

}

export default new FormPage()
