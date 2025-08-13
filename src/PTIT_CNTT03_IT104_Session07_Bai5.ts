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

const user1 = new userAcc('1', 'Tran Khanh An', 'password1', false, 'user', 'active');
const user2 = new userAcc('2', 'Tran Huu Khang', 'password2', false, 'user', 'banned');

user1.login('password1');
user1.logout();
user2.login('password2');
user2.logout();
