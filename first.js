    BASE_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies/eur.json"
    const dropdowns = document.querySelectorAll(".dropdown select");
    const btn = document.querySelector("form button");
    const fromcurr = document.querySelector(".from select");
    const tocurr =document.querySelector(".to select");
    const msgval = document.querySelector(".msg");
    for(let select of dropdowns){
        for(let currcode in countryList){
            let newoption = document.createElement("option");
            newoption.innerText = currcode;
            newoption.value = currcode;
            if(select.name === "from" && currcode ==="USD"){
                newoption.selected = "true";
            }
            else if(select.name === "to" && currcode ==="INR"){
                newoption.selected = "true";
            }
            select.append(newoption);

        }
    
    select.addEventListener("change",(evt) =>{
        updateflag(evt.target);
       

    });
}

    const updateflag = (element)=>{
        let currcode = element.value;
        let countrycode = countryList[currcode];
        let newsrc ='https://flagsapi.com/${countrycode}/flat/64.png';
        let img = element.parentElement.querySelector("img");
        img.src = newsrc;


    };
    btn.addEventListener("click",async (evt)=>{
        evt.preventDefault();
        let amount = document.querySelector(".amount input");
        let amtval =amount.value;
        if(amtval === "" || amtval <=0){
            amtval = 1;
            amount.value = "1";
        }
       
        const url = BASE_URL;
        let response = await fetch(url);
        // console.log(response);
        let data = await response.json();
        let s = data.eur;
        // console.log(s)
        let result1 = tocurr.value.toLowerCase();
        let result2 = fromcurr.value.toLowerCase();
        // console.log(result);
        for(let code in s){
            if (code.toLowerCase() === (result1)){
                rate1 = s[code];
                console.log(rate1);
            }
             if (code.toLowerCase() === (result2)){
                rate2 = s[code];
                console.log(rate2);
            }
            

        
        
        
         
    }
    let rate = rate1/rate2;
    let final_amountval =  rate * amtval;

    msgval.innerText =`${amtval} ${fromcurr.value} = ${final_amountval} ${tocurr.value}`;
});
   