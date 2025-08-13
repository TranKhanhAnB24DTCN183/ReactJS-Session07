class Account {
  public id: string;
  public userName: string;
  private password: string;
  public isLogin: boolean;
  public role: string;

  constructor(id: string, userName: string, password: string, isLogin: boolean, role: string) {
    this.id = id;
    this.userName = userName;
    this.password = password;
    this.isLogin = isLogin;
    this.role = role;
  }

  public login(password: string): void {
    if (this.password === password) {
      this.isLogin = true;
      console.log(`${this.userName} da dang nhap thanh cong`);
    } else {
      console.log(`Dang nhap that bai, sai mat khau`);
    }
  }

  public logout(): void {
    if (this.isLogin) {
      this.isLogin = false;
      console.log(`${this.userName} da dang xuat thanh cong`);
    } else {
      console.log(`${this.userName} chua dang nhap`);
    }
  }
}

class userAcc extends Account {
  public status: string;

  constructor(id: string, userName: string, password: string, isLogin: boolean, role: string, status: string) {
    super(id, userName, password, isLogin, role);
    this.status = status;
  }

  public login(password: string): void {
    super.login(password);
    if (this.isLogin) {
      if (this.status === 'active') {
        console.log(`User : ${this.userName} status: ${this.status}`);
      } else {
        console.log(`User : ${this.userName} tai khoan cua ban da bi khoa`);
      }
    }
  }
}

class adminAcc extends Account {
  constructor(id: string, userName: string, password: string, isLogin: boolean, role: string) {
    super(id, userName, password, isLogin, role);
  }

  public userUser(targetId: string): void {
    if (this.isLogin && this.role === 'admin') {
      const targetUser = users.find(user => user.id === targetId);

      if (targetUser) {
        targetUser.status = 'banned';
        console.log(`Status cua user ${targetUser.userName} da doi thanh: ${targetUser.status}`);
      } else {
        console.log(`Khong tim thay user voi id: ${targetId}`);
      }
    } else {
      console.log('Ban khong co quyen thuc hien chuc nang nay');
    }
  }
}

const users: userAcc[] = [];

const user1 = new userAcc('1', 'Tran Khanh An', 'password1', false, 'user', 'active');
users.push(user1);
const user2 = new userAcc('2', 'Tran Huu Khang', 'password2', false, 'user', 'banned');
users.push(user2);
const admin1 = new adminAcc('3', 'Admin', 'adminpass', false, 'admin');

user1.login('password1');
user2.login('password2');
admin1.login('adminpass');
admin1.userUser('1');
