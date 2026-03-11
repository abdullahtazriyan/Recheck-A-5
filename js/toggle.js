function ShowAndHide(id){
    document.getElementById("donation-div").classList.add("hidden")
    document.getElementById("history-div").classList.add("hidden")
    const show = document.getElementById(id)
    show.classList.remove("hidden")
}