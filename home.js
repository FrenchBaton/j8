const form = document.forms[0];
dataService.open()

function getCookie(name) {
    let cookie = document.cookie;
    let pos = cookie.indexOf(name + "=");

    if (pos != -1) {
        let start = pos + name.length + 1;
        let end = cookie.indexOf(";", start);

        if (end == -1) {
            end = cookie.length;
        }

        let value = cookie.substring(start, end);

        return decodeURIComponent(value);
    }
}

function setForm(userInfo) {
    if (!userInfo) return;

    const form = document.querySelector("form");
    if (!form) return;

    fnameInput = form.fname;
    lnameInput = form.lname;
    yearsInput = form.years;
    genderSelect = form.gender;
    numInput = form.num;
    teamsInput = form.teams;

    fnameInput.value = userInfo.fname;
    lnameInput.value = userInfo.lname;
    yearsInput.value = userInfo.years;
    numInput.value = userInfo.num;
    teamsInput.value = userInfo.teams;
    genderSelect.value = userInfo.gen;
}


let user = JSON.parse(getCookie("user")); 
let mail = user.mail
let title = document.querySelector('#hello-world h4')
title.innerHTML = `Hello, ${mail}!`

console.log(mail)
setForm(dataService.getUser(mail).userInfo)

function subm(){
    let user = dataService.getUser(mail)
    let userInfo =user.userInfo

    userInfo.fname = form.fname.value;
    userInfo.lname = form.lname.value;
    userInfo.years = form.years.value;
    userInfo.num = form.num.value;
    userInfo.teams = form.teams.value;
    userInfo.gen = form.gender.value;
    dataService.save(user)
    console.log(userInfo)
}

form.addEventListener("submit",function (e) {
    subm()
    e.preventDefault();
});