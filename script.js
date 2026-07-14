// =========================
// ADD TO CART
// =========================

let cart = 0;

function addCart() {
    cart++;
    alert("🍫 Chocolate added to cart!\n\nItems in Cart: " + cart);
}

// =========================
// SEARCH PRODUCTS
// =========================

function searchProduct() {

    let input = document.getElementById("search").value.toLowerCase();

    let cards = document.getElementsByClassName("card");

    for(let i=0;i<cards.length;i++){

        let title = cards[i].getElementsByTagName("h3")[0];

        if(title.innerHTML.toLowerCase().indexOf(input)>-1){

            cards[i].style.display="block";

        }

        else{

            cards[i].style.display="none";

        }

    }

}

// =========================
// NEWSLETTER
// =========================

function subscribe(){

    let email=document.getElementById("email").value;

    if(email==""){

        alert("Please enter your email.");

    }

    else{

        alert("Thank You for Subscribing!");

    }

}

// =========================
// CONTACT FORM
// =========================

function validateForm(){

    let name=document.getElementById("name").value;

    let email=document.getElementById("email").value;

    let message=document.getElementById("message").value;

    if(name=="" || email=="" || message==""){

        alert("Please fill all the fields.");

        return false;

    }

    alert("Message Sent Successfully!");

    return true;

}

// =========================
// DARK MODE
// =========================

function darkMode(){

    document.body.classList.toggle("dark");

}

// =========================
// WELCOME MESSAGE
// =========================

window.onload=function(){

    console.log("Welcome to ChocoDelight Factory!");

};