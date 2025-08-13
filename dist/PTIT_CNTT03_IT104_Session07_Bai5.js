class Account {
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login(password) {
        if (this.password === password) {
            this.isLogin = true;
            console.log(`${this.userName} da dang nhap thanh cong`);
        }
        else {
            console.log(`Dang nhap that bai, sai mat khau`);
        }
    }
    logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log(`${this.userName} da dang xuat thanh cong`);
        }
        else {
            console.log(`${this.userName} chua dang nhap`);
        }
    }
}
class userAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login(password) {
        super.login(password);
        if (this.isLogin) {
            if (this.status === 'active') {
                console.log(`User : ${this.userName} status: ${this.status}`);
            }
            else {
                console.log(`User : ${this.userName} tai khoan cua ban da bi khoa`);
            }
        }
    }
}
const user1 = new userAcc('1', 'Tran Khanh An', 'password1', false, 'user', 'active');
const user2 = new userAcc('2', 'Tran Huu Khang', 'password2', false, 'user', 'banned');
user1.login('password1');
user1.logout();
user2.login('password2');
user2.logout();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai5.js.map