function agecalculation(){
    const birthyr = document.getElementById("birthyr").value
    const currentyear = new Date().getFullYear()
    if(!birthyr || birthyr>currentyear ||birthyr<1800){
        document.getElementById("heading").innerText= "Enter a valid age"
    }else{
        const age = currentyear - birthyr
        document.getElementById("heading").innerText='Your age is: ' +age
    }
}     
