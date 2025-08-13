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
const savingAcc = new SavingAccount('SA001', 0.05);
savingAcc.deposit(1000000);
savingAcc.withdraw(500000);
savingAcc.deposit(200000);
savingAcc.withdraw(800000);
savingAcc.showHistory();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session07_Bai7.js.map