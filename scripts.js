const convertButton = document.querySelector(".convert-Button")
const currencySelect = document.querySelector(".currency-select")

function convertValues(){
    const inputCurrency = Number(document.querySelector(".input-currency").value)
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")//valor em real
    const currencyValueConverted = document.querySelector(".currency-value") //Outras moedas 

    const dolarToday = 5.41
    const euroToday = 6.34
    const bitcoinToday = 250000; 
    const LibraToday = 7.20; 

    if(currencySelect.value == "dolar"){ //se o select for dolar, faça isso
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrency / dolarToday)
    }

    if(currencySelect.value == "euro"){ //se o select for euro, faça isso
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrency / euroToday)
    }

    if(currencySelect.value == "bitcoin"){
        currencyValueConverted.innerHTML = (inputCurrency / bitcoinToday).toFixed(6) + " BTC";
    }

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrency)

}

function changeCurrency(){
    const currencyName = document.getElementById("currency-name")
    const currencyImg = document.querySelector(".currency-img")

    if(currencySelect.value == "dolar"){

        currencyName.innerHTML = "Dólar Americano"
        currencyImg.src = "./assets/estados-unidos.png"
    }

    if(currencySelect.value == "euro"){

        currencyName.innerHTML = "Euro"
        currencyImg.src = "./assets/euro.png"
    }

    if(currencySelect.value == "bitcoin"){

        currencyName.innerHTML = "Bitcoin"
        currencyImg.src = "./assets/bitcoin 1.png"
    }

    convertValues(); // Atualiza o valor convertido ao trocar a moeda
}

currencySelect.addEventListener("change", changeCurrency )
convertButton.addEventListener("click", convertValues)

// Corrige a imagem e nome da moeda ao abrir a página
changeCurrency();


//Desafio: Adicionar mais moedas (Libra, bitcoin, etc. 
//Desafio-master: Criar novos selects para escolher a moeda que quer converter (REAL -> DOLAR, DOLAR -> EURO, etc)