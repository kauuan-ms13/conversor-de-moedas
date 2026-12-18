const convertButton = document.querySelector(".convert-button")
const selectCurrency = document.querySelector("#select-currency")

function convertValues() {
    const inputValue = document.querySelector("#input-value").value
    const realBR = document.querySelector("#real-br")
    const valueConverted = document.querySelector("#value-converted")

    console.log(selectCurrency.value)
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



    realBR.innerHTML = new Intl.NumberFormat("pt-br", {
        style: "currency",
        currency: "BRL"
    }).format(inputValue)

    


}


function changeCurrency() {
    console.log("trocou de moeda")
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

    convertValues()
}

selectCurrency.addEventListener("change", changeCurrency )
convertButton.addEventListener('click', convertValues )

