let togglebtn = document.getElementById("togglebtn")
let body = document.querySelector("body")


togglebtn.addEventListener("click", () => {
    body.classList.toggle("darkmode")

    if(body.classList.contains("darkmode")){
        togglebtn.textContent = "Light Mode"
    }else{
        togglebtn.textContent = "Dark Mode";
    }
    
})
