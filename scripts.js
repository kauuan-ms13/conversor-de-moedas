const convertButton = document.querySelector(".convert-button")
const selectCurrency = document.querySelector("#select-currency")
const firstSelectCurrency = document.querySelector("#first-select-currency")


function changeFirstCurrency() {
    const firstCurrencyName = document.querySelector("#first-currency-name")
    const firstCurrencyBanner = document.querySelector("#first-banner-currency")
    const valueToConvert = document.querySelector("#value-to-convert")

    if(firstSelectCurrency.value == "euro") {
        firstCurrencyName.innerHTML = "Euro"
        firstCurrencyBanner.src = "./assets/euroIMG.png"
        valueToConvert.innerHTML = "€ 0,00"
    }

    if(firstSelectCurrency.value == "dolar") {
        firstCurrencyName.innerHTML = "dólar americano"
        firstCurrencyBanner.src = "./assets/usaIMG.png"
        valueToConvert.innerHTML = "$ 0,00"
    }

    if (firstSelectCurrency.value == "iene") {
        firstCurrencyName.innerHTML = "iene"
        firstCurrencyBanner.src = "./assets/japaoIMG.png"
        valueToConvert.innerHTML = "¥ 0,00"
    }

    if (firstSelectCurrency.value == "bath") {
        firstCurrencyName.innerHTML = "bath"
        firstCurrencyBanner.src = "./assets/thaiIMG.png"
        valueToConvert.innerHTML = "฿ 0,00"
    }

    if(firstSelectCurrency.value == "real") {
        firstCurrencyName.innerHTML = "real"
        firstCurrencyBanner.src = "./assets/brIMG.png"
        valueToConvert.innerHTML = "R$ 0,00"
    }

    convertValues()

    
}


function convertValues() {
    const inputValue = document.querySelector("#input-value").value
    const valueToConvert = document.querySelector("#value-to-convert")
    const valueConverted = document.querySelector("#value-converted")

    if(selectCurrency.value == firstSelectCurrency.value) {
            alert("Mesma moeda não converte. Por favor alterar uma das opções")
        }


    if(firstSelectCurrency.value == "real") {

        const dolarToday = 5.77
        const euroToday = 6.15
        const ieneToday = 0.035
        const bathToday = 0.17

        

        const convertedValue = inputValue

        if(selectCurrency.value == "dolar") {
            valueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(convertedValue / dolarToday)
        }

        if(selectCurrency.value == "euro") {
            valueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "EUR"
            }).format(convertedValue / euroToday)
        }

        if(selectCurrency.value == "iene") {
            valueConverted.innerHTML = new Intl.NumberFormat("ja-JP", { 
                style: "currency",
                currency: "JPY" 
            }).format(convertedValue / ieneToday)
        }

        if(selectCurrency.value == "bath") {
            valueConverted.innerHTML = new Intl.NumberFormat("th-TH", { 
                style: "currency",
                currency: "THB" 
            }).format(convertedValue / bathToday)
        }

        valueToConvert.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BRL"
        }).format(inputValue)


    }

    if(firstSelectCurrency.value == "dolar") {

        const realtoday = 0.18
        const euroToday = 1.07
        const ieneToday = 0.0062
        const bathToday = 0.029

        const convertedValue = inputValue

        if(selectCurrency.value == "real") {
            valueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue / realtoday)
        }

        if(selectCurrency.value == "euro") {
            valueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "EUR"
            }).format(convertedValue / euroToday)
        }

        if(selectCurrency.value == "iene") {
            valueConverted.innerHTML = new Intl.NumberFormat("ja-JP", { 
                style: "currency",
                currency: "JPY" 
            }).format(convertedValue / ieneToday)
        }

        if(selectCurrency.value == "bath") {
            valueConverted.innerHTML = new Intl.NumberFormat("th-TH", { 
                style: "currency",
                currency: "THB" 
            }).format(convertedValue / bathToday)
        }

        valueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue)

    }

    if(firstSelectCurrency.value == "euro") {

        const realtoday = 0.17
        const dolarToday = 0.93
        const ieneToday = 0.0058
        const bathToday = 0.027

        const convertedValue = inputValue

        if(selectCurrency.value == "real") {
            valueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue / realtoday)
        }

        if(selectCurrency.value == "dolar") {
            valueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(convertedValue / dolarToday)
        }

        if(selectCurrency.value == "iene") {
            valueConverted.innerHTML = new Intl.NumberFormat("ja-JP", { 
                style: "currency",
                currency: "JPY" 
            }).format(convertedValue / ieneToday)
        }

        if(selectCurrency.value == "bath") {
            valueConverted.innerHTML = new Intl.NumberFormat("th-TH", { 
                style: "currency",
                currency: "THB" 
            }).format(convertedValue / bathToday)
        }

        valueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue)

    }

    if(firstSelectCurrency.value == "iene") {

        const realtoday = 28.59
        const dolarToday = 161.68
        const euroToday = 172.94
        const bathToday = 4.73

        const convertedValue = inputValue

        if(selectCurrency.value == "real") {
            valueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue / realtoday)
        }

        if(selectCurrency.value == "dolar") {
            valueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "USD"
            }).format(convertedValue / dolarToday)
        }

        if(selectCurrency.value == "euro") {
            valueConverted.innerHTML = new Intl.NumberFormat("de-DE", { 
                style: "currency",
                currency: "EUR" 
            }).format(convertedValue / euroToday)
        }

        if(selectCurrency.value == "bath") {
            valueConverted.innerHTML = new Intl.NumberFormat("th-TH", { 
                style: "currency",
                currency: "THB" 
            }).format(convertedValue / bathToday)
        }

        valueToConvert.innerHTML = new Intl.NumberFormat("ja-JP", {
            style: "currency",
            currency: "JPY"
        }).format(inputValue)

    }

     if(firstSelectCurrency.value == "bath") {

        const realtoday = 6.04
        const dolarToday = 34.16
        const euroToday = 36.55
        const ieneToday = 0.21

        const convertedValue = inputValue

        if(selectCurrency.value == "real") {
            valueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedValue / realtoday)
        }

        if(selectCurrency.value == "dolar") {
            valueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "USD"
            }).format(convertedValue / dolarToday)
        }

        if(selectCurrency.value == "euro") {
            valueConverted.innerHTML = new Intl.NumberFormat("de-DE", { 
                style: "currency",
                currency: "EUR" 
            }).format(convertedValue / euroToday)
        }

        if(selectCurrency.value == "iene") {
            valueConverted.innerHTML = new Intl.NumberFormat("ja-JP", { 
                style: "currency",
                currency: "JPY" 
            }).format(convertedValue / ieneToday)
        }

        valueToConvert.innerHTML = new Intl.NumberFormat("th-TH", {
            style: "currency",
            currency: "THB"
        }).format(inputValue)

    }



}


function changeCurrency() {
    const currencyName = document.querySelector("#currency-name")
    const bannerCurrency = document.querySelector("#banner-currency")
    const valueConverted = document.querySelector("#value-converted")

    if(selectCurrency.value == "euro") {
        currencyName.innerHTML = "Euro"
        bannerCurrency.src = "./assets/euroIMG.png"
        valueConverted.innerHTML = "€ 0,00"
    }

    if(selectCurrency.value == "dolar") {
        currencyName.innerHTML = "dólar americano"
        bannerCurrency.src = "./assets/usaIMG.png"
        valueConverted.innerHTML = "$ 0,00"
    }

    if (selectCurrency.value == "iene") {
        currencyName.innerHTML = "iene"
        bannerCurrency.src = "./assets/japaoIMG.png"
        valueConverted.innerHTML = "¥ 0,00"
    }

    if (selectCurrency.value == "bath") {
        currencyName.innerHTML = "bath"
        bannerCurrency.src = "./assets/thaiIMG.png"
        valueConverted.innerHTML = "฿ 0,00"
    }

    if(selectCurrency.value == "real") {
        currencyName.innerHTML = "real"
        bannerCurrency.src = "./assets/brIMG.png"
        valueConverted.innerHTML = "R$ 0,00"
    }

    convertValues()
}

firstSelectCurrency.addEventListener("change", changeFirstCurrency)
selectCurrency.addEventListener("change", changeCurrency )
convertButton.addEventListener('click', convertValues )

