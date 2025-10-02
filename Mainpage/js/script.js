const dropList = document.querySelectorAll(".droplist select");
fromCurrency = document.querySelector(".from select");
toCurrency = document.querySelector(".to select");
getButton = document.querySelector("form button");
for (let i = 0; i < dropList.length; i++) {
    for(currency_code in country_code){
        let selected;
        if(i == 0){
            selected = currency_code == "USD US Dollar" ? "selected" : "";
        }else if(i == 1){
            selected = currency_code == "INR Indian Rupee" ? "selected" : "";
        }
        //setting default values as usd to inr


        let optionTag = `<option value="${currency_code}" ${selected}>${currency_code}</option>`;
        dropList[i].insertAdjacentHTML("beforeend", optionTag); 
    }
}

getButton.addEventListener("click", e =>{
    e.preventDefault(); //prevent form from submitting
    getExchangeRate();
});

function getExchangeRate(){
    const amount = document.querySelector(".amount input");
    let amountVal = amount.value;
    if(amountVal == "0" || amountVal == ""){
        amount.value = "1";
        amountVal = 1;
    } //if value entered is 0 or no value entered, we set it to 1 by default
    
    let fromCurrencyCode = fromCurrency.value.substring(0,3);
    let toCurrencyCode = toCurrency.value.substring(0,3)
    // i defined these above variables to take only the first 3 letters, i.e. the code, from the options. I plug this value into the api url

    let url = `https://v6.exchangerate-api.com/v6/1efc40d18c4fa266ae56484d/latest/${fromCurrencyCode}`;
    fetch(url).then(response => response.json()).then(result => {
        let exchangeRate = result.conversion_rates[toCurrencyCode];
        let totalExchangeRate = (amountVal * exchangeRate).toFixed(2);
        const exchangeRateTxt = document.querySelector(".exchange-rate");
        exchangeRateTxt.innerText = `${amountVal} ${fromCurrencyCode} = ${totalExchangeRate} ${toCurrencyCode}`;
        

    })
}