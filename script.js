let dl = document.getElementById("myDl");

function shwowHide(e) {
    let dt = e.target;
    let curentDd = document.getElementById("myDd" + dt.id.slice(-1));

    for (let i = 1; i <= 4; i++) {
        let dd = document.getElementById("myDd" + i);
        if (dd === curentDd) {
            dd.style.display = "block";
        } else {
            dd.style.display = "none";
        }
    }
}

dl.addEventListener("click", shwowHide);