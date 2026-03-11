// Blog 
document.getElementById("blog-btn")
.addEventListener('click', function(){
    window.location.href = 'blog.html'
})
// Date and Time
const now = new Date();
const date = now.toLocaleDateString(); // লোকাল ফরম্যাটে তারিখ
const time = now.toLocaleTimeString(); // লোকাল ফরম্যাটে সময়
const titleI = document.getElementById("title-1").innerText
const titleII = document.getElementById("title-2").innerText
const titleIII = document.getElementById("title-3").innerText

// Donation amount
document.getElementById("donate-btn-I").addEventListener('click', function(){
    let BDT = convertText("current-bdt-i");
    let amount = convertInput("amount-i");
    let Balance = convertText("current-balance");
    if(typeof amount === "number" & typeof amount !== "string" & Balance > amount){
        BDT = BDT + amount;
        document.getElementById("current-bdt-i").innerText = BDT;
        Balance = Balance - amount;
        document.getElementById("current-balance").innerText = Balance;
        // History
        const container = document.getElementById("history-container");
        const newDiv = document.createElement("div");
        newDiv.classList.add("new-box");
        newDiv.innerHTML = 
        `<h1>${amount} Taka  ${titleI}</h1>
        <p>${now}</p>`;
        container.appendChild(newDiv);
        showCustomAlert();
    }
    else{
        alert("Failed to donate")
    }
    // BDT = BDT + amount;
    // document.getElementById("current-bdt-i").innerText = BDT;
    // let Balance = convertText("current-balance");
    // Balance = Balance - amount;
    // document.getElementById("current-balance").innerText = Balance;

    // // History
    // const container = document.getElementById("history-container");
    // const newDiv = document.createElement("div");
    // newDiv.classList.add("new-box");
    // newDiv.innerHTML = 
    // `<h1>${amount} Taka  ${titleI}</h1>
    // <p>${now}</p>`;
    // container.appendChild(newDiv);
    
    // showCustomAlert();
})
document.getElementById("donate-btn-II").addEventListener('click', function(){
        let BDT = convertText("current-bdt-ii");
        let amount = convertInput("amount-ii");
        let Balance = convertText("current-balance");
        if(typeof amount === "number" & typeof amount !== "string" & Balance > amount){
        BDT = BDT + amount;
        document.getElementById("current-bdt-ii").innerText = BDT;
        Balance = Balance - amount;
        document.getElementById("current-balance").innerText = Balance;

        // History
        const container = document.getElementById("history-container");
        const newDiv = document.createElement("div");
        newDiv.classList.add("new-box");
        newDiv.innerHTML = 
        `<h1>${amount} Taka  ${titleII}</h1>
        <p>${now}</p>`;
        container.appendChild(newDiv);
        
        showCustomAlert();
    }
    else{
        alert("Failed to donate")
    }
})
document.getElementById("donate-btn-III").addEventListener('click', function(){
    let BDT = convertText("current-bdt-iii");
    let amount = convertInput("amount-iii");
    let Balance = convertText("current-balance");
    if(typeof amount === "number" & typeof amount !== "string" & Balance > amount){
        BDT = BDT + amount;
        document.getElementById("current-bdt-iii").innerText = BDT;
        Balance = Balance - amount;
        document.getElementById("current-balance").innerText = Balance;
        
        // History
        const container = document.getElementById("history-container");
        const newDiv = document.createElement("div");
        newDiv.classList.add("new-box");
        newDiv.innerHTML = 
        `<h1>${amount} Taka  ${titleIII}</h1>
        <p>${now}</p>`;
        container.appendChild(newDiv);
        showCustomAlert();
    }
    else{
        alert("Failed to donate")
    }
})