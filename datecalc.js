let btn = document.getElementById("btn");
btn.addEventListener("click", function () {
    let y = parseInt(document.getElementById("y").value);
    let m = parseInt(document.getElementById("m").value);
    let d = parseInt(document.getElementById("d").value);
    let res = document.getElementById("result");
    if (isNaN(d) || isNaN(m) || isNaN(y)) {
        res.innerText = ("Please Enter Valid Year, Month and Day.");
        return;
    };
    let BirthDate = new Date(y, m - 1, d);
    let today = new Date();
    if (BirthDate > today) {
        res.innerHTML = "Birth date can't be in the future.";
        return;
    };
    let years = today.getFullYear() - BirthDate.getFullYear();
    let months = today.getMonth() - BirthDate.getMonth();
    let days = today.getDate() - BirthDate.getDate();
    if (days < 0) {
        months--;
        let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    };
    if (months < 0) {
        years--;
        months += 12;
    };
    res.innerText = (`Your age is: ${years} Years, ${months} Months, ${days} Days.`);
})


// function tip() {
//     let tip = document.getElementById("tip").value
//     let perc = document.getElementById("per").value
//     let result = document.getElementById("res")
//     let tot = (+(tip) * +(perc)) / 100
//     result.innerHTML = "Tip= " + tot + "<br>Total= " + (tot + +(tip))
// }
