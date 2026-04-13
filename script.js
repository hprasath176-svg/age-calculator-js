let btn = document.getElementById('btn');

btn.addEventListener("click", function () {

    let calculate = function () {
        let dob = document.getElementById("dob").value;
        let date = new Date(dob);
        let time = date.getTime();

        let today = new Date();
        let todaytime = today.getTime();

        let sub = todaytime - time;

        let second = Math.floor(sub / 1000);
        let minute = Math.floor(sub / (1000 * 60));
        let hour = Math.floor(sub / (1000 * 60 * 60));
        let days = Math.floor(sub / (1000 * 60 * 60 * 24));
        let week = Math.floor(days / 7);
        let month = Math.floor(days / 30.4375);
        let year = Math.floor(days / 365.25);

        let add = function (x, y) {
            document.querySelector(x).innerHTML = y;
        }

        add("#year", year + " years");
        add("#month", month + " months");
        add("#week", week + " weeks");
        add("#day", days + " days");
        add("#hour", hour + " hours");
        add("#minute", minute + " minutes");
        add("#second", second + " seconds");
    }

    setInterval(calculate, 1000);
});