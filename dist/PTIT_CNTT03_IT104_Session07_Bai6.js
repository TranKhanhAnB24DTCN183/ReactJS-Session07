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
class adminAcc extends Account {
    constructor(id, userName, password, isLogin, role) {
        super(id, userName, password, isLogin, role);
    }
    userUser(targetId) {
        if (this.isLogin && this.role === 'admin') {
            const targetUser = users.find(user => user.id === targetId);
            if (targetUser) {
                targetUser.status = 'banned';
                console.log(`Status cua user ${targetUser.userName} da doi thanh: ${targetUser.status}`);
            }
            else {
                console.log(`Khong tim thay user voi id: ${targetId}`);
            }
        }
        else {
            console.log('Ban khong co quyen thuc hien chuc nang nay');
        }
    }
}
const users = [];
const user1 = new userAcc('1', 'Tran Khanh An', 'password1', false, 'user', 'active');
users.push(user1);
const user2 = new userAcc('2', 'Tran Huu Khang', 'password2', false, 'user', 'banned');
users.push(user2);
const admin1 = new adminAcc('3', 'Admin', 'adminpass', false, 'admin');
user1.login('password1');
user2.login('password2');
admin1.login('adminpass');
admin1.userUser('1');
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai6.js.map