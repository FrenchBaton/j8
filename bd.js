class UserInfo {
    constructor() {
        this.fname = "";
        this.lname = "";
        this.years = "";
        this.num = "";
        this.teams = "";
        this.gen = "none";
    }
}

class User {
    mail
    password
    userInfo
    constructor(mail,password) {
        this.mail = mail;
        this.password = password;
        this.userInfo = new UserInfo;
    }
}

class PasswordChecker {
    check(user,password){
        return (user.password == password)
    }
}

let dataService = {
    users: [],

    getUser(mail) {
        return this.users.find(us => us.mail == mail);
    },

    addUser(user) {
        this.users.push(user);
        console.log(this.users)
        this.save();
    },

    save() {
        localStorage.setItem("users", JSON.stringify(this.users));
    },

    open() {
        this.users = JSON.parse(localStorage.getItem("users")) || [];
    },
}