// Changing Button color
// Donation
document.getElementById("show-btn-donation").addEventListener('click', function(){
    document.getElementById("show-btn-donation").classList.add("btn-bg");
    document.getElementById("show-btn-donation").classList.remove("bg-none");
    document.getElementById("show-btn-history").classList.remove("btn-bg");
    document.getElementById("show-btn-history").classList.add("bg-none");
    // console.log(document.getElementById("show-btn-donation").classList)
})
// History
document.getElementById("show-btn-history").addEventListener('click', function(){
    document.getElementById("show-btn-history").classList.add("btn-bg");
    document.getElementById("show-btn-history").classList.remove("bg-none");
    document.getElementById("show-btn-donation").classList.remove("btn-bg");
    document.getElementById("show-btn-donation").classList.add("bg-none");
    // console.log(document.getElementById("show-btn-history").classList)
})

    
// Convert into Parse flote
function convertInput(number){
    const subAmount = document.getElementById(number).value;
    const amount = parseFloat(subAmount);
    return amount;
}
function convertText(number){
    const subBDT = document.getElementById(number).innerText;
    const BDT = parseFloat(subBDT);
    return BDT;
}

// showCustomAlert
function showCustomAlert() {
    document.getElementById("customAlert").style.display = "flex";
}
function closeCustomAlert() {
    document.getElementById("customAlert").style.display = "none";
}