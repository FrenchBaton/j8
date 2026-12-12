const homePage = '/home.html'
const form = document.forms[0];

dataService.open()
passwordChecker = new PasswordChecker

function openBy(user){
    console.log(JSON.stringify(user))
    document.cookie = `user=${JSON.stringify(user)}`;
    window.location.href = homePage;
}


form.addEventListener("submit", function (e) {
    console.log("Форма отправлена");
    let user = dataService.getUser(form.email.value)
    
    if(user == undefined){
        user = new User(form.email.value,form.passwordInput.value)
        dataService.addUser(user)
        console.log("Создали акк");
        openBy(user);
    }
    else{
        if(passwordChecker.check(user,form.passwordInput.value)){
            console.log("Вошли в акк");
            openBy(user);
        }
        else{
            console.log("Не вошли в акк");
        }
    }
    e.preventDefault();
});


form.passwordConfirmInput.addEventListener("input", function () {
    if (form.passwordConfirmInput.value != form.passwordInput.value) {
        form.passwordConfirmInput.setCustomValidity("Пароль и подтверждение пароля не совпадают.");
        form.passwordInput.setCustomValidity("Пароль и подтверждение пароля не совпадают.");
    }
    else {
        form.passwordConfirmInput.setCustomValidity(""); 
        form.passwordInput.setCustomValidity("");
    }
});