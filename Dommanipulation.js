// write a function to change the text of a button on click event
function changeButtonText(){
    // select the button element
    const button = document.querySelector("button");// it work on first button it find
    // check if button is currently showing click me
    if(button.textContent==="click me"){
        // if it is,change teh text to clicked
        button.textContent = "clicked";
    }
    else{
        // if it is not change the text back to click me
        button.textContent = "click me"
    }
}

const button = document.addEventListener("click",changeButtonText);

// write a function to add a css class to an element on the mouseover event
function addClassOnMouse(elementId,className){
    // get the element by id
    const element = document.getElementById(elementId);
    element.addEventListener("mouseover",()=>{
        // add the class name to the element
        element.classList.add(className);
    });
}

// add the active class to the button element on mouseover
addClassOnMouse("button","active");