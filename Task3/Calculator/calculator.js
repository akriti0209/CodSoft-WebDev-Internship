document.addEventListener("DOMContentLoaded",()=>{
    const display= document.getElementById("display");
    const buttons=document.querySelectorAll(".btn");
    const clearButton=document.querySelector("#clear");
    const equalButton=document.querySelector("#equal");

    buttons.forEach(button =>{
        button.addEventListener("click",() =>{
            display.value +=button.textContent;
        });
    });

    clearButton.addEventListener("click",() =>{
        display.value ="";
    });

    equalButton.addEventListener("click",() =>{
        try{
            display.value = eval(display.value);
        }catch (error){
            alert("Invalid Expression");
            display.value ="";
        }
    });
});