class Account {
    constructor(accountNumber) {
        this.accountNumber = accountNumber;
        this.balance = 0;
        this.history = [];
        this.status = 'active';
    }
    deposit(amount) {
        if (amount > 0 && this.status === 'active') {
            this.balance += amount;
            this.history.push({
                type: 'deposit',
                amount: amount,
                date: new Date()
            });
            console.log(`Nạp thành công ${amount}đ. Số dư hiện tại: ${this.balance}đ`);
        }
        else {
            console.log('Số tiền nạp không hợp lệ hoặc tài khoản không hoạt động');
        }
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance && this.status === 'active') {
            this.balance -= amount;
            this.history.push({
                type: 'withdraw',
                amount: amount,
                date: new Date()
            });
            console.log(`Rút thành công ${amount}đ. Số dư hiện tại: ${this.balance}đ`);
        }
        else {
            console.log('Số tiền rút không hợp lệ hoặc số dư không đủ');
        }
    }
    showHistory() {
        console.log(`Lịch sử giao dịch tài khoản ${this.accountNumber}:`);
        this.history.forEach((transaction, index) => {
            console.log(`${index + 1}. ${transaction.type === 'deposit' ? 'Nạp' : 'Rút'}: ${transaction.amount}đ - ${transaction.date.toLocaleString()}`);
        });
        console.log(`Số dư hiện tại: ${this.balance}đ`);
    }
}
class SavingAccount extends Account {
    constructor(accountNumber, interestRate) {
        super(accountNumber);
        this.interestRate = interestRate;
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance && this.status === 'active') {
            if (this.balance - amount >= 0) {
                this.balance -= amount;
                this.history.push({
                    type: 'withdraw',
                    amount: amount,
                    date: new Date()
                });
                console.log(`Rút thành công ${amount}đ. Số dư hiện tại: ${this.balance}đ`);
            }
            else {
                console.log('Tài khoản tiết kiệm không được phép âm');
            }
        }
        else {
            console.log('Số tiền rút không hợp lệ hoặc số dư không đủ');
        }
    }
}
class CheckingAccount extends Account {
    constructor(accountNumber, overdraftLimit) {
        super(accountNumber);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        if (amount > 0 && this.status === 'active') {
            if (this.balance - amount >= -this.overdraftLimit) {
                this.balance -= amount;
                this.history.push({
                    type: 'withdraw',
                    amount: amount,
                    date: new Date()
                });
                console.log(`Rút thành công ${amount}đ. Số dư hiện tại: ${this.balance}đ`);
            }
            else {
                console.log(`Không thể rút quá hạn mức thấu chi ${this.overdraftLimit}đ`);
            }
        }
        else {
            console.log('Số tiền rút không hợp lệ hoặc tài khoản không hoạt động');
        }
    }
}
const checkingAcc = new CheckingAccount('CA001', 1000000);
console.log('\nTest CheckingAccount:');
checkingAcc.deposit(2000000);
checkingAcc.withdraw(2500000);
checkingAcc.withdraw(600000);
checkingAcc.deposit(1500000);
checkingAcc.showHistory();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai8.js.map