
// cart quantity

let cartQuantiy = 0;

function add(products) {
    if (products === "prod-1") {
        cartQuantiy++;
        document.getElementById("caat").innerHTML = cartQuantiy;
    }
    else if (products === "prod-2") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }

    else if (products === "prod-3") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }
    else if (products === "prod-4") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }
    else if (products === "prod-5") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }
    else if (products === "prod-6") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }
    else if (products === "prod-7") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }
    else if (products === "prod-8") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }

    else if (products === "prod-9") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }
    else if (products === "prod-10") {
        cartQuantiy++;
        document.getElementById("caat").innerText = cartQuantiy;

    }
}
function opn() {
    document.getElementById('on').style.display = 'none';
    document.getElementById('off').style.display = 'block';
    document.getElementById('menuBar').style.display = 'block';
}
function clo() {
    document.getElementById('off').style.display = 'none';
    document.getElementById('on').style.display = 'block';
    document.getElementById('menuBar').style.display = 'none';
}
