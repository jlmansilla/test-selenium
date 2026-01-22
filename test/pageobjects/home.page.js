class HomePage {
    //
    get searchInput() {
        return $('#cb1-edit');
    }

    get searchButton() {
        return $('.nav-search-btn');
    }

    get resultsTitle() {
        return $('#center_column .product-name');
    }

    async tipearBusqueda(textoABuscar) {
        await this.searchInput.setValue(textoABuscar);
    }

    async clickearButton() {
        await this.searchButton.click();
    }

    async hacerBusqueda(textoABuscar) {
        await this.tipearBusqueda(textoABuscar);
        await this.clickearButton();
    }

    


}